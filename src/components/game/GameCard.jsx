import React from 'react';
import { motion } from 'framer-motion';
import { cn } from "@/lib/utils";

export default function GameCard({ card, isFlipped, isMatched, onClick, disabled }) {
    const isWord = card.type === 'word';
    
    return (
        <motion.div
            className="aspect-[3/4] cursor-pointer perspective-1000"
            onClick={() => !disabled && !isFlipped && !isMatched && onClick()}
            whileHover={{ scale: disabled || isFlipped || isMatched ? 1 : 1.03 }}
            whileTap={{ scale: disabled || isFlipped || isMatched ? 1 : 0.97 }}
        >
            <motion.div
                className="relative w-full h-full"
                initial={false}
                animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Back of card */}
                <div 
                    className={cn(
                        "absolute inset-0 rounded-xl flex items-center justify-center",
                        "bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500",
                        "shadow-lg shadow-purple-500/30",
                        "backface-hidden"
                    )}
                    style={{ backfaceVisibility: "hidden" }}
                >
                    <div className="text-3xl opacity-30">✨</div>
                </div>
                
                {/* Front of card */}
                <div 
                    className={cn(
                        "absolute inset-0 rounded-xl flex flex-col items-center justify-center p-2 gap-1",
                        "shadow-xl",
                        isWord ? "bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200" : "bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200",
                        isMatched && "ring-4 ring-emerald-400 bg-emerald-50",
                        "backface-hidden"
                    )}
                    style={{ 
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)"
                    }}
                >
                    {isWord && card.emoji && (
                        <span className="text-2xl md:text-3xl">{card.emoji}</span>
                    )}
                    <span className={cn(
                        "text-center leading-tight",
                        isWord ? "text-xs md:text-sm font-bold text-amber-800" : "text-xs md:text-sm text-cyan-800"
                    )}>
                        {card.content}
                    </span>
                </div>
            </motion.div>
        </motion.div>
    );
}