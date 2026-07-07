import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Mock social media API call
async function publishToSocialPlatform(platform: string, videoUrl: string) {
  // Simulate timeout/failure for demonstration
  if (Math.random() > 0.7) {
    throw new Error(`Timeout publishing to ${platform}`);
  }
  return { success: true, platform };
}

// Exponential backoff implementation
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    console.log(`Retry attempt left: ${retries}. Waiting ${delay}ms...`);
    await new Promise(resolve => setTimeout(resolve, delay));
    return retryWithBackoff(fn, retries - 1, delay * 2); // Exponential backoff
  }
}

export async function POST(req: Request) {
  try {
    const { videoId, platforms } = await req.json(); // platforms: ['YouTube', 'TikTok', 'LinkedIn']
    
    const video = await prisma.videoAsset.findUnique({ where: { id: videoId } });
    if (!video) return NextResponse.json({ error: 'Video not found' }, { status: 404 });

    const results = [];

    for (const platform of platforms) {
      try {
        // Use exponential backoff for publishing timeouts
        const result = await retryWithBackoff(() => publishToSocialPlatform(platform, video.originalUrl));
        results.push({ platform, status: 'SUCCESS', result });
        
        // AI SEO Optimizer trigger (conceptual)
        // await generateSEOContent(video.id, platform);
        
      } catch (error: any) {
        results.push({ platform, status: 'FAILED', error: error.message });
      }
    }

    return NextResponse.json({ 
      message: 'Publishing attempts completed', 
      results 
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}