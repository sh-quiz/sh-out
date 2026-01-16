'use client';

import { useEffect, useState } from 'react';
import { api } from '@/app/api/client';
import { Course } from '@/app/types/course';
import CourseCard from '@/components/Courses/CourseCard';
import CyberLoader from '@/components/ui/CyberLoader';
import { ReactLenis } from 'lenis/react';

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await api.get('/v1/courses');
                setCourses(data);
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    return (
        <ReactLenis root>
            <div className="min-h-screen bg-[#0a0e1a] text-white">
                {/* Background Elements */}
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.05]" />
                    <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-900/10 to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                AVAILABLE COURSES
                            </span>
                        </h1>
                        <p className="text-slate-400 text-lg max-w-2xl">
                            Select a knowledge path to begin your journey. Master new skills and climb the leaderboards.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex h-64 items-center justify-center">
                            <CyberLoader text="LOADING CURRICULUM..." />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </ReactLenis>
    );
}
