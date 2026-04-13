import Link from 'next/link';

export default function Home() {
  return (
    <main className="container main-content animate-fade-in">
      <div className="glass-card text-center" style={{ maxWidth: '600px', width: '100%' }}>
        <h1 className="mb-2">당신의 하루를<br/>빛나게 하는 작은 습관</h1>
        <p className="mb-4 text-light">
          매일 감사한 일들을 기록하며 긍정적인 에너지를 채워보세요.<br/>
          당신의 소중한 순간들이 아름답게 간직됩니다.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }} className="mt-4">
          <Link href="/login" className="btn btn-primary" style={{ flex: 1 }}>
            로그인
          </Link>
          <Link href="/signup" className="btn btn-secondary" style={{ flex: 1 }}>
            회원가입
          </Link>
        </div>
      </div>
    </main>
  );
}
