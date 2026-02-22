'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { getContributions, Contribution, syncContributions } from '../../app/api/contributions';

export default function ContributionGraph() {
    const [isSmallScreen, setIsSmallScreen] = useState(false);

    useEffect(() => {
        const checkScreenSize = () => {
            setIsSmallScreen(window.innerWidth < 768);
        };


        checkScreenSize();


        window.addEventListener('resize', checkScreenSize);


        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    const { data: contributions, isLoading, isError, error } = useQuery({
        queryKey: ['contributions'],
        queryFn: getContributions,
    });

    console.log('[ContributionGraph] contributions:', contributions, 'isError:', isError, 'error:', error);

    const queryClient = useQueryClient();
    const { mutate: handleSync, isPending: isSyncing } = useMutation({
        mutationFn: syncContributions,
        onSuccess: (data) => {
            console.log('Sync successful:', data);
            queryClient.invalidateQueries({ queryKey: ['contributions'] });
            queryClient.invalidateQueries({ queryKey: ['userStats'] });
        },
    });


    const generateCalendarGrid = () => {
        const today = new Date();
        const days = [];

        for (let i = 364; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            days.push(dateString);
        }
        return days;
    };

    const days = generateCalendarGrid();

    const getContributionLevel = (count: number) => {
        if (count === 0) return 0;
        if (count <= 1) return 1;
        if (count <= 3) return 2;
        if (count <= 5) return 3;
        return 4;
    };

    const getColor = (count: number) => {
        if (count === 0) return 'bg-white/5';
        if (count < 5) return 'bg-voltage-blue/20';
        if (count < 10) return 'bg-voltage-blue/40';
        if (count < 20) return 'bg-voltage-blue/70';
        return 'bg-voltage-blue';
    };


    const contributionsMap = new Map<string, number>();
    if (contributions) {
        contributions.forEach((c: Contribution) => {
            contributionsMap.set(c.date, c.count);
        });
    }


    const totalContributions = contributions ? contributions.reduce((acc, curr) => acc + curr.count, 0) : 0;
    const currentYear = new Date().getFullYear();

    return (
        <div className="w-full">
            <div className="p-4 sm:p-6 bg-[#0a0a0a] rounded-xl border border-white/5">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-medium text-white mb-2">
                        {totalContributions} contributions in the last year
                    </h3>
                    <button
                        onClick={() => handleSync()}
                        disabled={isSyncing}
                        className="p-1.5 rounded-md hover:bg-white/10 text-white/40 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Sync contributions from history"
                    >
                        <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} />
                    </button>
                </div>

                {isLoading ? (
                    <div className="h-32 flex items-center justify-center text-gray-500">Loading contributions...</div>
                ) : (
                    <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 w-full">
                        <div className="grid grid-rows-7 grid-flow-col gap-[3px] min-w-max">
                            {(isSmallScreen ? days.slice(-90) : days).map((dateStr) => {
                                const count = contributionsMap.get(dateStr) || 0;
                                const level = getContributionLevel(count);
                                return (
                                    <motion.div
                                        key={dateStr}
                                        className={`w-[10px] h-[10px] rounded-sm ${getColor(count)}`}
                                        title={`${count} contributions on ${dateStr}`}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.5 }}
                                        whileHover={{ scale: 1.2 }}
                                    />
                                );
                            })}
                        </div>
                    </div>
                )}
                <div className="flex items-center justify-end mt-4 gap-2 text-xs text-gray-500">
                    <span>Less</span>
                    <div className="flex gap-[2px]">
                        <div className="w-[10px] h-[10px] rounded-sm bg-[#1e1e1e]" />
                        <div className="w-[10px] h-[10px] rounded-sm bg-white/10" />
                        <div className="w-[10px] h-[10px] rounded-sm bg-white/30" />
                        <div className="w-[10px] h-[10px] rounded-sm bg-white/60" />
                        <div className="w-[10px] h-[10px] rounded-sm bg-white" />
                    </div>
                    <span>More</span>
                </div>
            </div>
        </div>
    );
}
