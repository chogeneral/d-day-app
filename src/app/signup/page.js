'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignUp() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // 목업 회원가입 로직: 가입 후 로그인 페이지로 리다이렉트
    if (name && email && password) {
      alert('회원가입이 완료되었습니다! 로그인해주세요.');
      router.push('/login');
    }
  };

  return (
    <main className="container main-content animate-fade-in">
      <div className="glass-card" style={{ maxWidth: '450px', width: '100%' }}>
        <h2 className="text-center mb-4">새로운 시작을 함께해요 ✨</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">이름</label>
            <input 
              type="text" 
              id="name" 
              className="form-input" 
              placeholder="홍길동" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
            회원가입 완료
          </button>
        </form>
        
        <div className="text-center mt-4">
          <p className="text-light" style={{ fontSize: '0.9rem' }}>
            이미 계정이 있으신가요? <Link href="/login" className="link">로그인하기</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
