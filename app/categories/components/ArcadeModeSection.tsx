"use client";

import { Sparkles, Copy, Check, Users } from "lucide-react";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ArcadeModeProps {
    gameState: {
        gameId: string | null;
        status: string;
        players: string[];
    };
    createGame: () => void;
    joinGame: (gameId: string, playerId: string) => void;
    myPlayerId: string;
}

export const ArcadeModeSection = ({ gameState, createGame, joinGame, myPlayerId }: ArcadeModeProps) => {
    const [joinInput, setJoinInput] = useState("");
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(() => {
        if (!gameState.gameId) return;
        navigator.clipboard.writeText(gameState.gameId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [gameState.gameId]);

    const opponents = gameState.players.filter(p => p !== myPlayerId);

    return (
        <section className="relative flex-1 group overflow-hidden min-h-[50vh] md:min-h-0 border border-white/5 bg-carbon-grey/40 cyber-border">

            {/* Background */}
            <div className="absolute inset-0 z-0 scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out">
                <div
                    className="w-full h-full bg-cover bg-center opacity-30 mix-blend-overlay"
                    style={{ backgroundImage: 'url("/brain/63bbd1f4-5752-4464-8755-2789be25175c/cyberpunk_multiplayer_bg_1766525834788.png")' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between px-6 md:px-8 py-8 md:py-10">

                {/* Header */}
                <div className="space-y-3">
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blitz-yellow/10 border border-blitz-yellow/20 rounded text-blitz-yellow text-[10px] font-bold tracking-[0.18em] uppercase"
                    >
                        <Sparkles className="w-3 h-3" />
                        Custom Match
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.08 }}
                        className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase leading-none italic font-orbitron"
                    >
                        Multi{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blitz-yellow to-blitz-yellow/20">
                            Player
                        </span>
                    </motion.h2>
                </div>

                {/* Game Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.16 }}
                    className="w-full max-w-xs"
                >
                    <div className="bg-black/60 border border-white/10 p-4 space-y-3 cyber-border">
                        <AnimatePresence mode="wait">

                            {/* ── Lobby view ── */}
                            {gameState.gameId ? (
                                <motion.div
                                    key="lobby"
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    className="space-y-3"
                                >
                                    {/* Game ID row */}
                                    <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-white/40">
                                        Lobby Created
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 font-mono font-bold text-sm bg-white/5 px-3 py-2 border border-white/10 select-all text-center tracking-widest text-white truncate">
                                            {gameState.gameId}
                                        </div>
                                        <button
                                            onClick={handleCopy}
                                            aria-label="Copy game ID"
                                            className="p-2 bg-white/10 hover:bg-white/20 border border-white/10 transition-colors text-white shrink-0"
                                        >
                                            {copied
                                                ? <Check className="w-4 h-4 text-blitz-yellow" />
                                                : <Copy className="w-4 h-4" />
                                            }
                                        </button>
                                    </div>
                                    <p className="text-[10px] font-mono uppercase text-white/30">
                                        Share ID with Player 2
                                    </p>

                                    {/* Players */}
                                    <div className="flex items-center gap-2 flex-wrap pt-1">
                                        <Users className="w-3 h-3 text-white/30 shrink-0" />
                                        <span className="text-[10px] bg-white/10 px-2.5 py-0.5 font-mono text-white/70 uppercase">
                                            You
                                        </span>
                                        {opponents.map(p => (
                                            <span
                                                key={p}
                                                className="text-[10px] bg-blitz-yellow/20 px-2.5 py-0.5 font-mono text-blitz-yellow uppercase animate-pulse"
                                            >
                                                Opponent
                                            </span>
                                        ))}
                                    </div>

                                    {/* Start */}
                                    <button
                                        onClick={() => joinGame(gameState.gameId!, myPlayerId)}
                                        className="w-full py-3 bg-blitz-yellow text-black font-black uppercase tracking-[0.18em] text-xs hover:bg-blitz-yellow/90 transition-colors shadow-[0_0_12px_rgba(255,215,0,0.18)]"
                                    >
                                        Start Match
                                    </button>
                                </motion.div>

                            ) : (

                                /* ── Create / Join view ── */
                                <motion.div
                                    key="create-join"
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    className="space-y-3"
                                >
                                    <button
                                        onClick={createGame}
                                        className="w-full py-3 bg-blitz-yellow text-black font-black uppercase tracking-[0.18em] text-xs hover:bg-blitz-yellow/90 transition-colors shadow-[0_0_12px_rgba(255,215,0,0.18)]"
                                    >
                                        Create Game
                                    </button>

                                    <div className="flex items-center gap-3 opacity-25">
                                        <div className="h-px bg-white flex-1" />
                                        <span className="text-[10px] font-mono">OR</span>
                                        <div className="h-px bg-white flex-1" />
                                    </div>

                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={joinInput}
                                            onChange={e => setJoinInput(e.target.value)}
                                            placeholder="Enter ID"
                                            aria-label="Game ID to join"
                                            className="flex-1 min-w-0 bg-white/5 border border-white/10 outline-none px-3 py-2.5 font-mono text-xs placeholder:text-white/20 text-white font-bold uppercase text-center focus:border-white/35 transition-colors"
                                        />
                                        <button
                                            onClick={() => joinGame(joinInput, myPlayerId)}
                                            disabled={!joinInput.trim()}
                                            className="shrink-0 bg-white/10 text-white px-4 py-2.5 font-bold uppercase text-xs disabled:opacity-40 hover:bg-white/20 transition-colors border border-white/10"
                                        >
                                            Join
                                        </button>
                                    </div>
                                </motion.div>

                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};
