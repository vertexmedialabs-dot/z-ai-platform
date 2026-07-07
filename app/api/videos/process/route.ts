import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ApiProvider } from '@prisma/client';

// Simulated API call to a TTS/Dubbing provider
async function callDubbingProvider(provider: ApiProvider, apiKey: string, text: string) {
  console.log(`Attempting to use ${provider} for dubbing...`);
  
  // Simulate ElevenLabs failing due to rate limit
  if (provider === 'ElevenLabs') {
    throw new Error('429 Too Many Requests: Rate limit exceeded');
  }
  
  // Simulate OpenAI TTS success
  if (provider === 'OpenAI') {
    return { success: true, audioUrl: 'https://s3.example.com/audio.mp3' };
  }
  
  throw new Error('Provider failed');
}

export async function POST(req: Request) {
  try {
    const { videoId, targetLanguage } = await req.json();

    const video = await prisma.videoAsset.findUnique({
      where: { id: videoId },
      include: { workspace: true }
    });

    if (!video) return NextResponse.json({ error: 'Video not found' }, { status: 404 });

    // Update status
    await prisma.videoAsset.update({
      where: { id: videoId },
      data: { status: 'PROCESSING' }
    });

    // 1. Dispatch Background Job to Queue (Kafka/RabbitMQ conceptually)
    // e.g., queue.publish('video_tasks', { videoId, type: 'TRANSCRIBE_AND_HOOKS' })

    // 2. Smart Fallback Logic for Dubbing
    const primaryProvider = await prisma.adminSettings.findUnique({ 
      where: { provider: 'ElevenLabs' } 
    });

    if (!primaryProvider || !primaryProvider.apiKey) {
      return NextResponse.json({ error: 'Primary dubbing provider not configured' }, { status: 500 });
    }

    try {
      // Try primary provider
      await callDubbingProvider(primaryProvider.provider, primaryProvider.apiKey, "Transcript text here");
      console.log("Dubbing completed with primary provider.");
    } catch (error: any) {
      console.warn(`Primary provider (${primaryProvider.provider}) failed: ${error.message}`);
      
      // Check if fallback is active
      if (primaryProvider.isFallbackActive && primaryProvider.fallbackProvider) {
        const fallbackProvider = await prisma.adminSettings.findUnique({ 
          where: { provider: primaryProvider.fallbackProvider } 
        });

        if (fallbackProvider && fallbackProvider.apiKey) {
          console.log(`Falling back to ${fallbackProvider.provider}...`);
          await callDubbingProvider(fallbackProvider.provider, fallbackProvider.apiKey, "Transcript text here");
          console.log("Dubbing completed with fallback provider.");
        } else {
          throw new Error('Fallback provider configured but not found in DB');
        }
      } else {
        throw new Error('Dubbing failed and no fallback active');
      }
    }

    // Simulate completion (In production, this is handled by a queue consumer updating the DB)
    await prisma.videoAsset.update({
      where: { id: videoId },
      data: { status: 'COMPLETED', viralScore: 88 }
    });

    return NextResponse.json({ success: true, message: 'Video processing initiated with smart fallback logic applied.' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}