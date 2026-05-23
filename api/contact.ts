import { Resend } from 'resend';

export async function POST(request: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY || '');

  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: 'Todos os campos são obrigatórios.' },
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: 'Lucidus <contato@lucidusapp.com.br>',
      to: 'contato@lucidusapp.com.br',
      subject: `[Contato Lucidus] ${subject}`,
      replyTo: email,
      text: `Nome: ${name}\nE-mail: ${email}\nAssunto: ${subject}\n\nMensagem:\n${message}`,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    return Response.json(
      { error: 'Erro ao enviar mensagem. Tente novamente mais tarde.' },
      { status: 500 }
    );
  }
}
