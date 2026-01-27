import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { playSong } from '../redux/playerSlice';
import axios from 'axios';
import ConfirmModal from '../components/ConfirmModal';
import './PlaylistDetail.css';

const PlaylistDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [playlistDeleteOpen, setPlaylistDeleteOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);

  const [songToDelete, setSongToDelete] = useState(null);
  const [newName, setNewName] = useState('');

  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const BACKEND_URL = 'https://musify-backend-api.onrender.com/api/v1';

  useEffect(() => {
    if (!token || !userId) {
      navigate('/login');
      return;
    }

    const fetchPlaylist = async () => {
      try {
        const res = await axios.get(
          `${BACKEND_URL}/users/${userId}/playlists/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setPlaylist(res.data);
      } catch {
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchPlaylist();
  }, [id, userId, token, navigate]);

  const handleDeleteSong = (songId) => {
    setSongToDelete(songId);
    setConfirmOpen(true);
  };

  const confirmDeleteSong = async () => {
    try {
      await axios.delete(
        `${BACKEND_URL}/users/${userId}/playlists/${id}/songs/${songToDelete}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPlaylist(prev => ({
        ...prev,
        songs: prev.songs.filter(s => s._id !== songToDelete),
      }));
    } finally {
      setConfirmOpen(false);
      setSongToDelete(null);
    }
  };

  const confirmDeletePlaylist = async () => {
    try {
      await axios.delete(
        `${BACKEND_URL}/users/${userId}/playlists/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/dashboard');
    } finally {
      setPlaylistDeleteOpen(false);
    }
  };

  const openRename = () => {
    setNewName(playlist.name);
    setRenameOpen(true);
  };

  const confirmRename = async () => {
    if (!newName.trim()) return;

    try {
      await axios.patch(
        `${BACKEND_URL}/users/${userId}/playlists/${id}`,
        { name: newName },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPlaylist(prev => ({ ...prev, name: newName }));
    } finally {
      setRenameOpen(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!playlist) return null;

  return (
    <>
      <div className="playlist-detail-container">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>

        <div className="playlist-header">
          <div>
            <h1 className="playlist-title">{playlist.name}</h1>
            <span className="playlist-count">
              {playlist.songs.length} Songs
            </span>
          </div>

          <div className="playlist-actions">
            <button className="rename-playlist-btn" onClick={openRename}>
              Rename
            </button>

            <button
              className="delete-playlist-btn"
              onClick={() => setPlaylistDeleteOpen(true)}
            >
              Delete Playlist
            </button>
          </div>
        </div>

        {playlist.songs.length > 0 ? (
          <div className="songs-grid">
            {playlist.songs.map(song => (
              <div className="song-row" key={song._id}>
                <div>
                  <strong className="song-title-text">{song.title}</strong>
                  <span className="song-artist-text">{song.artist}</span>
                </div>

                <div className="song-actions">
                  <button
                    className="play-btn"
                    onClick={() => {
                      dispatch(playSong(song));
                      navigate(`/song/${song.spotifyId || song._id}`);
                    }}
                  >
                    Play ▶
                  </button>

                  <button
                    className="delete-song-btn"
                    onClick={() => handleDeleteSong(song._id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Start building your vibe by adding some tracks.</p>
            <button className="search-btn" onClick={() => navigate('/search')}>
              Search & Add Songs
            </button>
          </div>
        )}
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Remove this song?"
        confirmText="Remove"
        onConfirm={confirmDeleteSong}
        onCancel={() => setConfirmOpen(false)}
      />

      <ConfirmModal
        open={playlistDeleteOpen}
        title="Delete this playlist?"
        confirmText="Delete"
        danger
        onConfirm={confirmDeletePlaylist}
        onCancel={() => setPlaylistDeleteOpen(false)}
      />

      <ConfirmModal
        open={renameOpen}
        title="Rename Playlist"
        confirmText="Save"
        onConfirm={confirmRename}
        onCancel={() => setRenameOpen(false)}
      >
        <input
          type="text"
          className="rename-playlist-input"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
      </ConfirmModal>
    </>
  );
};

export default PlaylistDetail;
