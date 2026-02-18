import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Trophy, Timer, MousePointerClick, RotateCcw, Sparkles } from 'lucide-react';

export default function WinModal({ isOpen, moves, time, onPlayAgain }) {
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getStarRating = () => {
        if (moves <= 12) return 3;
        if (moves <= 18) return 2;
        return 1;
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", damping: 10 }}
                            className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/30"
                        >
                            <Trophy className="w-10 h-10 text-white" />
                        </motion.div>

                        <h2 className="text-2xl font-bold text-gray-800 mb-2">You Won! 🎉</h2>
                        
                        <div className="flex justify-center gap-1 mb-4">
                            {[1, 2, 3].map((star) => (
                                <motion.div
                                    key={star}
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ delay: 0.3 + star * 0.1 }}
                                >
                                    <Sparkles 
                                        className={`w-8 h-8 ${star <= getStarRating() ? 'text-amber-400' : 'text-gray-200'}`}
                                        fill={star <= getStarRating() ? '#fbbf24' : '#e5e7eb'}
                                    />
                                </motion.div>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-2xl p-4 mb-6 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600">
                                    <MousePointerClick className="w-4 h-4" />
                                    Total Moves
                                </span>
                                <span className="font-bold text-gray-800">{moves}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600">
                                    <Timer className="w-4 h-4" />
                                    Time
                                </span>
                                <span className="font-bold text-gray-800">{formatTime(time)}</span>
                            </div>
                        </div>

                        <Button
                            onClick={onPlayAgain}
                            className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white rounded-2xl h-12 text-lg font-semibold shadow-lg shadow-purple-500/30"
                        >
                            <RotateCcw className="w-5 h-5 mr-2" />
                            Play Again
                        </Button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}