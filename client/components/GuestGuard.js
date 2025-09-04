'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken } from '@/lib/api';

export default function GuestGuard({ children }) {
    const [ready, setReady] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const token = getToken();
        if (token) {
            // already logged in → go to issues
            router.replace('/issues');
        } else {
            setReady(true);
        }
    }, [router]);

    if (!ready) return null; // nothing while deciding
    return children;
}
