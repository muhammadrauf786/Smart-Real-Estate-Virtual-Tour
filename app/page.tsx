"use client";
import { useState, useEffect, useRef } from 'react';
import ImageCarousel, { RoomImage } from '@/components/ImageCarousel';
import AudioPlayer from '@/components/AudioPlayer';
import PropertyDetails from '@/components/PropertyDetails';

const ROOMS: RoomImage[] = [
    { id: '1', name: 'Living Room', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80' },
    { id: '2', name: 'Kitchen', url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=80' },
    { id: '3', name: 'Master Bedroom', url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80' },
];

export default function Home() {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [audioCache, setAudioCache] = useState<Record<string, string>>({});
    const [isLoadingAudio, setIsLoadingAudio] = useState(false);
    
    // Ensure speech synth is initialized properly on user interaction
    const [hasInteracted, setHasInteracted] = useState(false);

    useEffect(() => {
        const fetchAudioForRoom = async (index: number) => {
            const roomName = ROOMS[index].name;
            
            // If already cached, don't fetch
            if (audioCache[roomName]) return;

            setIsLoadingAudio(true);
            try {
                const res = await fetch('/api/generate-tour-audio', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ roomName })
                });
                
                const data = await res.json();
                if (data.script) {
                    setAudioCache(prev => ({ ...prev, [roomName]: data.script }));
                }
            } catch (err) {
                console.error("Failed to generate audio", err);
            }
            setIsLoadingAudio(false);
        };

        // If user has interacted, fetch audio for current slide
        if (hasInteracted) {
             fetchAudioForRoom(currentSlideIndex);
        }
    }, [currentSlideIndex, hasInteracted]);

    const handleSlideChange = (index: number) => {
        setCurrentSlideIndex(index);
        setHasInteracted(true);
    };

    const currentRoom = ROOMS[currentSlideIndex].name;
    const currentScript = audioCache[currentRoom] || null;

    return (
        <main 
            className="min-h-screen bg-[#f4f4f5] py-8 px-4 md:px-8 font-sans"
            onClick={() => {
                if (!hasInteracted) {
                    setHasInteracted(true);
                    // Dummy speech to unlock audio context on mobile
                    if ('speechSynthesis' in window) {
                        const u = new SpeechSynthesisUtterance("");
                        u.volume = 0;
                        window.speechSynthesis.speak(u);
                    }
                }
            }}
        >
            <div className="max-w-7xl mx-auto">
                
                {!hasInteracted && (
                    <div className="bg-indigo-600 text-white text-center py-2 px-4 rounded-xl mb-6 shadow-md cursor-pointer animate-pulse">
                        Click anywhere on the page to enable AI Voiceover Audio.
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left: Gallery & Audio */}
                    <div className="lg:col-span-8 flex flex-col gap-6">
                        <ImageCarousel rooms={ROOMS} onSlideChange={handleSlideChange} />
                        <AudioPlayer script={currentScript} isLoading={isLoadingAudio && !currentScript} />
                    </div>

                    {/* Right: Property Details */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-8">
                            <PropertyDetails />
                        </div>
                    </div>

                </div>

            </div>
        </main>
    );
}
