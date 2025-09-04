'use client';
import { useEffect, useState } from 'react';

export default function UserGreeting() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem('user');
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch (e) {
                console.error('Invalid user in localStorage');
            }
        }
    }, []);

    if (!user) return null;

    return <span>Hello {user.name}</span>;
}
