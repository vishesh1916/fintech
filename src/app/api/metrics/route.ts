import { NextRequest, NextResponse } from 'next/server';
import { calculateMetrics, getRecentTransactions, getTransactionsByDate, getCashFlowTrend } from '@/lib/metrics';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    // Get authenticated user
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Please login to continue' },
        { status: 401 }
      );
    }

    const includeCharts = request.nextUrl.searchParams.get('charts') === 'true';

    const [metrics, recentTransactions] = await Promise.all([
      calculateMetrics(user.id),
      getRecentTransactions(user.id),
    ]);

    let chartData = null;
    if (includeCharts) {
      const [dailyData, trendData] = await Promise.all([
        getTransactionsByDate(user.id),
        getCashFlowTrend(user.id),
      ]);
      chartData = { dailyData, trendData };
    }

    return NextResponse.json({
      success: true,
      metrics,
      recentTransactions,
      chartData,
    });
  } catch (error) {
    console.error('Metrics API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch metrics' },
      { status: 500 }
    );
  }
}
