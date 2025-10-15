import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext';
import './index.css';

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Email and password are required'); return; }
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="auth-title">Login</div>
        {error ? <div className="auth-error">{error}</div> : null}
        <label className="auth-label">Email</label>
        <input className="auth-input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <label className="auth-label">Password</label>
        <input className="auth-input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="auth-btn" type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Login'}</button>
        <div className="auth-alt">No account? <Link to="/register">Register</Link></div>
      </form>
    </div>
  );
}
