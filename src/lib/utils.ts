import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format currency in Indian Rupees
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format number in Indian style (lakhs, crores)
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

// Get risk color based on runway days
export function getRiskColor(runwayDays: number): {
  color: string;
  bgColor: string;
  textColor: string;
  label: string;
} {
  if (runwayDays > 45) {
    return {
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-700',
      label: 'Healthy',
    };
  } else if (runwayDays >= 15) {
    return {
      color: 'yellow',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-700',
      label: 'Caution',
    };
  } else {
    return {
      color: 'red',
      bgColor: 'bg-red-100',
      textColor: 'text-red-700',
      label: 'Critical',
    };
  }
}

// Calculate days between two dates
export function daysBetween(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
}

// Get relative time string
export function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}
