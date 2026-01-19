'use client';

import { motion } from 'framer-motion';

interface ExitPathProps {
  steps: string[];
}

export default function ExitPath({ steps }: ExitPathProps) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg p-6 mb-6 border-2 border-green-200">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-slate-800">
          Cheapest Exit Path
        </h2>
      </div>

      <p className="text-slate-600 mb-4">
        Take these actions TODAY to reduce damage and costs:
      </p>

      <div className="space-y-3">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
            className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm"
          >
            {/* Animated checkmark */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 * index + 0.3, type: 'spring' }}
              className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
            >
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>

            {/* Step content */}
            <div className="flex-1">
              <p className="text-slate-700 font-medium">{step}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg"
      >
        <p className="text-sm text-green-800">
          💡 <strong>Remember:</strong> Taking action now, even small steps,
          prevents costs from compounding and gives you more control.
        </p>
      </motion.div>
    </div>
  );
}
