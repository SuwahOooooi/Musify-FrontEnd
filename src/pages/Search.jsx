import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';
import InfoModal from '../components/InfoModal';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [myPlaylists, setMyPlaylists] = useState([]);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState('');
  const [loading, setLoading] = useState(false);

  const [showAddedModal, setShowAddedModal] = useState(false);
  const [addedSongName, setAddedSongName] = useState('');
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [duplicateSongName, setDuplicateSongName] = useState('');

  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');
  const BACKEND_URL = 'https://musify-backend-api.onrender.com/api/v1';

  const saveToHistory = async (searchTerm) => {
    try {
      await axios.post(
        `${BACKEND_URL}/users/${userId}/history`,
        { query: searchTerm },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.warn('History save failed:', err);
    }
  };

  const searchMusic = async (searchTerm) => {
    if (!searchTerm) return;
    setLoading(true);
    saveToHistory(searchTerm);

    try {
      const res = await axios.get(
        `${BACKEND_URL}/spotify/search?q=${searchTerm}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResults(res.data.tracks || res.data || []);
    } catch (err) {
      console.error('Search Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    axios
      .get(`${BACKEND_URL}/users/${userId}/playlists`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        setMyPlaylists(res.data.playlists || []);
        if (res.data.playlists?.length > 0) {
          setSelectedPlaylistId(res.data.playlists[0]._id);
        }
      });
  }, [userId, token, navigate]);

  useEffect(() => {
    const urlQuery = searchParams.get('q');
    if (urlQuery) {
      setQuery(urlQuery);
      searchMusic(urlQuery);
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query) return;
    setSearchParams({ q: query });
  };

  const handleAddSong = async (song) => {
    if (!selectedPlaylistId) return;

    try {
      const songData = {
        title: song.name,
        artist: song.artists?.[0]?.name || 'Unknown',
        album: song.album?.name || 'Unknown',
        spotifyId: song.id,
        imageUrl: song.album?.images?.[0]?.url || '',
        previewUrl: song.previewUrl
      };

      await axios.post(
        `${BACKEND_URL}/users/${userId}/playlists/${selectedPlaylistId}/songs`,
        songData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAddedSongName(song.name);
      setShowAddedModal(true);
    } catch (err) {
      const message = err.response?.data?.message || '';

      if (message.toLowerCase().includes('already')) {
        setDuplicateSongName(song.name);
        setShowDuplicateModal(true);
      } else {
        console.error(err);
      }
    }
  };

  return (
    <div
      className="search-container"
      style={{ padding: '30px', maxWidth: '1000px', margin: '0 auto' }}
    >
      <h1>Search Music 🔍</h1>

      <div
        className="search-controls"
        style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}
      >
        <form
          onSubmit={handleSearch}
          style={{ display: 'flex', flex: 1, gap: '10px' }}
        >
          <input
            type="text"
            placeholder="Search for songs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #ccc'
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '12px 24px',
              background: '#646cff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {myPlaylists.length > 0 && (
          <select
            value={selectedPlaylistId}
            onChange={(e) => setSelectedPlaylistId(e.target.value)}
            style={{ padding: '12px', borderRadius: '6px' }}
          >
            {myPlaylists.map((pl) => (
              <option key={pl._id} value={pl._id}>
                {pl.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="results-grid" style={{ display: 'grid', gap: '15px' }}>
        {results.map((song) => (
          <div
            key={song.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--card-bg)',
              padding: '15px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}
          >
            {song.album?.images?.[0]?.url && (
              <img
                src={song.album.images[0].url}
                alt="art"
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '4px',
                  marginRight: '15px'
                }}
              />
            )}

            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>
                {song.name}
              </h3>
              <p style={{ margin: 0, color: '#888', fontSize: '14px' }}>
                {song.artists?.[0]?.name}
              </p>
            </div>

            <button
              onClick={() => handleAddSong(song)}
              style={{
                padding: '8px 16px',
                background: '#eee',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              + Add
            </button>
          </div>
        ))}
      </div>

      <InfoModal
        open={showAddedModal}
        title="Song Added"
        onClose={() => setShowAddedModal(false)}
      >
        <p>
          "<strong>{addedSongName}</strong>" was added to your playlist.
        </p>
      </InfoModal>

      <InfoModal
        open={showDuplicateModal}
        title="Already in Playlist"
        onClose={() => setShowDuplicateModal(false)}
      >
        <p>
          "<strong>{duplicateSongName}</strong>" is already in this playlist.
        </p>
      </InfoModal>
    </div>
  );
};

export default Search;
