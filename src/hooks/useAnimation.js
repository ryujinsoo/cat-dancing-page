// Created: 2026-06-17 11:46:50
import { useState, useCallback } from 'react';

const DANCE_MOVES = [
  { name: '스웨이', animation: 'sway', duration: '0.8s', emoji: '🎵' },
  { name: '점프댄스', animation: 'jumpDance', duration: '1s', emoji: '🎶' },
  { name: '스핀', animation: 'spinDance', duration: '1.2s', emoji: '🌀' },
  { name: '바운스', animation: 'bounceDance', duration: '0.9s', emoji: '🎸' },
  { name: '위글', animation: 'wiggle', duration: '0.7s', emoji: '🎤' },
];

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentDanceIndex, setCurrentDanceIndex] = useState(0);

  const currentDance = DANCE_MOVES[currentDanceIndex];

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const nextDance = useCallback(() => {
    setCurrentDanceIndex(prev => (prev + 1) % DANCE_MOVES.length);
  }, []);

  const prevDance = useCallback(() => {
    setCurrentDanceIndex(prev => (prev - 1 + DANCE_MOVES.length) % DANCE_MOVES.length);
  }, []);

  const selectDance = useCallback((index) => {
    setCurrentDanceIndex(index);
  }, []);

  return {
    isPlaying,
    currentDance,
    currentDanceIndex,
    danceList: DANCE_MOVES,
    toggle,
    nextDance,
    prevDance,
    selectDance,
  };
}
