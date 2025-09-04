'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Toast from '@/components/Toast';
import GuestGuard from '@/components/GuestGuard';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await api('/auth/register', { method: 'POST', body: { name, email, password } });
      localStorage.setItem('token', res.token);
      setMsg('Registered!');
      router.replace('/issues');
    } catch (e) {
      setMsg(e.message);
    }
  }
  return (
    <GuestGuard>
      <div className="card">
        <form onSubmit={onSubmit} className="col">
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          <div className="row">
            <button className="primary" type="submit">Create account</button>
          </div>
        </form>
        <Toast message={msg} />
      </div>
    </GuestGuard>
  );
}
