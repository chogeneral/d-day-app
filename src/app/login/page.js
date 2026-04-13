'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // 목업 로그인: 어떤 아이디/비밀번호든 다이어리로 이동하게 설정
    if (email && password) {
      router.push('/diary');
    }
  };

  return (
    <main className="container main-content animate-fade-in">
      <div className="glass-card" style={{ maxWidth: '450px', width: '100%' }}>
        <h2 className="text-center mb-4">환영합니다 다시 오셨군요! 👋</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">이메일</label>
            <input 
              type="email" 
              id="email" 
              className="form-input" 
              placeholder="your@email.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group mb-4">
            <label className="form-label" htmlFor="password">비밀번호</label>
            <input 
              type="password" 
              id="password" 
              className="form-input" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary btn-full mb-4">
            로그인
          </button>
        </form>
        
        <div className="text-center mt-4">
          <p className="text-light" style={{ fontSize: '0.9rem' }}>
            아직 계정이 없으신가요? <Link href="/signup" className="link">회원가입하기</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
