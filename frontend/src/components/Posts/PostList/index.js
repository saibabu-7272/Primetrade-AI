import { useEffect, useState } from 'react';
import api from '../../../services/api';
import './index.css';

export default function PostList({ onEdit }) {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/api/posts', { params: { q } });
    setItems(data.items);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    await api.delete(`/api/posts/${id}`);
    load();
  };

  return (
    <div className="post-list-wrap">
      <div className="post-list-actions">
        <input className="post-search" placeholder="Search posts" value={q} onChange={(e)=>setQ(e.target.value)} />
        <button className="post-btn" onClick={load}>Search</button>
      </div>
      {loading ? <div className="post-empty">Loading...</div> : null}
      {!loading && items.length === 0 ? <div className="post-empty">No posts</div> : null}
      <div className="post-grid">
        {items.map(p => (
          <div className="post-card" key={p._id}>
            <div className="post-title">{p.title}</div>
            <div className="post-content">{p.content}</div>
            {p.tags?.length ? <div className="post-tags">{p.tags.join(', ')}</div> : null}
            <div className="post-card-actions">
              <button className="post-btn" onClick={()=>onEdit(p)}>Edit</button>
              <button className="post-btn-secondary" onClick={()=>onDelete(p._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
