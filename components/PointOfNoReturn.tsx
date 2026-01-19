'use client';

import { motion } from 'framer-motion';

interface PointOfNoReturnProps {
  points: string[];
}

export default function PointOfNoReturn({ points }: PointOfNoReturnProps) {
  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-lg p-6 mb-6 border-2 border-red-300">
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center"
        >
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
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </motion.div>
        <h2 className="text-2xl font-semibold text-slate-800">
          Point of No Return
        </h2>
      </div>

      <p className="text-slate-600 mb-4">
        Critical moments when recovery becomes significantly harder or
        irreversible:
      </p>

      <div className="space-y-3">
        {points.map((point, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
            className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-md border-l-4 border-red-500"
          >
            {/* Warning icon */}
            <div className="flex-shrink-0 w-6 h-6 text-red-500">
              <svg
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            {/* Point content */}
            <div className="flex-1">
              <p className="text-slate-700 font-medium leading-relaxed">
                {point}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg"
      >
        <p className="text-sm text-red-800">
          🚨 <strong>Act before these thresholds:</strong> Once crossed, your
          options become limited and costs increase exponentially.
        </p>
      </motion.div>
    </div>
  );
}
