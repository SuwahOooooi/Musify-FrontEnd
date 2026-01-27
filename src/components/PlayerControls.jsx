import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { togglePlay } from '../redux/playerSlice';
import './PlayerControls.css';

const PlayerControls = () => {
  const { currentSong, isPlaying } = useSelector((state) => state.player);
  const dispatch = useDispatch();
  const audioRef = useRef(null);

  useEffect(() => {
    if (currentSong && audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Play error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentSong, isPlaying]);

  if (!currentSong) return null;

  return (
    <div className="player-controls">
      <div className="player-info">
        <img 
          src={currentSong.imageUrl || 'https://via.placeholder.com/50'} 
          alt="album" 
          className="player-thumb"
        />
        <div className="player-text">
          <span className="player-title">{currentSong.title}</span>
          <span className="player-artist">{currentSong.artist}</span>
        </div>
      </div>

      <div className="player-buttons">
        <button 
          className="play-btn"
          onClick={() => dispatch(togglePlay())}
        >
          {isPlaying ? '⏸' : '▶'} 
        </button>
      </div>

      <audio 
        ref={audioRef} 
        src={currentSong.previewUrl} 
        onEnded={() => dispatch(togglePlay())}
      />
    </div>
  );
};

export default PlayerControls;