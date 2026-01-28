'use client';

import { useEffect, useState, use } from 'react';
import JourneyPath from '@/components/Journey/JourneyPath';
import { ReactLenis } from 'lenis/react';
import { useRouter } from 'next/navigation';
import { api } from '@/app/api/client';
import CyberLoader from '@/components/ui/CyberLoader';
import { Course } from '@/app/types/course';

interface CoursePageProps {
    params: Promise<{
        courseId: string;
    }>
}

export default function CourseJourneyPage({ params }: CoursePageProps) {
    const { courseId } = use(params);
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);

    const router = useRouter();
    const courseIdNum = parseInt(courseId);

    useEffect(() => {
        const fetchCourse = async () => {
            if (isNaN(courseIdNum)) {
                router.push('/courses');
                return;
            }

            try {
                const { data } = await api.get(`/v1/courses/${courseIdNum}`);
                setCourse(data);
            } catch (error) {
                console.error('Error fetching course:', error);
                router.push('/courses');
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [courseIdNum, router]);

    const handleStartLesson = (lessonId: number) => {
        // Navigate to the lesson info page instead of opening a modal
        router.push(`/courses/${courseId}/lessons/${lessonId}/info`);
    };

    return (
        <ReactLenis root>
            <div className="relative min-h-screen text-white overflow-x-hidden">
                <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
                    {loading ? (
                        <div className="flex h-[calc(100vh-250px)] items-center justify-center">
                            <CyberLoader text="ACCESSING ARCHIVES..." />
                        </div>
                    ) : (
                        <JourneyPath
                            course={course}
                            onStartLesson={handleStartLesson}
                        />
                    )}
                </div>
            </div>
        </ReactLenis>
    );
}
