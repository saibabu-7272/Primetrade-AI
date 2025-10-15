import { useState } from 'react';
import Navbar from '../Layout/Navbar';
import Profile from '../Profile';
import PostList from '../Posts/PostList';
import PostForm from '../Posts/PostForm';
import './index.css';

export default function Dashboard() {
  const [editing, setEditing] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const onSaved = () => { setEditing(null); setRefreshKey(refreshKey + 1); };

  return (
    <div className="dash">
      <Navbar />
      <div className="dash-body">
        <div className="dash-left">
          <div className="dash-card">
            <div className="dash-section-title">Create / Edit Post</div>
            <PostForm key={editing?._id || 'new'} post={editing} onSaved={onSaved} onCancel={()=>setEditing(null)} />
          </div>
        </div>
        <div className="dash-right">
          <div className="dash-card">
            <div className="dash-section-title">Posts</div>
            <PostList key={refreshKey} onEdit={setEditing} />
          </div>
          <div className="dash-card">
            <div className="dash-section-title">Profile</div>
            <Profile />
          </div>
        </div>
      </div>
    </div>
  );
}
