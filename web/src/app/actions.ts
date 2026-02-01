'use server'

import { transcribeAudio } from '@/lib/openai';

export async function transcribeAction(formData: FormData) {
    const audioBlob = formData.get('audio') as Blob;

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";

    const apiKey = OPENAI_API_KEY || (formData.get('apiKey') as string);

    if (!audioBlob || !apiKey) {
        throw new Error('Missing audio or API key');
    }

    try {
        const text = await transcribeAudio(audioBlob, apiKey);
        return { success: true, text };
    } catch (error: any) {
        console.error('Transcription error:', error);
        return { success: false, error: error.message || 'Transcription failed' };
    }
}
