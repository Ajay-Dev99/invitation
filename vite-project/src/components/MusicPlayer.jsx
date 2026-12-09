import { PauseIcon, PlayIcon, VolumeOffIcon, VolumeOnIcon } from './Icons';

export function MusicPlayer({
  title,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) {
  return (
    <aside className="music-pill" aria-label="Background wedding music player">
      <button
        type="button"
        className="music-btn"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
      </button>

      <div className="music-meta">
        <span className="music-title">{title}</span>
        <span className="music-status">
          {isPlaying ? (isMuted ? 'Muted' : 'Playing') : 'Tap to play'}
        </span>
      </div>

      <div className={`eq-bars ${isPlaying && !isMuted ? 'is-playing' : ''}`} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <button
        type="button"
        className="music-mute-btn"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeOffIcon size={14} /> : <VolumeOnIcon size={14} />}
      </button>
    </aside>
  );
}
