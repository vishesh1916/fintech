import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { FinancialMetrics, Transaction } from '@/lib/types';
import { getCurrentUser } from '@/lib/auth';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

interface AdviceRequest {
  metrics: FinancialMetrics;
  recentTransactions: Transaction[];
  userQuestion?: string;
  businessType?: string;
  businessName?: string;
  city?: string;
}

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Please login to continue' },
        { status: 401 }
      );
    }

    const body: AdviceRequest = await request.json();
    const { metrics, recentTransactions, userQuestion, businessType, businessName, city } = body;

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your-gemini-api-key-here') {
      return NextResponse.json({
        success: true,
        insights: getDefaultInsights(metrics),
      });
    }

    // Build context for AI with business-specific information
    const context = buildContext(metrics, recentTransactions, businessType, businessName, city);

    try {
      // Call Gemini AI with enhanced prompt for real-time business advice
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      
      const currentDate = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      const prompt = `You are an expert AI CFO assistant for Indian small businesses. Today is ${currentDate}.

Your role is to provide:
1. Personalized financial advice based on the business type
2. Real-time actionable suggestions considering Indian business context
3. Industry-specific tips for growth and cost optimization
4. Advice in simple English with natural Hindi/Hinglish words

IMPORTANT GUIDELINES:
- Be specific to the business type (${businessType || 'general'})
- Consider current Indian economic conditions and seasonal factors
- Suggest practical steps the owner can take TODAY
- Include specific amounts when suggesting savings/improvements
- Mention relevant schemes/programs if applicable (GST, digital payments, etc.)

Business Context:
${context}

${userQuestion ? `User asked: "${userQuestion}"` : 'Provide 3-4 actionable financial insights.'}

Respond with 3-4 bullet points. Each point should be specific, actionable, and relevant to a ${businessType || 'small'} business in India. Use ₹ symbol for amounts.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse bullet points from response
      const insights = parseInsights(text);

      return NextResponse.json({
        success: true,
        insights,
      });
    } catch (aiError) {
      console.error('Gemini API error:', aiError);
      return NextResponse.json({
        success: true,
        insights: getDefaultInsights(metrics),
      });
    }
  } catch (error) {
    console.error('Advice API error:', error);
    return NextResponse.json(
      { success: false, insights: [], error: 'Failed to generate advice' },
      { status: 500 }
    );
  }
}

function buildContext(
  metrics: FinancialMetrics,
  recentTransactions: Transaction[],
  businessType?: string,
  businessName?: string,
  city?: string
): string {
  const formatCurrency = (amount: number) => 
    `₹${amount.toLocaleString('en-IN')}`;

  const riskLevel = metrics.runwayDays > 45 ? 'healthy' : 
    metrics.runwayDays > 15 ? 'moderate' : 'critical';

  const recentTxSummary = recentTransactions
    .slice(0, 5)
    .map(tx => `- ${tx.type}: ${formatCurrency(tx.amount)} (${tx.note || 'no note'})`)
    .join('\n');

  const businessInfo = [
    businessName ? `Business Name: ${businessName}` : null,
    businessType ? `Business Type: ${businessType}` : null,
    city ? `Location: ${city}, India` : 'Location: India',
  ].filter(Boolean).join('\n');

  return `
${businessInfo}

Financial Summary:
- Current Balance: ${formatCurrency(metrics.balance)}
- Total Income: ${formatCurrency(metrics.totalIncome)}
- Total Expenses: ${formatCurrency(metrics.totalExpense)}
- Daily Burn Rate: ${formatCurrency(metrics.dailyBurn)}/day
- Cash Runway: ${Math.round(metrics.runwayDays)} days (${riskLevel} risk level)
- Udhaar Outstanding: ${formatCurrency(metrics.udhaarOutstanding)}
- Udhaar Given: ${formatCurrency(metrics.udhaarGiven)}
- Udhaar Collected: ${formatCurrency(metrics.udhaarCollected)}

Recent Transactions:
${recentTxSummary || 'No recent transactions'}
`;
}

function parseInsights(text: string): string[] {
  // Split by newlines and filter bullet points
  const lines = text.split('\n');
  const insights: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    // Match lines starting with *, -, •, or numbers
    if (trimmed.match(/^[\*\-•]\s*/) || trimmed.match(/^\d+[\.\)]\s*/)) {
      const cleaned = trimmed
        .replace(/^[\*\-•]\s*/, '')
        .replace(/^\d+[\.\)]\s*/, '')
        .trim();
      if (cleaned.length > 10) {
        insights.push(cleaned);
      }
    }
  }

  // If no bullet points found, split by sentences
  if (insights.length === 0 && text.length > 20) {
    const sentences = text.split(/[।\.]\s+/).filter(s => s.length > 15);
    return sentences.slice(0, 4);
  }

  return insights.slice(0, 4);
}

function getDefaultInsights(metrics: FinancialMetrics): string[] {
  const insights: string[] = [];

  // Runway-based advice
  if (metrics.runwayDays < 15) {
    insights.push('⚠️ Runway bahut kam hai! Expenses cut karein aur udhaar jaldi collect karein.');
  } else if (metrics.runwayDays < 45) {
    insights.push('💡 Runway thoda kam hai. Backup plan banayein aur income badhane ki sochein.');
  } else {
    insights.push('✅ Aapka cash flow healthy hai. Keep it up!');
  }

  // Udhaar advice
  if (metrics.udhaarOutstanding > 0) {
    const udhaarPercent = (metrics.udhaarOutstanding / metrics.totalIncome) * 100;
    if (udhaarPercent > 20) {
      insights.push(`🤝 Udhaar ₹${metrics.udhaarOutstanding.toLocaleString('en-IN')} pending hai - jaldi collect karein.`);
    } else {
      insights.push(`📝 Udhaar tracking achhi hai. ₹${metrics.udhaarOutstanding.toLocaleString('en-IN')} pending.`);
    }
  }

  // Daily burn insight
  if (metrics.dailyBurn > 0) {
    insights.push(`📊 Daily kharcha ~₹${metrics.dailyBurn.toLocaleString('en-IN')} hai. Monitor karein.`);
  }

  // Income vs expense ratio
  if (metrics.totalExpense > metrics.totalIncome * 0.8) {
    insights.push('💰 Expenses income ke 80% se zyada hain. Cost cutting explore karein.');
  }

  return insights.slice(0, 4);
}
