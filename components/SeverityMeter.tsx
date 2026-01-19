'use client';

import { motion } from 'framer-motion';
import { SeverityLevel } from '@/lib/types';

interface SeverityMeterProps {
  severity: SeverityLevel;
}

export default function SeverityMeter({ severity }: SeverityMeterProps) {
  const severityConfig = {
    Low: { width: 25, color: 'bg-green-500', label: 'Low Risk', textColor: 'text-green-700' },
    Medium: { width: 50, color: 'bg-yellow-500', label: 'Medium Risk', textColor: 'text-yellow-700' },
    High: { width: 75, color: 'bg-orange-500', label: 'High Risk', textColor: 'text-orange-700' },
    Critical: { width: 100, color: 'bg-red-500', label: 'Critical Risk', textColor: 'text-red-700' },
  };

  const config = severityConfig[severity];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-semibold text-slate-800 mb-4">
        Severity Level
      </h2>

      <div className="space-y-4">
        {/* Severity label */}
        <div className="flex items-center justify-between">
          <span className={`text-xl font-bold ${config.textColor}`}>
            {config.label}
          </span>
          <span className="text-slate-600 text-sm">
            {severity === 'Critical' && '🔴 Immediate action required'}
            {severity === 'High' && '🟠 Act soon to minimize impact'}
            {severity === 'Medium' && '🟡 Address within reasonable timeframe'}
            {severity === 'Low' && '🟢 Manageable with timely attention'}
          </span>
        </div>

        {/* Meter bar */}
        <div className="relative h-8 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${config.width}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className={`h-full ${config.color} rounded-full shadow-lg`}
          />
          
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </div>

        {/* Scale labels */}
        <div className="flex justify-between text-xs text-slate-500">
          <span>Low</span>
          <span>Medium</span>
          <span>High</span>
          <span>Critical</span>
        </div>
      </div>
    </div>
  );
}
