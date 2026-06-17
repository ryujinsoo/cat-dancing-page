// Created: 2026-06-17 11:49:01
export default function AnimationControls({
  isPlaying,
  currentDanceIndex,
  danceList,
  onToggle,
  onNext,
  onPrev,
  onSelect,
}) {
  return (
    <div className="controls">
      <div className="dance-selector">
        <button
          className="nav-btn"
          onClick={onPrev}
          aria-label="이전 댄스"
          title="이전 댄스"
        >
          ◀
        </button>

        <div className="dance-chips">
          {danceList.map((dance, i) => (
            <button
              key={dance.animation}
              className={`chip ${i === currentDanceIndex ? 'chip-active' : ''}`}
              onClick={() => onSelect(i)}
              aria-pressed={i === currentDanceIndex}
            >
              {dance.emoji} {dance.name}
            </button>
          ))}
        </div>

        <button
          className="nav-btn"
          onClick={onNext}
          aria-label="다음 댄스"
          title="다음 댄스"
        >
          ▶
        </button>
      </div>

      <button
        className={`play-btn ${isPlaying ? 'playing' : ''}`}
        onClick={onToggle}
        aria-label={isPlaying ? '정지' : '재생'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 댄스 시작!'}
      </button>

      <p className="hint">
        {isPlaying
          ? '고양이가 신나게 춤을 추고 있어요! 🎉'
          : '버튼을 눌러 고양이를 춤추게 해보세요 🐱'}
      </p>
    </div>
  );
}
