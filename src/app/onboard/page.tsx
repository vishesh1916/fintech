'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const BUSINESS_TYPES = [
  { id: 'kirana', name: 'Kirana / General Store', emoji: '🏪', description: 'Grocery and daily essentials' },
  { id: 'restaurant', name: 'Restaurant / Dhaba / Cafe', emoji: '🍽️', description: 'Food and beverages' },
  { id: 'salon', name: 'Salon / Beauty Parlor', emoji: '💇', description: 'Hair, beauty, and grooming' },
  { id: 'medical', name: 'Medical Store / Pharmacy', emoji: '💊', description: 'Medicines and healthcare' },
  { id: 'clothing', name: 'Clothing / Garments', emoji: '👔', description: 'Apparel and fashion' },
  { id: 'electronics', name: 'Electronics / Mobile Shop', emoji: '📱', description: 'Gadgets and repairs' },
  { id: 'hardware', name: 'Hardware / Building Materials', emoji: '🔧', description: 'Tools and construction' },
  { id: 'stationery', name: 'Stationery / Book Shop', emoji: '📚', description: 'Books, supplies, printing' },
  { id: 'vegetable', name: 'Vegetable / Fruit Vendor', emoji: '🥬', description: 'Fresh produce' },
  { id: 'dairy', name: 'Dairy / Milk Products', emoji: '🥛', description: 'Milk, paneer, ghee' },
  { id: 'bakery', name: 'Bakery / Sweets Shop', emoji: '🧁', description: 'Baked goods and mithai' },
  { id: 'tailoring', name: 'Tailoring / Boutique', emoji: '🧵', description: 'Custom clothing' },
  { id: 'auto', name: 'Auto Repair / Garage', emoji: '🔩', description: 'Vehicle service and parts' },
  { id: 'freelancer', name: 'Freelancer / Consultant', emoji: '💻', description: 'Professional services' },
  { id: 'tuition', name: 'Tuition / Coaching Center', emoji: '📖', description: 'Education services' },
  { id: 'other', name: 'Other Small Business', emoji: '🏢', description: 'Any other business type' },
];

const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
  'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal',
  'Visakhapatnam', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik',
  'Faridabad', 'Meerut', 'Rajkot', 'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad',
  'Amritsar', 'Allahabad', 'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior',
  'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Other',
];

export default function OnboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    businessType: '',
    businessName: '',
    city: '',
  });

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        
        if (!data.success || !data.user) {
          router.push('/login');
          return;
        }
        
        // If already onboarded, redirect to app
        if (data.user.onboarded) {
          router.push('/app');
          return;
        }
        
        setLoading(false);
      } catch {
        router.push('/login');
      }
    };
    
    checkAuth();
  }, [router]);

  const handleSelectBusiness = (typeId: string) => {
    setFormData({ ...formData, businessType: typeId });
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/auth/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to save');
      }

      // Redirect to main app
      router.push('/app');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-white/30 border-t-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🎙️</span>
            </div>
            <h1 className="text-2xl font-bold text-white">AI Voice CFO</h1>
          </div>
          
          {/* Progress */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-emerald-400' : 'bg-white/30'}`}></div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-emerald-400' : 'bg-white/30'}`}></div>
            <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-emerald-400' : 'bg-white/30'}`}></div>
          </div>
          
          <h2 className="text-xl md:text-2xl font-semibold text-white mb-2">
            {step === 1 ? 'Aapka Business Kaisa Hai?' : 'Almost Done!'}
          </h2>
          <p className="text-indigo-200">
            {step === 1 
              ? 'Select your business type to get personalized financial insights'
              : 'Add a few more details to complete your profile'
            }
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="max-w-md mx-auto mb-6 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        {/* Step 1: Business Type Selection */}
        {step === 1 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {BUSINESS_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => handleSelectBusiness(type.id)}
                className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-emerald-400/50 rounded-xl p-4 text-center transition-all duration-200 hover:scale-105"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                  {type.emoji}
                </div>
                <h3 className="text-white font-medium text-sm mb-1">{type.name}</h3>
                <p className="text-white/50 text-xs">{type.description}</p>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Business Details */}
        {step === 2 && (
          <div className="max-w-md mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              {/* Selected Business Type */}
              <div className="flex items-center gap-3 mb-6 p-3 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
                <span className="text-3xl">
                  {BUSINESS_TYPES.find(t => t.id === formData.businessType)?.emoji}
                </span>
                <div>
                  <p className="text-emerald-300 text-sm font-medium">Selected Business</p>
                  <p className="text-white">
                    {BUSINESS_TYPES.find(t => t.id === formData.businessType)?.name}
                  </p>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="ml-auto text-white/50 hover:text-white text-sm"
                >
                  Change
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1.5">
                    Business Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="e.g., Sharma General Store"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1.5">
                    City (Optional)
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50 transition appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-indigo-900">Select your city</option>
                    {INDIAN_CITIES.map((city) => (
                      <option key={city} value={city} className="bg-indigo-900">
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Setting up...
                      </span>
                    ) : (
                      'Start Managing My Finances →'
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Info */}
            <p className="text-center text-white/40 text-sm mt-4">
              You can always change these settings later
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
