'use client';

import React from 'react';
import { Course } from '@/app/types/course';
import { Play, BookOpen, Trophy } from 'lucide-react';
import Link from 'next/link';

interface CourseCardProps {
    course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
    return (
        <Link href={`/courses/${course.id}`} className="group relative block h-full">
            <div className="relative h-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]">
                {/* Background Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                    {/* Header */}
                    <div className="mb-4 flex items-start justify-between">
                        <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-cyan-400">
                            <BookOpen size={24} />
                        </div>
                        {course.isPublished && (
                            <span className="px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-400 uppercase tracking-wider">
                                Active
                            </span>
                        )}
                    </div>

                    {/* Title & Desc */}
                    <h3 className="mb-2 text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {course.title}
                    </h3>
                    <p className="mb-6 text-sm text-slate-400 line-clamp-2 flex-grow">
                        {course.description || "Master this subject and claim your rewards."}
                    </p>

                    {/* Stats / Foster interaction */}
                    <div className="mt-auto space-y-4">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                            <div className="flex items-center gap-1">
                                <Trophy size={14} className="text-yellow-500" />
                                <span>0% Complete</span>
                            </div>
                            <span>{course.units?.length || 0} Units</span>
                        </div>

                        {/* Progress Bar Placeholder */}
                        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full w-[0%] bg-gradient-to-r from-cyan-500 to-blue-500" />
                        </div>

                        {/* CTA */}
                        <div className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold text-sm group-hover:bg-cyan-500 group-hover:text-white transition-all">
                            <Play size={16} fill="currentColor" />
                            <span>START COURSE</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
