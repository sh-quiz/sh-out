'use client';

import { useEffect, useState, use } from 'react';
import JourneyPath from '@/components/Journey/JourneyPath';
import { ReactLenis } from 'lenis/react';
import { useRouter } from 'next/navigation';
import { api } from '@/app/api/client';
import CyberLoader from '@/components/ui/CyberLoader';
import { Course } from '@/app/types/course';
import LessonStartModal from '@/components/Journey/LessonStartModal';

interface CoursePageProps {
    params: Promise<{
        id: string;
    }>
}

export default function CourseJourneyPage({ params }: CoursePageProps) {
    const { id } = use(params);
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);

    // Modal State
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedLesson, setSelectedLesson] = useState<any>(null);
    const [modalLoading, setModalLoading] = useState(false);

    const router = useRouter();
    const courseId = parseInt(id);

    useEffect(() => {
        const fetchCourse = async () => {
            if (isNaN(courseId)) {
                router.push('/courses');
                return;
            }

            try {
                const { data } = await api.get(`/v1/courses/${courseId}`);
                setCourse(data);
            } catch (error) {
                console.error('Error fetching course:', error);
                router.push('/courses');
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [courseId, router]);


    const handleStartLesson = async (lessonId: number) => {
        setModalOpen(true);
        setModalLoading(true);
        setSelectedLesson(null);

        try {
            const { data } = await api.get(`/v1/courses/lessons/${lessonId}/info`);
            setSelectedLesson(data);
        } catch (error) {
            console.error('Failed to fetch lesson info', error);
            // Fallback (or show error toast)
            setModalOpen(false);
        } finally {
            setModalLoading(false);
        }
    };

    const confirmStart = () => {
        if (selectedLesson) {
            router.push(`/courses/lessons/${selectedLesson.id}`);
        }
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

                    <LessonStartModal
                        isOpen={modalOpen}
                        onClose={() => setModalOpen(false)}
                        onStart={confirmStart}
                        lesson={selectedLesson}
                        loading={modalLoading}
                    />
                </div>
            </div>
        </ReactLenis>
    );
}
