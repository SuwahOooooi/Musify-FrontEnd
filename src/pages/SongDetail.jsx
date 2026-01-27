import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { playSong, togglePlay } from '../redux/playerSlice';
import { getSongMeaning } from '../services/geminiService';
import { getLyrics } from '../services/lyricsService';
import './SongDetail.css';

const SongDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentSong, isPlaying } = useSelector((state) => state.player);

  const [lyrics, setLyrics] = useState("");
  const [insight, setInsight] = useState("");
  const [loadingLyrics, setLoadingLyrics] = useState(false);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const [imgError, setImgError] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    if (currentSong) {
      setLoadingInsight(true);
      getSongMeaning(currentSong.title, currentSong.artist)
        .then(text => setInsight(text))
        .finally(() => setLoadingInsight(false));

      setLoadingLyrics(true);
      getLyrics(currentSong.artist, currentSong.title)
        .then(text => setLyrics(text))
        .finally(() => setLoadingLyrics(false));
    } else {
      navigate('/dashboard');
    }
  }, [currentSong, navigate]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!currentSong || !audio) return;

    const handleAudio = async () => {
      try {
        if (isPlaying) {
          await audio.play();
        } else {
          audio.pause();
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Audio Playback Error:", error);
        }
      }
    };

    handleAudio();
  }, [currentSong, isPlaying]);

  if (!currentSong) return null;

  return (
    <div className="song-detail-container">
      <div className="song-nav">
        <div className="nav-left">
          <button onClick={() => navigate(-1)}>← Back</button>
        </div>

        <div className="nav-center">
          <span className="now-playing-label">NOW PLAYING</span>
        </div>

        <div className="nav-right" />
      </div>

      <div className="song-content">
        <div className="song-player-section">
          <div className="art-wrapper">
            {!imgError && currentSong.imageUrl ? (
              <img
                src={currentSong.imageUrl}
                alt={currentSong.title}
                className="big-album-art"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="big-album-art album-art-fallback">
                🎵
              </div>
            )}
          </div>

          <h1 className="song-title">{currentSong.title}</h1>
          <h3 className="song-artist">{currentSong.artist}</h3>

          <div className="controls">
            <button
              className="main-play-btn"
              onClick={() => {
                if (!isPlaying) {
                  dispatch(playSong(currentSong));
                } else {
                  dispatch(togglePlay());
                }
              }}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
          </div>

          <audio
            ref={audioRef}
            src={
              currentSong.previewUrl ||
              "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            }
            onEnded={() => dispatch(togglePlay())}
          />

          <div className="ai-box ai-box-spacing">
            <h3 className="ai-title">Insight</h3>
            <p className="ai-text">
              {loadingInsight ? "Analyzing vibes..." : insight}
            </p>
          </div>
        </div>

        <div className="song-info-section">
          <div className="lyrics-box-scroll lyrics-full-height">
            <h3>Lyrics</h3>
            <div className="lyrics-text">
              {loadingLyrics ? (
                <p className="pulse">Fetching lyrics...</p>
              ) : (
                <p className="lyrics-prewrap">
                  {lyrics || "No lyrics found."}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongDetail;
