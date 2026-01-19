// Type definitions for the application

export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type ConfidenceLevel = 'Very Likely' | 'Likely' | 'Possible' | 'Rare';
export type Jurisdiction = 'US' | 'UK' | 'CA' | 'AU' | 'EU' | 'Other';

export interface TimelineStage {
  timeframe: string;
  likely_outcomes: string;
  possible_outcomes?: string;
  confidence?: ConfidenceLevel;
}

export interface CostOfInaction {
  financial: string;
  non_financial: string;
}

export interface AnalysisResult {
  situation_summary: string;
  timeline: TimelineStage[];
  point_of_no_return: string[];
  cost_of_inaction: CostOfInaction;
  cheapest_exit_path: string[];
  severity: SeverityLevel;
  why_this_escalates: string;
  jurisdiction?: string;
  confidence_note?: string;
}

export interface AnalysisRequest {
  situation: string;
  jurisdiction?: Jurisdiction;
}

export interface AnalysisResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
  source?: 'groq' | 'mock';
}
