import { ParsedCommand, TransactionType } from './types';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// AI-powered command parsing for better Hindi/Hinglish understanding
export async function parseCommandWithAI(text: string, businessType?: string): Promise<ParsedCommand> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are a financial assistant for Indian small businesses. Parse the following voice command in Hindi/Hinglish/English and extract:

1. type: "income" | "expense" | "udhaar_given" | "udhaar_collected" | "query" | "unknown"
2. amount: number (in rupees, 0 if not mentioned)
3. note: short description of the transaction
4. category: relevant category (Sales, Purchase, Salary, Rent, Utilities, etc.)
5. queryType: "balance" | "runway" | "udhaar" | "general" (only if type is "query")

Business type: ${businessType || 'general'}
User command: "${text}"

Examples:
- "Aaj 5000 ka sale hua" → income, 5000, "Daily sales", "Sales"
- "2000 kharcha hua bijli ka" → expense, 2000, "Electricity bill", "Utilities"
- "Sharma ji ko 1500 udhaar diya" → udhaar_given, 1500, "Udhaar to Sharma ji", "Credit"
- "500 rupee wapas mile Ramesh se" → udhaar_collected, 500, "Collected from Ramesh", "Credit"
- "Mera balance kitna hai" → query, 0, "", "", "balance"
- "Cash kab khatam hoga" → query, 0, "", "", "runway"

Respond ONLY with valid JSON:
{"type":"...","amount":0,"note":"...","category":"...","queryType":"..."}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text().trim();

    // Extract JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      
      if (parsed.type === 'query') {
        return {
          type: 'query',
          queryType: parsed.queryType || 'general',
        };
      }
      
      if (parsed.type === 'unknown') {
        return {
          type: 'unknown' as TransactionType,
          amount: 0,
          note: 'Could not understand the command. Try: "5000 ka sale hua" or "Aaj kitna balance hai"',
        };
      }

      return {
        type: parsed.type as TransactionType,
        amount: parsed.amount || 0,
        note: parsed.note || '',
        category: parsed.category || '',
      };
    }
  } catch (error) {
    console.error('AI parsing failed, falling back to rule-based:', error);
  }

  // Fallback to rule-based parsing
  return parseCommand(text);
}

// Keywords for parsing Hindi/Hinglish/English commands
const INCOME_KEYWORDS = [
  'sale', 'sales', 'bikri', 'income', 'aaya', 'mila', 'kamai', 'earning',
  'payment received', 'payment mila', 'paisa aaya', 'revenue',
];

const EXPENSE_KEYWORDS = [
  'kharcha', 'kharch', 'expense', 'spent', 'paid', 'payment', 'bill',
  'cost', 'rent', 'salary', 'purchase', 'buy', 'bought', 'khareed',
  'diya', 'dena', 'de diya',
];

const UDHAAR_GIVEN_KEYWORDS = [
  'udhaar diya', 'udhar diya', 'credit diya', 'loan diya', 'lent',
  'udhaar de diya', 'credit given', 'udhaar', 'ko diya',
];

const UDHAAR_COLLECTED_KEYWORDS = [
  'udhaar mila', 'udhar mila', 'udhaar wapas', 'credit wapas', 'collected',
  'ne diya', 'chukaya', 'chuka diya', 'wapas mila', 'repaid',
];

const BALANCE_QUERY_KEYWORDS = [
  'balance', 'kitna hai', 'kitna paisa', 'paisa kitna', 'total', 'account',
  'cash', 'funds', 'amount',
];

const RUNWAY_QUERY_KEYWORDS = [
  'runway', 'kab khatam', 'kitne din', 'khatam hoga', 'cash runway',
  'days left', 'kitna chalega', 'survive',
];

const UDHAAR_QUERY_KEYWORDS = [
  'udhaar kitna', 'pending udhaar', 'baaki', 'outstanding', 'credit pending',
  'udhaar pending', 'loan pending',
];

