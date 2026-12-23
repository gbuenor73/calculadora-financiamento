import { Resend } from 'resend';

const SUBJECTS = ['duvida', 'sugestao', 'bug', 'parceria', 'privacidade', 'outro'];
const LIMITS = { name: 120, email: 254, subject: 40, message: 5000 };

export async function POST(request: Request) {
  let body: Record<string, unknown> | null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const fields = {} as Record<keyof typeof LIMITS, string>;
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    const value = body?.[key];
    if (typeof value !== 'string' || !value.trim()) {
      return Response.json({ error: 'Todos os campos são obrigatórios.' }, { status: 400 });
    }
    if (value.length > LIMITS[key]) {
      return Response.json({ error: 'Um dos campos passou do tamanho permitido.' }, { status: 400 });
    }
    fields[key] = value.trim();
  }

  const { name, email, subject, message } = fields;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !SUBJECTS.includes(subject)) {
    return Response.json({ error: 'Confira o e-mail e o assunto informados.' }, { status: 400 });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY || '');
    // O Resend devolve falhas em `error`, sem lançar exceção.
    const { error } = await resend.emails.send({
      from: 'Lucidus <contato@lucidusapp.com.br>',
      to: 'contato@lucidusapp.com.br',
      subject: `[Contato Lucidus] ${subject}`,
      replyTo: email,
      text: `Nome: ${name}\nE-mail: ${email}\nAssunto: ${subject}\n\nMensagem:\n${message}`,
    });
    if (error) throw new Error(error.name);
    return Response.json({ success: true });
  } catch (error) {
    // Registra só o tipo do erro: a mensagem pode conter dados pessoais.
    console.error('Erro ao enviar email:', error instanceof Error ? error.message.slice(0, 80) : 'desconhecido');
    return Response.json(
      { error: 'Não foi possível enviar. Tente mais tarde ou escreva para contato@lucidusapp.com.br.' },
      { status: 500 }
    );
  }
}
