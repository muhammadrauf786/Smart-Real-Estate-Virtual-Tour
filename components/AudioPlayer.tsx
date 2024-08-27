"use client";
import React, { useEffect } from 'react';
import { Volume2, Loader2 } from 'lucide-react';

interface AudioPlayerProps {
    script: string | null;
    isLoading: boolean;
}

export default function AudioPlayer({ script, isLoading }: AudioPlayerProps) {
    
    // Simulate browser Web Speech API for TTS since we don't have ElevenLabs keys
    useEffect(() => {
        if (script && !isLoading && 'speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(script);
            utterance.rate = 0.9;
            utterance.pitch = 1;
            
            // Try to find a good English voice
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes('Google US English') || v.lang === 'en-US');
            if (preferredVoice) utterance.voice = preferredVoice;
            
            window.speechSynthesis.speak(utterance);
        }
        
        return () => {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        }
    }, [script, isLoading]);

    return (
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
            {/* Visualizer animation background */}
            {!isLoading && script && (
                <div className="absolute inset-0 opacity-10 flex items-center justify-center gap-1">
                    {[...Array(20)].map((_, i) => (
                        <div 
                            key={i} 
                            className="w-2 bg-indigo-500 rounded-full animate-pulse" 
                            style={{ 
                                height: \`\${Math.random() * 80 + 20}%\`,
                                animationDuration: \`\${Math.random() * 1 + 0.5}s\`
                            }}
                        />
                    ))}
                </div>
            )}
            
            <div className="relative z-10 flex items-start gap-4">
                <div className={\`w-12 h-12 rounded-full flex items-center justify-center shrink-0 \${isLoading ? 'bg-slate-800' : 'bg-indigo-600 shadow-lg shadow-indigo-500/30'}\`}>
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin text-slate-400" /> : <Volume2 className="w-5 h-5 text-white" />}
                </div>
                
                <div className="flex-1">
                    <h3 className="font-bold text-slate-300 text-sm mb-1 uppercase tracking-widest">
                        {isLoading ? 'Generating AI Audio...' : 'AI Voiceover'}
                    </h3>
                    <p className="text-lg font-medium leading-relaxed">
                        {isLoading ? (
                            <span className="text-slate-500">Analyzing room features...</span>
                        ) : (
                            script || "Navigate to a room to hear the description."
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}
