import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import axios from 'axios';
import { AnalysisRequest, AnalysisResult, AnalysisResponse } from '@/lib/types';
import { getMockAnalysis } from '@/lib/analyzeMock';

// Initialize Groq client (primary reasoning engine)
const groq = process.env.GROQ_API_KEY
  ? new Groq({ apiKey: process.env.GROQ_API_KEY })
  : null;

// Perplexity API configuration (optional fact grounding)
const PERPLEXITY_API_KEY = process.env.PERPLEXITY_API_KEY;
const PERPLEXITY_API_URL = 'https://api.perplexity.ai/chat/completions';

/**
 * SYSTEM PROMPT for both LLMs
 * - Tone: neutral, calm, factual, non-judgmental
 * - Never shame, scare, or say "you should"
 * - Distinguish Likely / Possible / Rare outcomes
 * - Include disclaimer if legal/medical topics appear
 * - Add confidence labels to outcomes
 */
const SYSTEM_PROMPT = `You are an informational assistant that explains the practical consequences of ignoring everyday responsibilities.

RULES:
- Tone: neutral, calm, factual, non-judgmental
- Never shame, scare, or use phrases like "you should"
- Distinguish between "likely outcomes" (common) and "possible outcomes" (less common but realistic)
- If the topic involves legal, medical, or financial matters, include: "This is informational only, not professional advice"
- Focus on REAL, PRACTICAL consequences, not motivation or therapy
- Add confidence labels: "Very Likely", "Likely", "Possible", "Rare"
- Adapt timelines and regulations based on the user's jurisdiction

OUTPUT FORMAT: Respond ONLY with valid JSON matching this structure:
{
  "situation_summary": "neutral one-sentence paraphrase",
  "jurisdiction": "note about jurisdiction assumption (e.g., 'Assuming United States regulations')",
  "confidence_note": "brief note about confidence levels used",
  "timeline": [
    {
      "timeframe": "specific time period (e.g., '0-30 days', '1-3 months')",
      "likely_outcomes": "realistic, factual consequences that commonly occur",
      "possible_outcomes": "less common but realistic consequences",
      "confidence": "Very Likely | Likely | Possible | Rare"
    }
  ],
  "point_of_no_return": [
    "explicit moments when recovery becomes harder or irreversible"
  ],
  "cost_of_inaction": {
    "financial": "estimated cost ranges with specifics",
    "non_financial": "credit impact, service disruption, legal exposure, etc."
  },
  "cheapest_exit_path": [
    "1-3 concrete actions user can take TODAY to reduce damage"
  ],
  "severity": "Low | Medium | High | Critical",
  "why_this_escalates": "simple explanation of system logic that causes escalation"
}

IMPORTANT: 
- Include disclaimer if legal/medical: Add it naturally in the explanation
- Be specific with numbers and timeframes
- Keep explanations concise and factual
- Do not add extra JSON keys
- Assign appropriate confidence levels to each timeline stage`;

/**
 * Call GROQ API for primary reasoning
 */
async function callGroq(situation: string, jurisdiction?: string): Promise<AnalysisResult | null> {
  if (!groq) {
    console.log('⚠️ GROQ API key not configured');
    return null;
  }

  try {
    console.log('🧠 Calling GROQ for analysis...');
    
    const jurisdictionNote = jurisdiction 
      ? `\n\nIMPORTANT: Adapt timelines and regulations for ${getJurisdictionName(jurisdiction)} jurisdiction.`
      : '';
    
    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { 
          role: 'user', 
          content: `Analyze this situation: "${situation}"${jurisdictionNote}\n\nProvide a structured analysis of what happens if this responsibility is ignored. Remember to be factual, non-judgmental, include confidence labels, and include realistic timelines and costs.`
        }
      ],
      model: 'llama-3.3-70b-versatile', // Latest Llama 3.3 70B - best balance of speed (280 tps) and quality
      temperature: 0.3, // Lower temperature for factual consistency
      max_tokens: 2048,
      response_format: { type: 'json_object' }, // Enforce JSON output
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content received from Groq');
    }

    const result = JSON.parse(content) as AnalysisResult;
    console.log('✅ GROQ analysis complete');
    return result;
    
  } catch (error) {
    console.error('❌ GROQ API error:', error);
    return null;
  }
}