// Extract amount from text
function extractAmount(text: string): number | null {
  // Match patterns like "5000", "5,000", "5000 rupees", "₹5000", "rs 5000", "rs.5000"
  const patterns = [
    /₹\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i,
    /rs\.?\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i,
    /(\d+(?:,\d{3})*(?:\.\d+)?)\s*(?:rupees?|rs\.?|₹)?/i,
    /(\d+(?:,\d{3})*)\s*(?:ka|ki|ke)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      // Remove commas and parse
      const amount = parseFloat(match[1].replace(/,/g, ''));
      if (!isNaN(amount) && amount > 0) {
        return amount;
      }
    }
  }

  return null;
}

// Check if text contains any of the keywords
function containsKeyword(text: string, keywords: string[]): boolean {
  const lowerText = text.toLowerCase();
  return keywords.some((keyword) => lowerText.includes(keyword.toLowerCase()));
}

// Extract note from command (the descriptive part)
function extractNote(text: string, type: TransactionType): string {
  // Remove amount patterns
  let note = text
    .replace(/₹\s*\d+(?:,\d{3})*(?:\.\d+)?/gi, '')
    .replace(/rs\.?\s*\d+(?:,\d{3})*(?:\.\d+)?/gi, '')
    .replace(/\d+(?:,\d{3})*\s*(?:rupees?|rs\.?|₹)/gi, '')
    .replace(/\d+(?:,\d{3})*\s*(?:ka|ki|ke)/gi, '')
    .trim();

  // Remove common filler words
  note = note
    .replace(/^(aaj|today|abhi|now)\s+/i, '')
    .replace(/\s+(hua|hui|ho gaya|ho gayi|kiya|ki)$/i, '')
    .trim();

  // If note is too short, use default based on type
  if (note.length < 3) {
    const defaults: Record<TransactionType, string> = {
      income: 'Income',
      expense: 'Expense',
      udhaar_given: 'Udhaar given',
      udhaar_collected: 'Udhaar collected',
    };
    return defaults[type];
  }

  return note;
}

// Main parsing function using rule-based approach
export function parseCommand(text: string): ParsedCommand {
  const lowerText = text.toLowerCase();

  // Check for queries first
  if (containsKeyword(lowerText, BALANCE_QUERY_KEYWORDS)) {
    return { type: 'query', queryType: 'balance' };
  }
  if (containsKeyword(lowerText, RUNWAY_QUERY_KEYWORDS)) {
    return { type: 'query', queryType: 'runway' };
  }
  if (containsKeyword(lowerText, UDHAAR_QUERY_KEYWORDS)) {
    return { type: 'query', queryType: 'udhaar' };
  }

  // Try to extract amount
  const amount = extractAmount(text);

  // Determine transaction type
  let type: TransactionType | null = null;

  // Order matters - check more specific patterns first
  if (containsKeyword(lowerText, UDHAAR_COLLECTED_KEYWORDS)) {
    type = 'udhaar_collected';
  } else if (containsKeyword(lowerText, UDHAAR_GIVEN_KEYWORDS)) {
    type = 'udhaar_given';
  } else if (containsKeyword(lowerText, INCOME_KEYWORDS)) {
    type = 'income';
  } else if (containsKeyword(lowerText, EXPENSE_KEYWORDS)) {
    type = 'expense';
  }

  // If no type detected but has amount, try to infer from context
  if (!type && amount) {
    // Default to income if positive context, expense if negative
    if (lowerText.includes('mila') || lowerText.includes('aaya')) {
      type = 'income';
    } else if (lowerText.includes('gaya') || lowerText.includes('diya')) {
      type = 'expense';
    } else {
      // Default fallback
      type = 'income';
    }
  }

  // If still no type, treat as general query
  if (!type) {
    return { type: 'query', queryType: 'general' };
  }

  return {
    type,
    amount: amount || 0,
    note: extractNote(text, type),
  };
}

// Format response message based on transaction type
export function formatResponseMessage(
  type: TransactionType,
  amount: number,
  note: string
): string {
  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);

  const messages: Record<TransactionType, string> = {
    income: `✅ Income recorded: ${formattedAmount} - ${note}`,
    expense: `💸 Expense recorded: ${formattedAmount} - ${note}`,
    udhaar_given: `🤝 Udhaar given: ${formattedAmount} - ${note}`,
    udhaar_collected: `✅ Udhaar collected: ${formattedAmount} - ${note}`,
  };

  return messages[type];
}
