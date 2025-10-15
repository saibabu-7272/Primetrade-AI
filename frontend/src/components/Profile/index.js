import { useEffect, useState } from 'react';
import api from '../../services/api';
import './index.css';

export default function Profile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get('/api/profile');
      setName(data.name); setEmail(data.email);
    };
    load();
  }, []);

  const onSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const { data } = await api.put('/api/profile', { name });
      setName(data.name); setEmail(data.email); setMessage('Saved');
    } finally { setSaving(false); }
  };

  return (
    <div className="profile-wrap">
      <div className="profile-card">
        <div className="profile-title">Profile</div>
        <div className="profile-row">
          <label className="profile-label">Email</label>
          <div className="profile-text">{email}</div>
        </div>
        <form onSubmit={onSave} className="profile-form">
          <label className="profile-label">Name</label>
          <input className="profile-input" value={name} onChange={(e)=>setName(e.target.value)} />
          <button className="profile-btn" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
          {message ? <div className="profile-msg">{message}</div> : null}
        </form>
      </div>
    </div>
  );
}