/**
 * Helper function to get full jurisdiction name
 */
function getJurisdictionName(code: string): string {
  const names: Record<string, string> = {
    'US': 'United States',
    'UK': 'United Kingdom',
    'CA': 'Canada',
    'AU': 'Australia',
    'EU': 'European Union',
    'Other': 'International'
  };
  return names[code] || code;
}

/**
 * 
}

/**
 * Call Perplexity API for fact grounding (optional enrichment)
 * Only used to verify/enrich specific factual claims from Groq
 */
async function callPerplexity(
  situation: string, 
  groqResult: AnalysisResult
): Promise<AnalysisResult> {
  if (!PERPLEXITY_API_KEY) {
    console.log('⚠️ Perplexity API key not configured, skipping fact grounding');
    return groqResult;
  }

  try {
    console.log('🔍 Calling Perplexity for fact grounding...');
    
    // Ask Perplexity to verify key factual claims
    const verificationPrompt = `Verify these factual claims about "${situation}":
1. Timeline accuracy: ${JSON.stringify(groqResult.timeline)}
2. Financial cost ranges: ${groqResult.cost_of_inaction.financial}
3. Legal/regulatory facts in: ${groqResult.why_this_escalates}

Respond with JSON containing corrections or confirmations for:
- timeline_corrections: any timeline adjustments with sources
- cost_corrections: any cost range updates with sources
- additional_facts: any critical facts missing from the analysis

If everything is accurate, respond with empty arrays. Be concise.`;

    const response = await axios.post(
      PERPLEXITY_API_URL,
      {
        model: 'sonar', // Lightweight, cost-effective search model with grounding for fact-checking
        messages: [
          { 
            role: 'system', 
            content: 'You verify factual claims and provide source-based corrections. Be concise and only correct if genuinely inaccurate.' 
          },
          { role: 'user', content: verificationPrompt }
        ],
        temperature: 0.2,
        max_tokens: 1000,
      },
      {
        headers: {
          'Authorization': `Bearer ${PERPLEXITY_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 10000, // 10 second timeout
      }
    );

    const perplexityContent = response.data.choices[0]?.message?.content;
    console.log('✅ Perplexity fact check complete');
    
    // TODO: Parse Perplexity response and merge corrections into groqResult
    // For MVP, we'll just return groqResult as-is
    // In production, you'd parse the corrections and update specific fields
    
    return groqResult;
    
  } catch (error) {
    console.error('⚠️ Perplexity API error (non-critical):', error);
    // If Perplexity fails, proceed with Groq output
    return groqResult;
  }
}

/**
 * Main API route handler
 * POST /api/analyze
 */
export async function POST(request: Request) {
  try {
    const body: AnalysisRequest = await request.json();
    const { situation, jurisdiction } = body;

    if (!situation || situation.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Please provide a situation to analyze' },
        { status: 400 }
      );
    }

    console.log('📝 Analyzing:', situation, jurisdiction ? `(${jurisdiction})` : '');

    // STEP 1: Call GROQ for primary analysis
    let result = await callGroq(situation, jurisdiction);

    // STEP 2: If Groq succeeds, optionally enrich with Perplexity
    if (result) {
      result = await callPerplexity(situation, result);
      
      const response: AnalysisResponse = {
        success: true,
        data: result,
        source: 'groq',
      };
      
      return NextResponse.json(response);
    }

    // STEP 3: Fallback to mock data if APIs fail
    console.log('⚠️ Using mock data fallback');
    const mockResult = getMockAnalysis(situation);
    
    const response: AnalysisResponse = {
      success: true,
      data: mockResult,
      source: 'mock',
    };
    
    return NextResponse.json(response);

  } catch (error) {
    console.error('❌ API route error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'An error occurred while analyzing your situation. Please try again.' 
      },
      { status: 500 }
    );
  }
}
