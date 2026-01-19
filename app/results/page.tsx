'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AnalysisResult } from '@/lib/types';
import Logo from '@/components/Logo';
import Timeline from '@/components/Timeline';
import SeverityMeter from '@/components/SeverityMeter';
import ExitPath from '@/components/ExitPath';
import CostBreakdown from '@/components/CostBreakdown';
import PointOfNoReturn from '@/components/PointOfNoReturn';
import Accordion from '@/components/Accordion';
import ShareLink from '@/components/ShareLink';

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [situation, setSituation] = useState<string>('');
  const [shareUrl, setShareUrl] = useState<string>('');

  useEffect(() => {
    const loadAnalysis = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const shareId = urlParams.get('id');
      const urlData = urlParams.get('d');
      
      // Check if data is from database (shared link with ID)
      if (shareId) {
        try {
          const response = await fetch(`/api/share?id=${shareId}`);
          const json = await response.json();
          
          if (json.success && json.data) {
            setResult(json.data.result);
            setSituation(json.data.situation);
            setShareUrl(`${window.location.origin}/results?id=${shareId}`);
            return;
          } else {
            console.error('Failed to load analysis:', json.error);
            router.push('/');
            return;
          }
        } catch (error) {
          console.error('Failed to load shared analysis:', error);
          router.push('/');
          return;
        }
      }
      
      // Fallback: Check if data is in URL parameter (old format)
      if (urlData) {
        try {
          const decoded = JSON.parse(atob(decodeURIComponent(urlData)));
          setResult(decoded.result);
          setSituation(decoded.situation);
          setShareUrl(window.location.href);
          return;
        } catch (error) {
          console.error('Failed to parse URL data:', error);
        }
      }
      
      // Last resort: retrieve from sessionStorage (for local dev)
      const storedResult = sessionStorage.getItem('analysisResult');
      const storedSituation = sessionStorage.getItem('originalSituation');

      if (storedResult) {
        try {
          const parsedResult: AnalysisResult = JSON.parse(storedResult);
          setResult(parsedResult);
          setSituation(storedSituation || '');
          
          // Try to save to database for sharing
          try {
            const shareResponse = await fetch('/api/share', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                result: parsedResult,
                situation: storedSituation || ''
              })
            });
            
            const shareData = await shareResponse.json();
            if (shareData.success) {
              setShareUrl(shareData.url);
            }
          } catch (shareError) {
            console.error('Failed to create share link:', shareError);
            setShareUrl(window.location.href);
          }
          return;
        } catch (error) {
          console.error('Failed to parse stored result:', error);
        }
      }
      
      // No data found anywhere - redirect to home
      router.push('/');
    };
    
    loadAnalysis();
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => router.push('/')}
              className="text-slate-600 hover:text-slate-800 flex items-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              New Analysis
            </button>
            <div className="flex items-center gap-4">
              {shareUrl && <ShareLink shareUrl={shareUrl} />}
              <Logo />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Analysis Results
          </h1>
          {situation && (
            <p className="text-slate-600 italic">"{situation}"</p>
          )}
        </motion.div>

        {/* Situation Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <h2 className="text-xl font-semibold text-slate-800 mb-3">
            Situation Summary
          </h2>
          <p className="text-slate-700 text-lg mb-3">{result.situation_summary}</p>
          
          {/* Jurisdiction and Confidence Notes */}
          <div className="flex flex-wrap gap-3 mt-4">
            {result.jurisdiction && (
              <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-blue-800 font-medium">{result.jurisdiction}</span>
              </div>
            )}
            {result.confidence_note && (
              <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-lg px-3 py-2">
                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-purple-800">{result.confidence_note}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Severity Meter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <SeverityMeter severity={result.severity} />
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Timeline stages={result.timeline} />
        </motion.div>

        {/* Point of No Return */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <PointOfNoReturn points={result.point_of_no_return} />
        </motion.div>

        {/* Cost Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <CostBreakdown cost={result.cost_of_inaction} />
        </motion.div>

        {/* Exit Path */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <ExitPath steps={result.cheapest_exit_path} />
        </motion.div>

        {/* Why This Escalates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Accordion
            title="Why This Escalates"
            content={result.why_this_escalates}
          />
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center text-sm text-slate-500"
        >
          This analysis is informational only and does not constitute legal,
          financial, or medical advice. Consult appropriate professionals for
          your specific situation.
        </motion.div>
      </div>
    </main>
  );
}
