'use client';

import React from 'react';
import { X, Play, Clock, Award, HelpCircle } from 'lucide-react';

interface LessonInfo {
    title: string;
    description: string;
    difficulty: string;
    questionCount: number;
    duration?: number; // Optional, if we add it later
    xpReward?: number; // Optional
}

interface LessonStartModalProps {
    isOpen: boolean;
    onClose: () => void;
    onStart: () => void;
    lesson: LessonInfo | null;
    loading?: boolean;
}

export default function LessonStartModal({ isOpen, onClose, onStart, lesson, loading }: LessonStartModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0f172a] shadow-[0_0_50px_rgba(0,255,204,0.1)] transition-all transform animate-in fade-in zoom-in-95 duration-200">

                {/* Header Decoration */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 text-cyan-500/60 hover:text-cyan-400 hover:bg-cyan-950/30 rounded-full transition-colors"
                >
                    <X size={20} />
                </button>

                <div className="p-8">
                    {loading || !lesson ? (
                        <div className="flex flex-col items-center justify-center py-12 space-y-4">
                            <div className="relative w-12 h-12">
                                <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 border-t-cyan-500 animate-spin" />
                            </div>
                            <span className="text-cyan-500/60 text-sm tracking-widest animate-pulse">DECRYPTING DATA...</span>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Header */}
                            <div className="space-y-2 text-center">
                                <span className="inline-block px-3 py-1 bg-cyan-950/50 border border-cyan-500/20 rounded-full text-[10px] font-bold tracking-widest text-cyan-400 uppercase">
                                    {lesson.difficulty} MISSION
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                                    {lesson.title}
                                </h2>
                            </div>

                            {/* Description */}
                            <div className="relative p-6 bg-slate-900/50 rounded-xl border border-slate-800">
                                <p className="text-slate-300 leading-relaxed text-sm md:text-base text-center">
                                    {lesson.description || "No mission briefing available. Proceed with caution."}
                                </p>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex flex-col items-center justify-center gap-2">
                                    <HelpCircle className="text-cyan-400 w-6 h-6" />
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-white">{lesson.questionCount}</div>
                                        <div className="text-[10px] uppercase tracking-wider text-slate-500">Challenges</div>
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex flex-col items-center justify-center gap-2">
                                    <Award className="text-yellow-400 w-6 h-6" />
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-white">100</div>
                                        <div className="text-[10px] uppercase tracking-wider text-slate-500">XP Reward</div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Button */}
                            <button
                                onClick={onStart}
                                className="group relative w-full flex items-center justify-center gap-3 py-4 px-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-900/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <span className="absolute inset-0 rounded-xl bg-white/20 translate-y-1 blur opacity-0 group-hover:opacity-100 transition-opacity" />
                                <Play className="w-5 h-5 fill-current" />
                                <span className="tracking-wide">START MISSION</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
