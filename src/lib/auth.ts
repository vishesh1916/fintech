import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'ai-voice-cfo-secret-key-2024';
const COOKIE_NAME = 'auth_token';

export interface UserPayload {
  id: string;
  email: string;
  name: string;
  businessType?: string;
  businessName?: string;
  onboarded: boolean;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(user: UserPayload): string {
  return jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): UserPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as UserPayload;
  } catch {
    return null;
  }
}

export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

export async function getAuthCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value;
}

export async function removeAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getCurrentUser(): Promise<UserPayload | null> {
  const token = await getAuthCookie();
  if (!token) return null;
  return verifyToken(token);
}

// Business types for Indian SMBs
export const BUSINESS_TYPES = [
  { id: 'kirana', name: 'Kirana / General Store', emoji: '🏪', description: 'Grocery and daily essentials shop' },
  { id: 'restaurant', name: 'Restaurant / Dhaba', emoji: '🍽️', description: 'Food service and eatery' },
  { id: 'salon', name: 'Salon / Beauty Parlour', emoji: '💇', description: 'Hair and beauty services' },
  { id: 'medical', name: 'Medical Store / Pharmacy', emoji: '💊', description: 'Medicines and healthcare products' },
  { id: 'clothing', name: 'Clothing / Garment Shop', emoji: '👕', description: 'Apparel and fashion retail' },
  { id: 'electronics', name: 'Electronics / Mobile Shop', emoji: '📱', description: 'Electronics and mobile accessories' },
  { id: 'hardware', name: 'Hardware / Building Materials', emoji: '🔧', description: 'Tools and construction supplies' },
  { id: 'stationery', name: 'Stationery / Book Shop', emoji: '📚', description: 'Books, stationery, and office supplies' },
  { id: 'vegetable', name: 'Vegetable / Fruit Vendor', emoji: '🥬', description: 'Fresh produce retail' },
  { id: 'dairy', name: 'Dairy / Milk Products', emoji: '🥛', description: 'Milk and dairy products' },
  { id: 'bakery', name: 'Bakery / Sweet Shop', emoji: '🍰', description: 'Baked goods and sweets' },
  { id: 'tailoring', name: 'Tailoring / Boutique', emoji: '🧵', description: 'Custom clothing and alterations' },
  { id: 'auto', name: 'Auto Repair / Garage', emoji: '🚗', description: 'Vehicle repair and service' },
  { id: 'freelancer', name: 'Freelancer / Consultant', emoji: '💼', description: 'Professional services and consulting' },
  { id: 'tuition', name: 'Tuition / Coaching', emoji: '📖', description: 'Education and tutoring services' },
  { id: 'other', name: 'Other Business', emoji: '🏢', description: 'Any other type of business' },
];

// Get category suggestions based on business type
export function getCategoriesForBusiness(businessType: string) {
  const categories: Record<string, { income: string[]; expense: string[] }> = {
    kirana: {
      income: ['Daily Sales', 'Wholesale', 'Home Delivery', 'Credit Collection'],
      expense: ['Stock Purchase', 'Rent', 'Electricity', 'Staff Salary', 'Transport', 'Shop Maintenance'],
    },
    restaurant: {
      income: ['Dine-in Sales', 'Parcel/Takeaway', 'Delivery Orders', 'Catering'],
      expense: ['Raw Materials', 'Staff Salary', 'Rent', 'Gas/Fuel', 'Utilities', 'Packaging'],
    },
    salon: {
      income: ['Haircut', 'Facial/Beauty', 'Bridal', 'Products Sale'],
      expense: ['Products/Supplies', 'Rent', 'Staff Salary', 'Equipment', 'Utilities'],
    },
    medical: {
      income: ['Medicine Sales', 'OTC Products', 'Health Products'],
      expense: ['Medicine Purchase', 'Rent', 'Staff Salary', 'License Fees', 'Utilities'],
    },
    freelancer: {
      income: ['Project Payment', 'Consulting Fee', 'Retainer', 'Commission'],
      expense: ['Software/Tools', 'Internet', 'Equipment', 'Travel', 'Marketing'],
    },
    default: {
      income: ['Sales', 'Service', 'Commission', 'Other Income'],
      expense: ['Purchase', 'Rent', 'Salary', 'Utilities', 'Transport', 'Marketing', 'Maintenance'],
    },
  };

  return categories[businessType] || categories.default;
}
