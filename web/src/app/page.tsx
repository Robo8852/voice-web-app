import { VoiWidget } from '@/components/voi-widget'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start pt-12 md:pt-16 pb-8 px-4">
      <VoiWidget />

      <footer className="mt-auto pt-6 text-white/20 text-[0.7rem] font-medium tracking-widest uppercase">
        Powered by OpenAI Whisper
      </footer>
    </main>
  )
}
