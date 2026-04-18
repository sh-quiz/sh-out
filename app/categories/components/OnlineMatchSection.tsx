"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export const OnlineMatchSection = () => {
    return (
        <section className="relative flex-1 group overflow-hidden border border-white/5 bg-carbon-grey/40 min-h-[50vh] md:min-h-0 cyber-border">

            {/* Background */}
            <div className="absolute inset-0 z-0 scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out">
                <div
                    className="w-full h-full bg-cover bg-center opacity-30 mix-blend-overlay"
                    style={{ backgroundImage: 'url("/brain/63bbd1f4-5752-4464-8755-2789be25175c/cyberpunk_single_player_bg_1766525805914.png")' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/60 to-transparent" />
            </div>

            {/* Scan line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent animate-scan pointer-events-none z-0" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between px-6 md:px-8 py-8 md:py-10">

                {/* Header */}
                <div className="space-y-3">
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="inline-flex items-center gap-2 px-2.5 py-1 bg-danger-red/10 border border-danger-red/20 rounded text-danger-red text-[10px] font-bold tracking-[0.18em] uppercase"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-danger-red animate-pulse" />
                        Live Combat
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.08 }}
                        className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase leading-none italic font-orbitron"
                    >
                        Single{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-voltage-blue to-voltage-blue/20">
                            Player
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.14 }}
                        className="text-white/35 text-[11px] font-mono tracking-widest uppercase"
                    >
                        12,847 Warriors
                        <span className="text-white/50 mx-2">•</span>
                        7 Battles Active
                    </motion.p>
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                >
                    <Link href="/courses">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className="group/btn relative inline-flex items-center gap-3 px-6 py-3.5 bg-voltage-blue text-black font-black text-xs tracking-[0.18em] uppercase overflow-hidden border border-voltage-blue/30 shadow-[0_0_16px_rgba(0,242,255,0.18)] transition-shadow hover:shadow-[0_0_24px_rgba(0,242,255,0.32)]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:animate-shine" />
                            <span className="relative z-10">Enter Battle</span>
                            <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                        </motion.div>
                    </Link>
                </motion.div>

            </div>
        </section>
    );
};
