'use client';

import { motion } from 'framer-motion';
import { TimelineStage } from '@/lib/types';

interface TimelineProps {
  stages: TimelineStage[];
}

export default function Timeline({ stages }: TimelineProps) {
  // Color intensity increases with timeline progression
  const getStageColor = (index: number, total: number) => {
    const intensity = (index / (total - 1)) * 100;
    if (intensity < 33) return 'bg-yellow-100 border-yellow-300';
    if (intensity < 66) return 'bg-orange-100 border-orange-300';
    return 'bg-red-100 border-red-300';
  };

  const getIconColor = (index: number, total: number) => {
    const intensity = (index / (total - 1)) * 100;
    if (intensity < 33) return 'bg-yellow-400';
    if (intensity < 66) return 'bg-orange-400';
    return 'bg-red-400';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Consequence Timeline
      </h2>

      <div className="space-y-4">
        {stages.map((stage, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
            className={`relative border-l-4 pl-6 pb-6 ${
              index === stages.length - 1 ? '' : 'border-slate-200'
            }`}
          >
            {/* Timeline dot */}
            <div
              className={`absolute -left-3 top-0 w-6 h-6 rounded-full ${getIconColor(
                index,
                stages.length
              )} border-4 border-white shadow-md`}
            ></div>

            {/* Stage content */}
            <div
              className={`rounded-xl border-2 p-4 ${getStageColor(
                index,
                stages.length
              )}`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-slate-600"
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
                  {stage.timeframe}
                </h3>
                
                {/* Confidence Badge */}
                {stage.confidence && (
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    stage.confidence === 'Very Likely' ? 'bg-red-200 text-red-800' :
                    stage.confidence === 'Likely' ? 'bg-orange-200 text-orange-800' :
                    stage.confidence === 'Possible' ? 'bg-yellow-200 text-yellow-800' :
                    'bg-slate-200 text-slate-800'
                  }`}>
                    {stage.confidence}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                {/* Likely outcomes */}
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase mb-1">
                    Likely to happen:
                  </p>
                  <p className="text-slate-700">{stage.likely_outcomes}</p>
                </div>

                {/* Possible outcomes */}
                {stage.possible_outcomes && (
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase mb-1">
                      Possible:
                    </p>
                    <p className="text-slate-600 text-sm">
                      {stage.possible_outcomes}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
