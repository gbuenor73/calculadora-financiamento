import { describe, it, expect, vi, beforeEach } from 'vitest';

const send = vi.fn();
vi.mock('resend', () => ({ Resend: class { emails = { send }; } }));
import { POST } from '../../api/contact';

const valid = { name: 'Ana', email: 'ana@example.com', subject: 'privacidade', message: 'Quero acesso.' };
const post = (body: unknown) => POST(new Request('http://x/api/contact', { method: 'POST', body: JSON.stringify(body) }));

describe('POST /api/contact', () => {
    beforeEach(() => send.mockReset());

    it('envia uma mensagem válida', async () => {
        send.mockResolvedValue({ data: { id: '1' }, error: null });
        expect((await post(valid)).status).toBe(200);
    });

    it('não informa sucesso quando o Resend recusa e não registra dados pessoais', async () => {
        const log = vi.spyOn(console, 'error').mockImplementation(() => {});
        send.mockResolvedValue({ data: null, error: { name: 'invalid_api_key', message: 'ana@example.com' } });
        expect((await post(valid)).status).toBe(500);
        expect(JSON.stringify(log.mock.calls)).not.toContain('ana@');
        log.mockRestore();
    });

    it.each([[null], [{ ...valid, email: 'x' }], [{ ...valid, subject: 'outra' }], [{ ...valid, name: { a: 1 } }], [{ ...valid, message: 'a'.repeat(5001) }]])('recusa entrada inválida', async (body) => {
        expect((await post(body)).status).toBe(400);
        expect(send).not.toHaveBeenCalled();
    });
});
