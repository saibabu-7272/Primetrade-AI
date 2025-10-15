import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext';
import './index.css';

export default function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) { setError('All fields are required'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="auth-title">Register</div>
        {error ? <div className="auth-error">{error}</div> : null}
        <label className="auth-label">Name</label>
        <input className="auth-input" value={name} onChange={(e)=>setName(e.target.value)} />
        <label className="auth-label">Email</label>
        <input className="auth-input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <label className="auth-label">Password</label>
        <input className="auth-input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="auth-btn" type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Create account'}</button>
        <div className="auth-alt">Have an account? <Link to="/login">Login</Link></div>
      </form>
    </div>
  );
}
