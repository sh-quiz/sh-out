'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '@/app/api/client';
import CyberLoader from '@/components/ui/CyberLoader';

// --- Types ---
interface LessonInfo {
    id: number;
    title: string;
    description: string;
    difficulty: string;
    questionCount: number;
    duration?: number;
    xpReward?: number;
    memoryAid?: string;
    additionalInfo?: string;
}

interface LessonInfoPageProps {
    params: Promise<{
        courseId: string;
        lessonId: string;
    }>
}

// --- Fallback Data (User Requested) ---
const FALLBACK_LESSON: LessonInfo = {
    id: 0,
    title: "Understanding Academic Discourse and Effective Reading Strategies",
    difficulty: "Intermediate",
    questionCount: 5,
    description: "This document explores academic writing, highlighting its features like argumentation, evidence-based claims, and formal language. It introduces the concept of discourse communities, characterized by shared communication mechanisms, participatory feedback, specific genres, and specialized vocabulary. The text emphasizes the importance of understanding and participating in these communities for academic success, outlining four reading techniques: scanning, skimming, close reading, and extensive reading. The SQ3R method (Survey, Question, Read, Recite, Review) is presented as a valuable reading strategy for deeper comprehension.",
    memoryAid: `Discourse Communities: Understanding the characteristics of academic discourse communities (shared goals, communication, participation, genres, lexis, expertise) is crucial for effective academic writing and reading.

Learning Trick (Acronym): Remember the characteristics with the acronym G.C.P.G.L.E. (Goals, Communication, Participation, Genres, Lexis, Expertise).
Learning Trick (Association): Imagine a lively academic department meeting—the shared goals, discussions, feedback sessions, different types of papers, specialized jargon, and the collective expertise all represent aspects of a discourse community.
Learning Trick (Chunking): Group the characteristics into two sets: (1) Shared Goals and Communication; (2) Participation, Genres, Lexis, Expertise.

Four Reading Techniques: Mastering scanning, skimming, close reading, and extensive reading allows for efficient and comprehensive engagement with academic texts.

Learning Trick (Acronym): Use the acronym S.S.C.E. (Scanning, Skimming, Close reading, Extensive reading).
Learning Trick (Association): Visualize a spectrum: Scanning is a quick glance, skimming is a faster read for the gist, close reading is a detailed examination, and extensive reading is a broad exploration of various topics.
Learning Trick (Method of Loci): Imagine a journey through your library. Associate scanning with the library entrance, skimming with the browsing section, close reading with a quiet study carrel, and extensive reading with the vast collection of books.

SQ3R Reading Method: Applying the SQ3R method (Survey, Question, Read, Recite, Review) significantly enhances comprehension and retention of information from academic texts.

Learning Trick (Acronym): The acronym itself, SQ3R, is a memorable mnemonic.
Learning Trick (Association): Connect each step to a detective solving a case: Survey (initial overview), Question (formulating hypotheses), Read (gathering evidence), Recite (presenting findings), Review (evaluating the case).
Learning Trick (Chunking): Break down the SQ3R into two phases: (1) Pre-reading (Survey, Question); (2) Post-reading (Read, Recite, Review).`
};

