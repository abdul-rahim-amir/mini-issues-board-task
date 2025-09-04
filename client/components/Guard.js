'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken } from '@/lib/api';

export default function Guard({ children }) {
  const [ready, setReady] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const t = getToken();
    if (!t) { router.replace('/login'); }
    else setReady(true);
  }, [router]);
  if (!ready) return <p>Loading...</p>;
  return children;
}
