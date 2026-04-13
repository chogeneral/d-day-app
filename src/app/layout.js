import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Gratitude Diary | 감사일기',
  description: 'A beautiful place to record your daily gratitude.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <nav className="navbar">
          <div className="nav-container">
            <Link href="/" className="nav-logo">
              Gratitude
            </Link>
            <div className="nav-links">
              <Link href="/login" className="nav-link">로그인</Link>
              <Link href="/signup" className="nav-link">회원가입</Link>
              <Link href="/diary" className="nav-link">일기장</Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
