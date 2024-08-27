"use client";
import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface RoomImage {
    id: string;
    url: string;
    name: string;
}

interface ImageCarouselProps {
    rooms: RoomImage[];
    onSlideChange: (index: number) => void;
}

export default function ImageCarousel({ rooms, onSlideChange }: ImageCarouselProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        onSlideChange(emblaApi.selectedScrollSnap());
    }, [emblaApi, onSlideChange]);

    React.useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on('select', onSelect);
    }, [emblaApi, onSelect]);

    return (
        <div className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden group shadow-2xl">
            <div className="overflow-hidden h-full" ref={emblaRef}>
                <div className="flex h-full">
                    {rooms.map((room) => (
                        <div key={room.id} className="flex-[0_0_100%] min-w-0 relative">
                            {/* Fallback solid color since we don't have real external images */}
                            <div className="absolute inset-0 bg-slate-200 animate-pulse" />
                            
                            {/* In real app, use next/image. Using standard img here with placeholder pattern for demo */}
                            <img 
                                src={room.url} 
                                alt={room.name}
                                className="absolute inset-0 w-full h-full object-cover z-10"
                            />
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20" />
                            
                            <div className="absolute bottom-8 left-8 z-30">
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                                    Virtual Tour
                                </span>
                                <h2 className="text-4xl font-extrabold text-white drop-shadow-lg">{room.name}</h2>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Navigation Buttons */}
            <button 
                onClick={scrollPrev}
                className="absolute top-1/2 -translate-y-1/2 left-4 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-40 hover:bg-white/30"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
                onClick={scrollNext}
                className="absolute top-1/2 -translate-y-1/2 right-4 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-40 hover:bg-white/30"
            >
                <ChevronRight className="w-6 h-6" />
            </button>
        </div>
    );
}
