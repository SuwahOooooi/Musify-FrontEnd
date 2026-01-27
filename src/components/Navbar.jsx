import './Navbar.css';

const Navbar = () => {
  const username = localStorage.getItem('username');

  return (
    <div className="navbar">
      <div className="navbar-profile">
        <span className="navbar-username">
          {username || 'Guest'}
        </span>

        <div className="navbar-avatar">
          👤
        </div>
      </div>
    </div>
  );
};

export default Navbar;
