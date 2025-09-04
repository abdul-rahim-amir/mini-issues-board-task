import '../styles/globals.css';
import LogoutButton from '@/components/LogoutButton';
import UserGreeting from '@/components/UserGreeting';

export const metadata = { title: 'Mini Issues Board', description: 'Tiny issues board' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>Mini Issues Board</h1>
            <div className="row" style={{ gap: '12px' }}>
              <UserGreeting />
              <LogoutButton />
            </div>
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
