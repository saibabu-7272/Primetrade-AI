import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext';
import './index.css';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div className="nav">
      <div className="nav-left"><Link to="/">Primetrade</Link></div>
      <div className="nav-right">
        <span className="nav-user">{user?.name}</span>
        <button className="nav-logout" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
