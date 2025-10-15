import { useEffect, useState } from 'react';
import api from '../../../services/api';
import './index.css';

export default function PostForm({ post, onSaved, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setTags((post.tags || []).join(', '));
    }
  }, [post]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title || !content) { setError('Title and content are required'); return; }
    setLoading(true);
    try {
      const payload = { title, content, tags: tags.split(',').map(t=>t.trim()).filter(Boolean) };
      if (post?._id) await api.put(`/api/posts/${post._id}`, payload);
      else await api.post('/api/posts', payload);
      onSaved();
    } catch (err) {
      setError(err?.response?.data?.message || 'Save failed');
    } finally { setLoading(false); }
  };

  return (
    <form className="post-form" onSubmit={onSubmit}>
      {error ? <div className="post-error">{error}</div> : null}
      <label className="post-label">Title</label>
      <input className="post-input" value={title} onChange={(e)=>setTitle(e.target.value)} />
      <label className="post-label">Content</label>
      <textarea className="post-textarea" value={content} onChange={(e)=>setContent(e.target.value)} />
      <label className="post-label">Tags (comma separated)</label>
      <input className="post-input" value={tags} onChange={(e)=>setTags(e.target.value)} />
      <div className="post-actions">
        <button className="post-btn" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        <button className="post-btn-secondary" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