export default function LessonInfoPage({ params }: LessonInfoPageProps) {
    const { courseId, lessonId } = use(params);
    const [lesson, setLesson] = useState<LessonInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const lessonIdNum = parseInt(lessonId);

    useEffect(() => {
        const fetchLessonInfo = async () => {
            if (isNaN(lessonIdNum)) {
                // If invalid ID, just standard redirect
                router.push(`/courses/${courseId}`);
                return;
            }

            try {
                const { data } = await api.get(`/v1/courses/lessons/${lessonIdNum}/info`);
                setLesson(data);
            } catch (error) {
                console.error('Error fetching lesson info:', error);
                // Use Fallback data on error for demonstration/robustness as requested
                setLesson(FALLBACK_LESSON);
            } finally {
                setLoading(false);
            }
        };

        fetchLessonInfo();
    }, [lessonIdNum, courseId, router]);

    const handleStartQuiz = () => {
        // Navigate to the lesson/quiz page (parent of /info)
        router.push(`/courses/${courseId}/lessons/${lessonId}`);
    };

    const handleGoBack = () => {
        router.push(`/courses/${courseId}`);
    };

    // Helper to render formatted memory aid text
    const renderMemoryAid = (text: string) => {
        return text.split('\n').map((line, index) => {
            const trimmedLine = line.trim();
            if (trimmedLine === '') return <br key={index} />;

            // Check for Learning Tricks
            if (trimmedLine.startsWith('Learning Trick')) {
                const [type, content] = trimmedLine.split(/:(.+)/);
                return (
                    <div key={index} className="ml-0 md:ml-4 my-2 text-sm text-slate-400 bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
                        <span className="text-amber-500 font-bold block mb-1">{type.trim()}</span>
                        <span className="leading-relaxed">{content?.trim()}</span>
                    </div>
                )
            }

            // Check for Section Headers (e.g. "Discourse Communities: ...")
            // We assume if it starts with a phrase followed by a colon, and the phrase is somewhat short, it's a header/definition.
            const colonIndex = trimmedLine.indexOf(':');
            if (colonIndex !== -1 && colonIndex < 50) {
                const title = trimmedLine.substring(0, colonIndex);
                const content = trimmedLine.substring(colonIndex + 1);
                return (
                    <div key={index} className="mt-6 mb-3">
                        <span className="text-lg font-bold text-slate-200 block mb-1">{title}</span>
                        <span className="text-slate-400 leading-relaxed">{content}</span>
                    </div>
                );
            }

            // Regular text
            return <p key={index} className="text-slate-400 mb-2 leading-relaxed">{trimmedLine}</p>;
        });
    };

    if (loading) {
        return (
            <div className="fixed inset-0 z-50 bg-[#0f1115] flex items-center justify-center">
                <CyberLoader text="Deciphering Archives..." />
            </div>
        );
    }

    // Merge API data with Fallback data for fields that might be missing
    const currentLesson = {
        id: lesson?.id || FALLBACK_LESSON.id,
        title: lesson?.title || FALLBACK_LESSON.title,
        // If description is missing/empty, use fallback
        description: lesson?.description || FALLBACK_LESSON.description,
        difficulty: lesson?.difficulty || FALLBACK_LESSON.difficulty,
        questionCount: lesson?.questionCount || FALLBACK_LESSON.questionCount,
        // If memory aid is missing/empty, use fallback
        memoryAid: lesson?.memoryAid || FALLBACK_LESSON.memoryAid,
        additionalInfo: lesson?.additionalInfo || FALLBACK_LESSON.additionalInfo,
    };

    return (
        <div className="min-h-screen bg-[#0f1115] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">

            {/* Ambient Background Effects */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl w-full space-y-8 z-10"
            >
                {/* Title Section */}
                <div className="text-center space-y-6">
                    <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400 leading-tight">
                        {currentLesson.title}
                    </h1>
                </div>

                {/* Description */}
                <div className="text-slate-400 text-lg leading-relaxed text-justify md:text-center">
                    {currentLesson.description}
                </div>

                {/* Memory Aid Section */}
                {currentLesson.memoryAid && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-center text-slate-200">
                            Memory aid
                        </h2>
                        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl">
                            <div className="text-slate-300 leading-relaxed">
                                {renderMemoryAid(currentLesson.memoryAid)}
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer Buttons */}
                <div className="flex flex-col xs:flex-row items-center justify-center gap-4 pt-8 pb-12">
                    <button
                        onClick={handleGoBack}
                        className="w-full xs:w-auto min-w-[140px] px-6 py-3 rounded-lg bg-[#1a1f2e] border border-slate-700/50 text-slate-300 font-medium hover:bg-slate-800 hover:text-white transition-all duration-200"
                    >
                        Exit
                    </button>

                    <button
                        onClick={handleStartQuiz}
                        className="w-full xs:w-auto min-w-[140px] px-6 py-3 rounded-lg bg-[#FFB020] text-black font-bold hover:bg-[#ffbb40] shadow-[0_4px_20px_rgba(255,176,32,0.2)] hover:shadow-[0_4px_25px_rgba(255,176,32,0.3)] transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        Begin quiz
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
