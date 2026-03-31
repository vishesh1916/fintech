import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, generateToken, setAuthCookie, BUSINESS_TYPES } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const tokenUser = await getCurrentUser();
    
    if (!tokenUser) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { businessType, businessName, city } = body;

    // Validate business type
    if (!businessType) {
      return NextResponse.json(
        { success: false, error: 'Please select your business type' },
        { status: 400 }
      );
    }

    const validType = BUSINESS_TYPES.find(t => t.id === businessType);
    if (!validType) {
      return NextResponse.json(
        { success: false, error: 'Invalid business type' },
        { status: 400 }
      );
    }

    // Update user
    const user = await prisma.user.update({
      where: { id: tokenUser.id },
      data: {
        businessType,
        businessName: businessName || validType.name,
        city: city || null,
        onboarded: true,
      },
    });

    // Generate new token with updated info
    const token = generateToken({
      id: user.id,
      email: user.email,
      name: user.name,
      businessType: user.businessType || undefined,
      businessName: user.businessName || undefined,
      onboarded: user.onboarded,
    });

    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      message: 'Business profile saved!',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        businessType: user.businessType,
        businessName: user.businessName,
        city: user.city,
        onboarded: user.onboarded,
      },
    });
  } catch (error) {
    console.error('Onboard error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save business profile' },
      { status: 500 }
    );
  }
}
