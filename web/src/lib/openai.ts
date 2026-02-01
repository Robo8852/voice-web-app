import OpenAI from 'openai';

export const getOpenAIClient = (apiKey: string) => {
    return new OpenAI({
        apiKey: apiKey,
    });
};

export async function transcribeAudio(audioBlob: Blob, apiKey: string) {
    const openai = getOpenAIClient(apiKey);

    const file = new File([audioBlob], "recording.webm", { type: audioBlob.type });

    const transcription = await openai.audio.transcriptions.create({
        file: file,
        model: "whisper-1",
    });

    return transcription.text;
}
