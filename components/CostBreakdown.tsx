'use client';

import { motion } from 'framer-motion';
import { CostOfInaction } from '@/lib/types';

interface CostBreakdownProps {
  cost: CostOfInaction;
}

export default function CostBreakdown({ cost }: CostBreakdownProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-semibold text-slate-800 mb-4">
        Cost of Inaction
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Financial costs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-red-50 border-2 border-red-200 rounded-xl p-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-slate-800">Financial Impact</h3>
          </div>
          <p className="text-slate-700 text-sm leading-relaxed">{cost.financial}</p>
        </motion.div>

        {/* Non-financial costs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-slate-800">Other Consequences</h3>
          </div>
          <p className="text-slate-700 text-sm leading-relaxed">
            {cost.non_financial}
          </p>
        </motion.div>
      </div>

      {/* Summary note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 p-3 bg-slate-100 rounded-lg"
      >
        <p className="text-sm text-slate-600">
          ⚠️ These costs compound over time. Early action dramatically reduces
          both financial and non-financial impacts.
        </p>
      </motion.div>
    </div>
  );
}
