import React from 'react';
import { Timer, MousePointerClick, Trophy } from 'lucide-react';

export default function GameStats({ moves, time, matches, totalPairs }) {
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex justify-center gap-4 md:gap-8 mb-6">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-sm">
                <div className="p-2 bg-orange-100 rounded-xl">
                    <MousePointerClick className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                    <p className="text-xs text-gray-500 font-medium">Moves</p>
                    <p className="text-lg font-bold text-gray-800">{moves}</p>
                </div>
            </div>
            
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-sm">
                <div className="p-2 bg-cyan-100 rounded-xl">
                    <Timer className="w-5 h-5 text-cyan-500" />
                </div>
                <div>
                    <p className="text-xs text-gray-500 font-medium">Time</p>
                    <p className="text-lg font-bold text-gray-800">{formatTime(time)}</p>
                </div>
            </div>
            
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-sm">
                <div className="p-2 bg-emerald-100 rounded-xl">
                    <Trophy className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                    <p className="text-xs text-gray-500 font-medium">Pairs</p>
                    <p className="text-lg font-bold text-gray-800">{matches}/{totalPairs}</p>
                </div>
            </div>
        </div>
    );
}