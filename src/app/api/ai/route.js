import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message?.trim()) {
      return Response.json({ error: '내용이 없습니다.' }, { status: 400 });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: '당신은 사용자의 감사일기를 읽고 따뜻하게 공감해주는 AI입니다. 짧고 따뜻한 한 마디를 한국어로 답해주세요.',
        },
        {
          role: 'user',
          content: message,
        },
      ],
      model: 'llama-3.3-70b-versatile',
    });

    const reply = chatCompletion.choices[0]?.message?.content || '';
    return Response.json({ reply });
  } catch (error) {
    console.error('Groq API 오류:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
