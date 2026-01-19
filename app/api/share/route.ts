import { NextResponse } from 'next/server';
import { AnalysisResult } from '@/lib/types';

// Conditionally import KV - will be undefined if not configured
let kv: any = null;
try {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    const { kv: kvClient } = require('@vercel/kv');
    kv = kvClient;
  }
} catch (error) {
  console.warn('KV not configured, using fallback URL encoding');
}

interface ShareData {
  result: AnalysisResult;
  situation: string;
  createdAt: number;
}

/**
 * Save analysis to database and return shareable ID
 * POST /api/share
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { result, situation } = body;

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'No analysis data provided' },
        { status: 400 }
      );
    }

    // Check if KV is available
    if (!kv) {
      // Fallback to URL encoding
      const encodedData = btoa(JSON.stringify({ result, situation }));
      const origin = request.headers.get('origin') || 'http://localhost:3000';
      const fallbackUrl = `${origin}/results?d=${encodeURIComponent(encodedData)}`;
      
      return NextResponse.json({
        success: true,
        shareId: null,
        url: fallbackUrl,
        fallback: true,
      });
    }

    // Generate unique ID (8 characters)
    const shareId = Math.random().toString(36).substring(2, 10);

    // Store in KV with 30-day expiration
    const shareData: ShareData = {
      result,
      situation,
      createdAt: Date.now(),
    };

    await kv.set(`share:${shareId}`, JSON.stringify(shareData), {
      ex: 30 * 24 * 60 * 60, // 30 days in seconds
    });

    const origin = request.headers.get('origin') || 'http://localhost:3000';
    return NextResponse.json({
      success: true,
      shareId,
      url: `${origin}/results?id=${shareId}`,
    });

  } catch (error) {
    console.error('❌ Share API error:', error);
    
    // Fallback to URL encoding if anything fails
    try {
      const body = await request.json();
      const { result, situation } = body;
      const encodedData = btoa(JSON.stringify({ result, situation }));
      const origin = request.headers.get('origin') || 'http://localhost:3000';
      const fallbackUrl = `${origin}/results?d=${encodeURIComponent(encodedData)}`;
      
      return NextResponse.json({
        success: true,
        shareId: null,
        url: fallbackUrl,
        fallback: true,
      });
    } catch (fallbackError) {
      return NextResponse.json(
        { success: false, error: 'Failed to create share link' },
        { status: 500 }
      );
    }
  }
}

/**
 * Retrieve analysis from database by ID
 * GET /api/share?id=xxx
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const shareId = searchParams.get('id');

    if (!shareId) {
      return NextResponse.json(
        { success: false, error: 'Share ID required' },
        { status: 400 }
      );
    }

    if (!kv) {
      return NextResponse.json(
        { success: false, error: 'Database not configured' },
        { status: 503 }
      );
    }

    const data = await kv.get(`share:${shareId}`);

    if (!data) {
      return NextResponse.json(
        { success: false, error: 'Analysis not found or expired' },
        { status: 404 }
      );
    }

    const shareData: ShareData = JSON.parse(data as string);

    return NextResponse.json({
      success: true,
      data: shareData,
    });

  } catch (error) {
    console.error('❌ Share retrieval error:', error);
    
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve analysis' },
      { status: 500 }
    );
  }
}
