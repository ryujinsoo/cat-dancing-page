// Created: 2026-06-17 11:47:51
import catSvg from '../assets/images/cat.svg';

const NOTES = ['♪', '♫', '♬', '🎵', '🎶'];

export default function DancingCat({ isPlaying, currentDance }) {
  const animStyle = isPlaying
    ? {
        animation: `${currentDance.animation} ${currentDance.duration} ease-in-out infinite`,
        willChange: 'transform',
      }
    : { transform: 'none' };

  return (
    <div className="cat-stage">
      {/* 배경 별 */}
      {[...Array(12)].map((_, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${8 + i * 8}%`,
            top: `${10 + (i % 4) * 18}%`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${1.2 + (i % 3) * 0.4}s`,
          }}
        >
          ✦
        </span>
      ))}

      {/* 음표 (재생 중일 때만) */}
      {isPlaying &&
        NOTES.map((note, i) => (
          <span
            key={i}
            className="music-note"
            style={{
              left: `${20 + i * 15}%`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${2 + i * 0.3}s`,
            }}
          >
            {note}
          </span>
        ))}

      {/* 무대 조명 */}
      <div className="spotlight left-light" />
      <div className="spotlight right-light" />

      {/* 고양이 */}
      <div className="cat-wrapper">
        <div className="cat-container" style={animStyle}>
          <img src={catSvg} alt="Dancing cat" className="cat-image" />
        </div>
        <div className={`cat-shadow ${isPlaying ? 'shadow-animate' : ''}`} />
      </div>

      {/* 댄스 이름 표시 */}
      {isPlaying && (
        <div className="dance-label">
          {currentDance.emoji} {currentDance.name}
        </div>
      )}
    </div>
  );
}
