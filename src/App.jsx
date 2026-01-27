import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import PlaylistDetail from './pages/PlaylistDetail';
import SongDetail from './pages/SongDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';
import History from './pages/History';
import { useEffect } from "react";

function App() {
    useEffect(() => {
    fetch("https://musify-backend-api.onrender.com/api/v1/health")
      .catch(() => {});
  }, []);
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/login" replace />} /> 
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/playlist/:id" element={<PlaylistDetail />} />
          <Route path="/song/:id" element={<SongDetail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/history" element={<History />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;