'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Guard from '@/components/Guard';
import { api, getToken } from '@/lib/api';
import Toast from '@/components/Toast';

export default function IssuesPage() {
  return <Guard><IssuesInner /></Guard>;
}

function useDebounced(value, delay) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

function IssuesInner() {
  const token = getToken();
  const [q, setQ] = useState('');
  const dq = useDebounced(q, 400);
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [tags, setTags] = useState('');
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('updatedAt');
  const [order, setOrder] = useState('desc');
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1, limit: 10 });
  const [msg, setMsg] = useState('');

  async function load() {
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('limit', '10');
      if (dq) params.set('q', dq);
      if (status) params.set('status', status);
      if (priority) params.set('priority', priority);
      if (tags) params.set('tags', tags);
      params.set('sortBy', sortBy);
      params.set('order', order);
      const res = await api(`/issues?${params.toString()}`, { token });
      setData(res);
    } catch (e) {
      setMsg(e.message);
    }
  }

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [dq, status, priority, tags, page, sortBy, order]);

  async function onDelete(id) {
    if (!confirm('Delete this issue?')) return;
    try {
      await api(`/issues/${id}`, { method: 'DELETE', token });
      setMsg('Issue deleted');
      load();
    } catch (e) { setMsg(e.message); }
  }

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="toolbar card">
        <div className="row">
          <input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">All status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="">All priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} />
        </div>
        <div className="row">
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="updatedAt">Updated</option>
            <option value="createdAt">Created</option>
            <option value="priority">Priority</option>
          </select>
          <select value={order} onChange={e => setOrder(e.target.value)}>
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
          <Link href="/issues/new"><button className="primary">New Issue</button></Link>
        </div>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="table" style={{ width: '100%', minWidth: '900px' }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Tags</th>
              <th>Updated</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.items.map(it => (
              <tr key={it._id}>
                <td>{it.title}</td>
                <td><span className="badge">{it.status}</span></td>
                <td><span className="badge">{it.priority}</span></td>
                <td>{(it.tags || []).join(', ')}</td>
                <td>{new Date(it.updatedAt).toLocaleString()}</td>
                <td className="row">
                  <Link href={`/issues/${it._id}`}>Edit</Link>
                  <button onClick={() => onDelete(it._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 12 }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={data.page <= 1}>Prev</button>
          <span>Page {data.page} / {data.pages}</span>
          <button onClick={() => setPage(p => Math.min(data.pages, p + 1))} disabled={data.page >= data.pages}>Next</button>
        </div>
      </div>
      <Toast message={msg} />
    </div>
  );
}
