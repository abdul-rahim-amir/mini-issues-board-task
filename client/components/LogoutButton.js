'use client';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
    const router = useRouter();

    function handleLogout() {
        localStorage.removeItem('token');
        router.replace('/login');
    }

    return (
        <button onClick={handleLogout} style={{ marginLeft: 'auto' }}>
            Logout
        </button>
    );
}
