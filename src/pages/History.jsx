import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const History = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const BACKEND_URL = 'https://musify-backend-api.onrender.com/api/v1';
  
  useEffect(() => {
    if (!userId || !token) return;

    axios.get(`${BACKEND_URL}/users/${userId}/history`, {
        headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setHistory(res.data.history || []))
    .catch(err => console.error("Error fetching history:", err));
  }, [userId, token]);

  const clearHistory = async () => {
    try {
        await axios.delete(`${BACKEND_URL}/users/${userId}/history`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setHistory([]);
    } catch (err) {
        console.error("Failed to clear history");
    }
  };

  return (
    <div style={{ padding: '30px', color: 'var(--text-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Search History 🕓</h1>
        {history.length > 0 && (
          <button 
            onClick={clearHistory}
            style={{ padding: '8px 16px', background: '#ff4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#888' }}>
          <p>No recent searches found in database.</p>
          <button onClick={() => navigate('/search')} style={{ marginTop: '10px', padding: '10px 20px', background: '#646cff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Go Search for Music
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {history.map((term, index) => (
            <div 
              key={index}
              style={{ 
                padding: '15px', 
                background: 'var(--card-bg)', 
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}
              onClick={() => navigate(`/search?q=${term}`)} 
            >
              <span style={{ fontSize: '20px' }}>🔍</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{term}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;