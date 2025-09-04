'use client';
import GuestGuard from '@/components/GuestGuard';
import Link from 'next/link';

export default function Home() {
  return (
    <GuestGuard>
      <div className="card">
        <p>Welcome! Please <Link href="/login">log in</Link> to manage issues.</p>
      </div>
    </GuestGuard>
  );
}
