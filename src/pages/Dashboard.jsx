import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import ConfirmModal from '../components/ConfirmModal';

const Dashboard = () => {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [creating, setCreating] = useState(false);
  
  const [userInfo, setUserInfo] = useState({ userId: null, token: null, username: '' });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const navigate = useNavigate();
  const BACKEND_URL = 'https://musify-backend-api.onrender.com/api/v1';

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedToken = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');

    if (!storedUserId || !storedToken) {
        navigate('/login'); 
        return;
    }

    setUserInfo({ userId: storedUserId, token: storedToken, username: storedUsername || 'User' });

    const fetchPlaylists = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/users/${storedUserId}/playlists`, {
            headers: { Authorization: `Bearer ${storedToken}` } 
        });
        setPlaylists(response.data.playlists);
      } catch (error) {
        console.error("Failed to fetch playlists", error);
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            localStorage.clear();
            navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPlaylists();
  }, [navigate]);

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;

    setCreating(true);
    try {
        const response = await axios.post(
            `${BACKEND_URL}/users/${userInfo.userId}/playlists`, 
            { name: newPlaylistName },
            { headers: { Authorization: `Bearer ${userInfo.token}` } }
        );

        setPlaylists([...playlists, response.data.playlist]);
        setNewPlaylistName('');
        setShowSuccessModal(true);

    } catch (error) {
        console.error("Error creating playlist:", error);
        alert(error.response?.data?.message || 'Failed to create playlist');
    } finally {
        setCreating(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
          <h1>Welcome, {userInfo.username} 👋</h1>
      </div>
      
      <div className="create-section" style={{ 
          margin: '30px 0', 
          padding: '20px', 
          background: 'var(--card-bg)', 
          borderRadius: '12px', 
          boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
          border: '1px solid var(--border-color)'
      }}>
          <h3 style={{marginTop: 0, color: 'var(--text-color)'}}>Create New Playlist</h3>
          <form onSubmit={handleCreatePlaylist} style={{ display: 'flex', gap: '10px', maxWidth: '500px' }}>
              <input 
                  type="text" 
                  placeholder="Playlist Name (e.g., Gym Hits)" 
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  style={{ padding: '12px', flex: 1, borderRadius: '6px' }}
              />
              <button 
                type="submit" 
                disabled={creating} 
                style={{ padding: '10px 25px', cursor: 'pointer', background: '#646cff', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}
              >
                  {creating ? 'Creating...' : 'Create +'}
              </button>
          </form>
      </div>

      <div className="playlists-section">
        <h2 style={{color: 'var(--text-color)'}}>Your Playlists</h2>
        
        {loading ? (
          <p>Loading your music...</p>
        ) : playlists.length === 0 ? (
          <div className="empty-state" style={{textAlign: 'center', padding: '40px', color: '#666'}}>
            <p>No playlists yet. Create your first one above!</p>
          </div>
        ) : (
          <div className="playlists-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
            {playlists.map((playlist) => (
              <div 
                key={playlist._id} 
                className="playlist-card"
                style={{ 
                    background: 'var(--card-bg)', 
                    border: '1px solid var(--border-color)',
                    padding: '20px', 
                    borderRadius: '12px', 
                    cursor: 'pointer', 
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
                    transition: 'transform 0.2s' 
                }}
                onClick={() => navigate(`/playlist/${playlist._id}`)} 
              >
                <div style={{width: '100%', height: '120px', background: 'var(--bg-color)', borderRadius: '8px', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px'}}>🎵</div>
                <h3 style={{margin: '0 0 5px 0', color: 'var(--text-color)'}}>{playlist.name}</h3>
                <p style={{margin: 0, color: '#888', fontSize: '14px'}}>{playlist.songs.length} songs</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;