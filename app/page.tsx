'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/components/Logo';
import VoiceInput from '@/components/VoiceInput';
import { Jurisdiction } from '@/lib/types';

const EXAMPLE_SITUATIONS = [
  "I haven't paid my hospital bill",
  "I skipped filing my taxes",
  "I ignored a legal notice",
  "I didn't service my car",
  "I haven't paid my credit card bill",
  "I ignored a student loan notice",
  "I haven't renewed my professional license",
  "I didn't show up for jury duty",
];

const REAL_STORIES = [
  {
    situation: "Ignored parking tickets",
    outcome: "5 tickets ($250) became $1,200 with late fees, then license suspended",
    timeframe: "6 months",
  },
  {
    situation: "Skipped car oil change",
    outcome: "Engine seized, $6,500 repair on a car worth $8,000",
    timeframe: "8 months",
  },
  {
    situation: "Didn't file taxes",
    outcome: "$3,000 owed became $5,400 with penalties and interest",
    timeframe: "2 years",
  },
];

export default function Home() {
  const router = useRouter();
  const [situation, setSituation] = useState('');
  const [loading, setLoading] = useState(false);
  const [exampleIndex, setExampleIndex] = useState(0);
  const [jurisdiction, setJurisdiction] = useState<Jurisdiction>('US');

  // Rotate examples every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setExampleIndex((prev) => (prev + 1) % EXAMPLE_SITUATIONS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!situation.trim()) return;

    setLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          situation: situation.trim(),
          jurisdiction 
        }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        // Save to database and get shareable ID
        try {
          const shareResponse = await fetch('/api/share', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              result: data.data,
              situation: situation.trim()
            })
          });
          
          const shareData = await shareResponse.json();
          
          if (shareData.success && shareData.shareId) {
            // Navigate with share ID
            router.push(`/results?id=${shareData.shareId}`);
          } else {
            // Fallback to sessionStorage if database fails
            sessionStorage.setItem('analysisResult', JSON.stringify(data.data));
            sessionStorage.setItem('originalSituation', situation.trim());
            router.push('/results');
          }
        } catch (shareError) {
          console.error('Share error:', shareError);
          // Fallback to sessionStorage
          sessionStorage.setItem('analysisResult', JSON.stringify(data.data));
          sessionStorage.setItem('originalSituation', situation.trim());
          router.push('/results');
        }
      } else {
        alert(data.error || 'Failed to analyze situation. Please try again.');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto mb-8"
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Logo />
          </div>

          {/* Header */}
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl font-bold text-slate-800 mb-4"
            >
              What Happens If I Don't?
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-slate-600"
            >
              Understand the real, practical consequences
            </motion.p>
          </div>

          {/* Input Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 mb-8"
          >
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="situation"
                  className="block text-sm font-medium text-slate-700"
                >
                  What are you avoiding or ignoring?
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">or speak</span>
                  <VoiceInput
                    onTranscript={(text) => setSituation(text)}
                    disabled={loading}
                  />
                </div>
              </div>
              <textarea
                id="situation"
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Type here or click the microphone to speak..."
                rows={4}
                disabled={loading}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent resize-none text-lg disabled:bg-slate-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Jurisdiction Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                📍 Your Location (for jurisdiction-specific timelines)
              </label>
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value as Jurisdiction)}
                disabled={loading}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent text-base disabled:bg-slate-50 disabled:cursor-not-allowed"
              >
                <option value="US">🇺🇸 United States</option>
                <option value="UK">🇬🇧 United Kingdom</option>
                <option value="CA">🇨🇦 Canada</option>
                <option value="AU">🇦🇺 Australia</option>
                <option value="EU">🇪🇺 European Union</option>
                <option value="Other">🌍 Other</option>
              </select>
              <p className="text-xs text-slate-500 mt-1">
                Timelines and regulations vary by location
              </p>
            </div>

            {/* Rotating Examples */}
            <div className="mb-6 h-8 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={exampleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-sm text-slate-500 italic"
                >
                  Example: {EXAMPLE_SITUATIONS[exampleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading || !situation.trim()}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="w-full bg-slate-800 text-white py-4 rounded-xl font-semibold text-lg hover:bg-slate-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Analyzing...
                </span>
              ) : (
                'Show me what happens'
              )}
            </motion.button>
          </motion.form>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center text-sm text-slate-500"
          >
            This tool provides informational analysis, not professional advice.
          </motion.p>
        </motion.div>

        {/* Real Stories Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">
            Real Stories of Inaction
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {REAL_STORIES.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-400"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-2">
                      "{story.situation}"
                    </h3>
                  </div>
                </div>
                <p className="text-slate-700 text-sm mb-3">{story.outcome}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Escalated in {story.timeframe}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Common Examples Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">
            What You Can Explore
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: "🏥", label: "Medical Bills", color: "bg-blue-50 border-blue-300" },
              { icon: "📊", label: "Tax Issues", color: "bg-purple-50 border-purple-300" },
              { icon: "🚗", label: "Vehicle Maintenance", color: "bg-green-50 border-green-300" },
              { icon: "⚖️", label: "Legal Notices", color: "bg-red-50 border-red-300" },
              { icon: "💳", label: "Credit Cards", color: "bg-orange-50 border-orange-300" },
              { icon: "🎓", label: "Student Loans", color: "bg-indigo-50 border-indigo-300" },
              { icon: "🏠", label: "Rent & Utilities", color: "bg-yellow-50 border-yellow-300" },
              { icon: "📜", label: "Licenses & Permits", color: "bg-pink-50 border-pink-300" },
            ].map((item, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSituation(`I haven't dealt with my ${item.label.toLowerCase()}`)}
                className={`${item.color} border-2 rounded-xl p-4 text-center hover:shadow-md transition-all`}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-sm font-semibold text-slate-700">
                  {item.label}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
