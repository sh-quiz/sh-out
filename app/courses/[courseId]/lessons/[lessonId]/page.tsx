'use client';

import { use } from 'react';
import LessonPlayer from '@/components/LessonPlayer/LessonPlayer';
import { useRouter } from 'next/navigation';

interface LessonPageProps {
    params: Promise<{
        courseId: string;
        lessonId: string;
    }>
}

export default function LessonPage({ params }: LessonPageProps) {
    const { courseId, lessonId } = use(params);
    const router = useRouter();

    const lessonIdNum = parseInt(lessonId);

    if (isNaN(lessonIdNum)) {
        router.push(`/courses/${courseId}`);
        return null;
    }

    return <LessonPlayer lessonId={lessonIdNum} />;
}
