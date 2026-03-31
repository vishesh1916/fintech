import { NextRequest, NextResponse } from 'next/server';
import { parseCommandWithAI, formatResponseMessage } from '@/lib/parser';
import { calculateMetrics, getRecentTransactions, addTransaction } from '@/lib/metrics';
import { CommandResponse } from '@/lib/types';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    // Get authenticated user
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Please login to continue' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { text, businessType } = body;

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Text is required' },
        { status: 400 }
      );
    }

    // Parse the command using AI for better Hindi/Hinglish understanding
    const parsed = await parseCommandWithAI(text, businessType);

    let response: CommandResponse;

    if (parsed.type === 'query') {
      // Handle queries
      const metrics = await calculateMetrics(user.id);
      const recentTransactions = await getRecentTransactions(user.id);

      let message = '';
      switch (parsed.queryType) {
        case 'balance':
          message = `💰 Current balance: ₹${metrics.balance.toLocaleString('en-IN')}`;
          break;
        case 'runway':
          const days = Math.round(metrics.runwayDays);
          message = `⏱️ Cash runway: ${days > 365 ? '365+' : days} days at current burn rate of ₹${metrics.dailyBurn.toLocaleString('en-IN')}/day`;
          break;
        case 'udhaar':
          message = `🤝 Pending udhaar: ₹${metrics.udhaarOutstanding.toLocaleString('en-IN')}`;
          break;
        default:
          message = `📊 Balance: ₹${metrics.balance.toLocaleString('en-IN')}, Runway: ${Math.round(metrics.runwayDays)} days, Udhaar pending: ₹${metrics.udhaarOutstanding.toLocaleString('en-IN')}`;
      }

      response = {
        success: true,
        message,
        metrics,
        recentTransactions,
      };
    } else if (parsed.type === 'unknown') {
      // AI couldn't understand the command
      return NextResponse.json(
        { 
          success: false, 
          message: parsed.note || '❌ Command samajh nahi aaya. Try: "5000 ka sale hua" or "2000 kharcha hua"' 
        }
      );
    } else {
      // Handle transactions
      if (!parsed.amount || parsed.amount <= 0) {
        return NextResponse.json(
          { 
            success: false, 
            message: '❌ Amount not detected. Please specify an amount, e.g., "5000 ka sale hua"' 
          },
          { status: 400 }
        );
      }

      // Add transaction to database
      const transaction = await addTransaction(
        parsed.type,
        parsed.amount,
        parsed.note || '',
        user.id,
        parsed.category
      );

      // Get updated metrics
      const metrics = await calculateMetrics(user.id);
      const recentTransactions = await getRecentTransactions(user.id);

      const message = formatResponseMessage(parsed.type, parsed.amount, parsed.note || '');

      response = {
        success: true,
        message,
        transaction,
        metrics,
        recentTransactions,
      };
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('Command API error:', error);
    return NextResponse.json(
      { success: false, message: '❌ Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
