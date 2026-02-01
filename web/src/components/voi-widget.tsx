'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Square, Copy, Trash2, Check, Loader2, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useRecord } from '@/hooks/use-record'
import { transcribeAction } from '@/app/actions'
import { cn } from '@/lib/utils'

interface HistoryItem {
    id: number
    text: string
    timestamp: Date
}

export function VoiWidget() {
    const [appStatus, setAppStatus] = useState<'ready' | 'recording' | 'transcribing' | 'error'>('ready')
    const [transcription, setTranscription] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [copied, setCopied] = useState(false)
    const [history, setHistory] = useState<HistoryItem[]>([])

    const { isRecording, audioBlob, startRecording, stopRecording } = useRecord()

    const handleToggleRecording = async () => {
        if (appStatus === 'recording') {
            stopRecording()
        } else {
            setErrorMessage('')
            try {
                await startRecording()
                setAppStatus('recording')
            } catch (err) {
                setErrorMessage('Could not access microphone.')
                setAppStatus('error')
            }
        }
    }

    // Handle transcription when recording stops and blob is ready
    useEffect(() => {
        if (!isRecording && audioBlob && appStatus === 'recording') {
            handleTranscribe(audioBlob)
        }
    }, [isRecording, audioBlob, appStatus])

    const handleTranscribe = async (blob: Blob) => {
        setAppStatus('transcribing')
        const formData = new FormData()
        formData.append('audio', blob)

        try {
            const result = await transcribeAction(formData)
            if (result.success && result.text) {
                setTranscription(prev => prev + (prev ? ' ' : '') + result.text)
                setAppStatus('ready')
            } else {
                setErrorMessage(result.error || 'Transcription failed.')
                setAppStatus('error')
            }
        } catch (err) {
            setErrorMessage('Network error during transcription.')
            setAppStatus('error')
        }
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(transcription)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const saveToHistory = () => {
        if (transcription.trim()) {
            setHistory(prev => [
                { id: Date.now(), text: transcription, timestamp: new Date() },
                ...prev
            ].slice(0, 10)) // Keep last 10 items
            setTranscription('')
        }
    }

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    return (
        <div className="w-full max-w-8xl flex flex-col gap-6">
            {/* Main Card - Enlarged */}
            <Card className="w-full h-[500px] md:h-[700px] p-6 md:p-8 glass relative flex flex-col md:flex-row overflow-hidden border-none text-white rounded-[32px] transition-all duration-500">
                <div className="absolute top-5 left-0 right-0 flex justify-center items-center pointer-events-none z-20">
                    <span className="text-[0.75rem] font-extrabold tracking-widest text-white/60 uppercase">Savanna hope this helps!</span>
                </div>

                {/* Mic Button Section - More breathing room */}
                <div className="flex-none flex flex-col items-center justify-center my-6 md:my-0 md:w-72 md:mr-8 pt-6 md:pt-0">
                    <div className="relative w-[140px] h-[140px] flex items-center justify-center">
                        <AnimatePresence>
                            {appStatus === 'recording' && (
                                <motion.div
                                    className="absolute inset-0 rounded-full border-2 border-primary"
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1.6, opacity: 0 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                                />
                            )}
                        </AnimatePresence>
                        <Button
                            size="icon"
                            className={cn(
                                "w-[110px] h-[110px] rounded-full border-none transition-all duration-300 z-10",
                                appStatus === 'recording' ? "bg-red-500 hover:bg-red-600 shadow-[0_0_30px_rgba(239,68,68,0.5)]" : "bg-[var(--primary-gradient)] hover:scale-105 shadow-[0_0_30px_var(--primary-glow)]"
                            )}
                            onClick={handleToggleRecording}
                            disabled={appStatus === 'transcribing'}
                        >
                            {appStatus === 'recording' ? (
                                <Square className="h-10 w-10 fill-current" />
                            ) : (
                                <Mic className="h-11 w-11 text-white" />
                            )}
                        </Button>
                    </div>

                    <p className={cn("mt-5 text-[0.9rem] font-medium flex items-center gap-2", appStatus === 'error' ? "text-red-400" : "text-white/60")}>
                        {appStatus === 'ready' && 'Ready'}
                        {appStatus === 'recording' && 'Recording...'}
                        {appStatus === 'transcribing' && (
                            <>
                                Transcribing...
                                <Loader2 className="h-4 w-4 animate-spin" />
                            </>
                        )}
                        {appStatus === 'error' && 'Error'}
                    </p>

                    {errorMessage && (
                        <p className="mt-3 bg-red-500/10 text-red-400 text-[0.75rem] text-center p-2 rounded-lg max-w-[200px]">
                            {errorMessage}
                        </p>
                    )}
                </div>

                {/* Transcription Area - More space */}
                <div className="flex-1 flex flex-col min-h-0 bg-black/20 rounded-2xl border border-[var(--glass-border)] mt-2 md:mt-8">
                    <div className="relative flex-1 w-full">
                        <div className="absolute inset-0 overflow-y-auto scrollbar-glass p-6 pb-12">
                            {transcription ? (
                                <p className="text-white text-base leading-relaxed whitespace-pre-wrap break-words">
                                    {transcription}
                                </p>
                            ) : (
                                <p className="text-white/20 text-[0.9rem]">
                                    Voice. Capturing your thoughts...
                                </p>
                            )}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/40 to-transparent pointer-events-none rounded-b-xl" />
                    </div>

                    <div className="flex border-t border-[var(--glass-border)] bg-white/5 rounded-b-2xl">
                        <Button
                            variant="ghost"
                            className="flex-1 h-12 rounded-none rounded-bl-2xl text-blue-400 hover:text-blue-300 hover:bg-white/5 font-semibold text-[0.85rem]"
                            onClick={copyToClipboard}
                            disabled={!transcription || appStatus === 'transcribing'}
                        >
                            {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                            {copied ? 'Copied' : 'Copy'}
                        </Button>
                        <Button
                            variant="ghost"
                            className="flex-1 h-12 rounded-none rounded-br-2xl text-white/40 hover:text-white hover:bg-white/5 font-semibold text-[0.85rem] border-l border-[var(--glass-border)]"
                            onClick={saveToHistory}
                            disabled={!transcription || appStatus === 'recording'}
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Clear
                        </Button>
                    </div>
                </div>
            </Card>

            {/* History Section */}
            {history.length > 0 && (
                <Card className="w-full p-5 glass border-none text-white rounded-2xl">
                    <div className="flex items-center gap-2 mb-4">
                        <Clock className="h-4 w-4 text-white/40" />
                        <h3 className="text-[0.8rem] font-semibold text-white/40 uppercase tracking-wider">Recent Transcriptions</h3>
                    </div>
                    <div className="space-y-3 max-h-[200px] overflow-y-auto scrollbar-glass">
                        {history.map((item) => (
                            <div
                                key={item.id}
                                className="p-3 bg-white/5 rounded-xl border border-[var(--glass-border)] hover:bg-white/10 transition-colors cursor-pointer group"
                                onClick={() => {
                                    navigator.clipboard.writeText(item.text)
                                }}
                            >
                                <p className="text-white/80 text-[0.85rem] line-clamp-2">{item.text}</p>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-white/30 text-[0.7rem]">{formatTime(item.timestamp)}</span>
                                    <span className="text-white/30 text-[0.7rem] opacity-0 group-hover:opacity-100 transition-opacity">Click to copy</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    )
}
