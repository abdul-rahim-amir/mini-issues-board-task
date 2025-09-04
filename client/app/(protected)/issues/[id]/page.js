'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Guard from '@/components/Guard';
import { api, getToken } from '@/lib/api';
import Toast from '@/components/Toast';

export default function EditIssuePage() {
  return <Guard><EditIssueInner /></Guard>;
}

function EditIssueInner() {
  const token = getToken();
  const params = useParams();
  const id = params?.id;
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('open');
  const [priority, setPriority] = useState('medium');
  const [tags, setTags] = useState('');
  const [msg, setMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function load() {
      try {
        const it = await api(`/issues/${id}`, { token });
        setTitle(it.title || ''); setDescription(it.description || ''); setStatus(it.status || 'open'); setPriority(it.priority || 'medium'); setTags((it.tags || []).join(', '));
      } catch (e) { setMsg(e.message); }
    }
    if (id) load();
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();
    try {
      await api(`/issues/${id}`, {
        method: 'PATCH', token, body: {
          title, description, status, priority, tags: tags ? tags.split(',').map(t => t.trim()) : []
        }
      });
      setMsg('Issue updated');
      router.replace('/issues');
    } catch (e) { setMsg(e.message); }
  }

  return (
    <div className="card">
      <form onSubmit={onSubmit} className="col">
        <label>Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} minLength={4} maxLength={100} required />
        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} maxLength={2000} rows={6} />
        <div className="row">
          <div className="col">
            <label>Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)}>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="col">
            <label>Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="col" style={{ flex: 1 }}>
            <label>Tags (comma separated)</label>
            <input value={tags} onChange={e => setTags(e.target.value)} />
          </div>
        </div>
        <div className="row">
          <button type="submit" className="primary">Save</button>
        </div>
      </form>
      <Toast message={msg} />
    </div>
  );
}
