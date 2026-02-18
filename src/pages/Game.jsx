import React, { useState, useEffect, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { RotateCcw, Shuffle } from 'lucide-react';
import { motion } from 'framer-motion';
import GameCard from '../components/game/GameCard';
import GameStats from '../components/game/GameStats';
import WinModal from '../components/game/WinModal';

const WORD_PAIRS = [
    { word: 'Microglia', definition: 'Immune cells of the brain', emoji: '🧠' },
    { word: 'Cytokine', definition: 'Signaling proteins in immunity', emoji: '📡' },
    { word: 'Astrocyte', definition: 'Star-shaped brain support cells', emoji: '⭐' },
    { word: 'Neuroinflammation', definition: 'Inflammation in nervous system', emoji: '🔥' },
    { word: 'Blood-Brain Barrier', definition: 'Protective brain boundary', emoji: '🛡️' },
    { word: 'T-Cell', definition: 'Lymphocyte attacking pathogens', emoji: '🦠' },
];

const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

const createCards = () => {
    const cards = WORD_PAIRS.flatMap((pair, index) => [
        { id: index * 2, content: pair.word, type: 'word', pairId: index, emoji: pair.emoji },
        { id: index * 2 + 1, content: pair.definition, type: 'definition', pairId: index }
    ]);
    return shuffleArray(cards);
};

export default function Game() {
    const [cards, setCards] = useState(createCards);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedPairs, setMatchedPairs] = useState([]);
    const [moves, setMoves] = useState(0);
    const [time, setTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showWinModal, setShowWinModal] = useState(false);
    const [isChecking, setIsChecking] = useState(false);

    // Timer
    useEffect(() => {
        let interval;
        if (isPlaying && !showWinModal) {
            interval = setInterval(() => {
                setTime(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, showWinModal]);

    // Check for win
    useEffect(() => {
        if (matchedPairs.length === WORD_PAIRS.length && isPlaying) {
            setTimeout(() => {
                setShowWinModal(true);
            }, 500);
        }
    }, [matchedPairs, isPlaying]);

    const handleCardClick = useCallback((card) => {
        if (!isPlaying) setIsPlaying(true);
        if (isChecking) return;
        if (flippedCards.length === 2) return;
        if (flippedCards.some(c => c.id === card.id)) return;

        const newFlipped = [...flippedCards, card];
        setFlippedCards(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(prev => prev + 1);
            setIsChecking(true);

            if (newFlipped[0].pairId === newFlipped[1].pairId) {
                setMatchedPairs(prev => [...prev, newFlipped[0].pairId]);
                setFlippedCards([]);
                setIsChecking(false);
            } else {
                setTimeout(() => {
                    setFlippedCards([]);
                    setIsChecking(false);
                }, 1000);
            }
        }
    }, [flippedCards, isPlaying, isChecking]);

    const resetGame = () => {
        setCards(createCards());
        setFlippedCards([]);
        setMatchedPairs([]);
        setMoves(0);
        setTime(0);
        setIsPlaying(false);
        setShowWinModal(false);
        setIsChecking(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-orange-100 p-4 md:p-8">
            <div className="max-w-lg mx-auto">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-6"
                >
                    <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 bg-clip-text text-transparent mb-2">
                        Word Match
                    </h1>
                    <p className="text-gray-500 font-medium">Match words with their definitions!</p>
                </motion.div>

                {/* Stats */}
                <GameStats 
                    moves={moves} 
                    time={time} 
                    matches={matchedPairs.length} 
                    totalPairs={WORD_PAIRS.length} 
                />

                {/* Game Board */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-3 mb-6"
                >
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <GameCard
                                card={card}
                                isFlipped={flippedCards.some(c => c.id === card.id)}
                                isMatched={matchedPairs.includes(card.pairId)}
                                onClick={() => handleCardClick(card)}
                                disabled={isChecking}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Actions */}
                <div className="flex justify-center gap-3">
                    <Button
                        onClick={resetGame}
                        variant="outline"
                        className="rounded-2xl h-12 px-6 bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:bg-white hover:border-gray-300"
                    >
                        <RotateCcw className="w-5 h-5 mr-2" />
                        Restart
                    </Button>
                    <Button
                        onClick={resetGame}
                        className="rounded-2xl h-12 px-6 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 shadow-lg shadow-purple-500/30"
                    >
                        <Shuffle className="w-5 h-5 mr-2" />
                        New Game
                    </Button>
                </div>
            </div>

            {/* Win Modal */}
            <WinModal
                isOpen={showWinModal}
                moves={moves}
                time={time}
                onPlayAgain={resetGame}
            />
        </div>
    );
}