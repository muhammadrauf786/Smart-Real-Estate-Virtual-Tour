"use client";
import React from 'react';
import { MapPin, Bed, Bath, Square } from 'lucide-react';

export default function PropertyDetails() {
    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Active Listing
            </div>
            
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">1248 Vista Ridge Way</h1>
            <p className="text-slate-500 flex items-center gap-2 font-medium mb-8">
                <MapPin className="w-4 h-4" /> Beverly Hills, CA 90210
            </p>
            
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-100 mb-8">
                <div className="text-center">
                    <div className="flex items-center justify-center gap-2 text-slate-400 mb-1">
                        <Bed className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">4</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Beds</p>
                </div>
                <div className="text-center border-l border-slate-100">
                    <div className="flex items-center justify-center gap-2 text-slate-400 mb-1">
                        <Bath className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">3.5</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Baths</p>
                </div>
                <div className="text-center border-l border-slate-100">
                    <div className="flex items-center justify-center gap-2 text-slate-400 mb-1">
                        <Square className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">3,200</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Sq Ft</p>
                </div>
            </div>

            <div>
                <h3 className="font-bold text-slate-900 mb-3">About this home</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                    A rare architectural masterpiece offering panoramic views of the city. Recently updated with smart home technology, premium appliances, and custom finishes throughout. The perfect blend of luxury and modern convenience.
                </p>
            </div>
            
            <button className="w-full mt-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-indigo-500/25">
                Contact Agent
            </button>
        </div>
    );
}
