'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function Diary() {
  const [entries, setEntries] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEntry, setNewEntry] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [aiReply, setAiReply] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('gratitude_diaries')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      
      if (data) {
        const formattedData = data.map(item => ({
          id: item.id,
          date: new Date(item.created_at).toLocaleDateString(),
          content: item.content
        }));
        setEntries(formattedData);
      }
    } catch (error) {
      console.error('Error fetching diaries:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getAiComment = async (content) => {
    setIsAiLoading(true);
    setAiReply('');
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content }),
      });
      const data = await res.json();
      setAiReply(data.reply || '');
    } catch (err) {
      console.error('AI 응답 오류:', err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newEntry.trim()) return;

    try {
      const { data, error } = await supabase
        .from('gratitude_diaries')
        .insert([{ content: newEntry }])
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        const entry = {
          id: data[0].id,
          date: new Date(data[0].created_at).toLocaleDateString(),
          content: data[0].content
        };
        setEntries([entry, ...entries]);
        setNewEntry('');
        setIsModalOpen(false);
        getAiComment(entry.content);
      }
    } catch (error) {
      console.error('Error adding diary:', error);
      alert('저장 중 오류가 발생했습니다.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    
    try {
      const { error } = await supabase
        .from('gratitude_diaries')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setEntries(entries.filter(entry => entry.id !== id));
    } catch (error) {
      console.error('Error deleting diary:', error);
      alert('삭제 중 오류가 발생했습니다.');
    }
  };

  return (
    <main className="container main-content animate-fade-in" style={{ alignItems: 'stretch' }}>
      <div style={{ maxWidth: '800px', width: '100%', margin: '0 auto' }}>
        <h2 className="mb-4 text-center">나의 감사일기 📖</h2>
        
        {/* 새 감사일기 기록하기 버튼 */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="btn btn-primary"
            style={{ fontSize: '1.1rem', padding: '0.8rem 2rem', borderRadius: '30px' }}
          >
            기록하기 ✨
          </button>
        </div>

        {/* 작성 모달 창 */}
        {isModalOpen && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem'
          }}>
            <div className="glass-card zoom-in" style={{ maxWidth: '600px', width: '100%', position: 'relative' }}>
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{ 
                  position: 'absolute', top: '1rem', right: '1rem', 
                  background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer',
                  color: 'var(--text-light)'
                }}
              >
                &times;
              </button>
              <h3 className="mb-3 text-center">새로운 감사 기록하기</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group mb-4">
                  <label className="form-label" htmlFor="diary-entry">오늘 하루, 어떤 감사한 일이 있었나요?</label>
                  <textarea 
                    id="diary-entry" 
                    className="form-textarea" 
                    placeholder="여기에 감사한 일들을 자유롭게 적어보세요..." 
                    value={newEntry}
                    onChange={(e) => setNewEntry(e.target.value)}
                    rows={5}
                    autoFocus
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                    취소
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={!newEntry.trim()}>
                    확인
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* AI 응답 */}
        {(isAiLoading || aiReply) && (
          <div className="glass-card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem' }}>
              AI의 한 마디 ✨
            </p>
            {isAiLoading ? (
              <p style={{ color: 'var(--text-light)', margin: 0 }}>답변을 생성하는 중...</p>
            ) : (
              <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{aiReply}</p>
            )}
          </div>
        )}

        {/* 일기 목록 */}
        <div className="mt-4">
          <h3 className="mb-2" style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>이전 기록들</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {isLoading ? (
              <div className="glass text-center" style={{ padding: '2rem' }}>
                <p className="text-light text-center">기록을 불러오는 중입니다...</p>
              </div>
            ) : entries.length === 0 ? (
              <div className="glass text-center" style={{ padding: '2rem' }}>
                <p className="text-light text-center">아직 작성된 감사일기가 없습니다. 첫 번째 감사를 기록해보세요!</p>
              </div>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="glass" style={{ padding: '1.5rem', position: 'relative' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem' }}>
                    {entry.date}
                  </div>
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{entry.content}</p>
                  <button 
                    onClick={() => handleDelete(entry.id)}
                    style={{ 
                      position: 'absolute', top: '1rem', right: '1rem', 
                      background: 'none', border: 'none', color: 'var(--secondary)', 
                      cursor: 'pointer', fontSize: '0.9rem', fontWeight: 'bold' 
                    }}
                  >
                    삭제
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
