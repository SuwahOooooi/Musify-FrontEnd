import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <Navbar />
        
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <div className="main-content" style={{ 
            padding: '20px', 
            overflowY: 'auto', 
            background: 'var(--bg-color)',
            flex: 1,
            minWidth: 0
          }}>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;