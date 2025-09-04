'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Toast from '@/components/Toast';
import GuestGuard from '@/components/GuestGuard';

export default function LoginPage() {
  const [email, setEmail] = useState('demo@demo.com');
  const [password, setPassword] = useState('password');
  const [msg, setMsg] = useState('');
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await api('/auth/login', { method: 'POST', body: { email, password } });
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      setMsg('Logged in!');
      router.replace('/issues');
    } catch (e) {
      setMsg(e.message);
    }
  }
  return (
    <GuestGuard>
      <div className="card">
        <form onSubmit={onSubmit} className="col">
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          <div className="row">
            <button className="primary" type="submit">Login</button>
            <Link href="/register">Register</Link>
          </div>
        </form>
        <Toast message={msg} />
      </div>
    </GuestGuard>
  );
}
