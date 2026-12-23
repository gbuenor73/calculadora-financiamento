import React from 'react';
import { Link } from 'react-router-dom';
import { openConsent } from '@/privacy/consent';

const h2 = 'text-xl font-bold text-slate-800 dark:text-slate-200 mt-8 mb-3';
const link = 'text-blue-600 dark:text-blue-400 hover:underline';
const list = 'list-disc pl-6 space-y-1';

const TREATMENTS = [
    ['Simulações (valor do imóvel, entrada, taxa, prazo)', 'Calcular o financiamento', 'Só no seu navegador; não chegam até nós', 'Somem ao fechar ou recarregar a página'],
    ['Contato (nome, e-mail e mensagem)', 'Responder você e atender pedidos sobre seus dados', 'Legítimo interesse em responder a quem nos procura; obrigação legal nos pedidos sobre dados', 'Até 12 meses após o último contato'],
    ['Uso do site (página, origem, localização aproximada por país, estado e cidade, navegador, tipo de aparelho e ações como "adicionou amortização")', 'Medir audiência e melhorar o site, sem cookies', 'Legítimo interesse', 'O identificador da visita é descartado em 24 horas; ficam apenas estatísticas'],
    ['Registros técnicos (endereço IP e requisições)', 'Entregar o site e protegê-lo contra abusos', 'Legítimo interesse em segurança', 'Conforme o prazo do provedor de hospedagem'],
    ['Publicidade (cookies, endereço IP e identificadores do Google)', 'Exibir, personalizar e medir anúncios', 'Seu consentimento', 'Conforme os prazos do Google, ou até você apagar os cookies'],
];

export const PrivacyPolicy: React.FC = () => {
    return (
        <article className="max-w-3xl mx-auto px-4 py-12">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline mb-8">
                ← Voltar à Calculadora
            </Link>

            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Política de Privacidade</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">Última atualização: 23 de dezembro de 2026</p>

            <div className="max-w-none space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
                <section className="p-5 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                    <h2 className="font-bold text-slate-800 dark:text-slate-200 mb-2">Em resumo</h2>
                    <ul className={list}>
                        <li>Os valores que você simula não saem do seu navegador.</li>
                        <li>Cookies de publicidade só são ativados se você aceitar, e você pode voltar atrás.</li>
                        <li>Só recebemos seu nome e e-mail se você nos escrever.</li>
                        <li>Não vendemos seus dados.</li>
                    </ul>
                </section>

                <section>
                    <h2 className={h2}>1. Quem é responsável pelos seus dados</h2>
                    <p>O controlador dos dados descritos aqui é <strong>Gabriel B Rodrigues</strong>, responsável pela Lucidus (lucidusapp.com.br), um projeto independente. O canal para qualquer assunto de privacidade é <a href="mailto:contato@lucidusapp.com.br" className={link}>contato@lucidusapp.com.br</a>.</p>
                </section>

                <section>
                    <h2 className={h2}>2. Quais dados tratamos, para quê e por quanto tempo</h2>
                    <div className="space-y-3">
                        {TREATMENTS.map(([data, purpose, basis, retention]) => (
                            <div key={data} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm">
                                <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-1">{data}</h3>
                                <p><strong>Para quê:</strong> {purpose}.</p>
                                <p><strong>{data.startsWith('Simulações') ? 'Onde ficam' : 'Base legal'}:</strong> {basis}.</p>
                                <p><strong>Prazo:</strong> {retention}.</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-3">Não envie documentos, CPF, dados bancários ou de saúde pelo formulário de contato: não precisamos deles.</p>
                </section>

                <section>
                    <h2 className={h2}>3. Cookies e armazenamento no navegador</h2>
                    <ul className={list}>
                        <li><strong>Necessários:</strong> guardamos no seu navegador o tema claro ou escuro e a sua escolha sobre cookies. Não servem para identificar você.</li>
                        <li><strong>Publicidade (opcional):</strong> cookies do Google AdSense. O Google e seus parceiros podem usá-los para exibir anúncios com base em visitas a este e a outros sites.</li>
                    </ul>
                    <p>
                        <button type="button" onClick={openConsent} className={`${link} font-semibold`}>Alterar minhas preferências de cookies</button>
                    </p>
                    <p>Ao recusar depois de ter aceitado, paramos de carregar os anúncios e apagamos os cookies de publicidade do nosso domínio. Os que estão no domínio do Google podem ser apagados no seu navegador. Veja também as <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className={link}>configurações de anúncios</a> e <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className={link}>como o Google usa dados de sites parceiros</a>.</p>
                </section>

                <section>
                    <h2 className={h2}>4. Com quem compartilhamos</h2>
                    <ul className={list}>
                        <li><strong>Vercel:</strong> hospedagem do site e estatísticas de uso.</li>
                        <li><strong>Resend, ImprovMX e Google (Gmail):</strong> envio, encaminhamento e armazenamento das mensagens de contato.</li>
                        <li><strong>Google AdSense:</strong> publicidade, somente se você aceitar.</li>
                        <li><strong>Autoridades:</strong> quando a lei ou uma ordem judicial exigir.</li>
                    </ul>
                    <p>Essas empresas podem tratar os dados fora do Brasil, inclusive nos Estados Unidos.</p>
                </section>

                <section>
                    <h2 className={h2}>5. Seus direitos</h2>
                    <p>Pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode pedir, sem custo:</p>
                    <ul className={list}>
                        <li>confirmação de que tratamos seus dados e acesso a eles;</li>
                        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
                        <li>anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;</li>
                        <li>portabilidade, conforme a regulamentação;</li>
                        <li>eliminação dos dados tratados com consentimento, ressalvadas as exceções legais;</li>
                        <li>informação sobre com quem compartilhamos seus dados;</li>
                        <li>informação sobre as consequências de não consentir e a revogação do consentimento;</li>
                        <li>oposição a tratamentos baseados em legítimo interesse, se houver descumprimento da lei.</li>
                    </ul>
                    <p>Escreva para <a href="mailto:contato@lucidusapp.com.br" className={link}>contato@lucidusapp.com.br</a> ou use a <Link to="/contato" className={link}>página de contato</Link>, no assunto "Proteção de dados / LGPD". Respondemos em até 15 dias e podemos pedir uma confirmação de que o pedido é seu. Você também pode reclamar à <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" className={link}>Autoridade Nacional de Proteção de Dados (ANPD)</a>.</p>
                </section>

                <section>
                    <h2 className={h2}>6. Segurança</h2>
                    <p>O site usa conexão criptografada (HTTPS) e coleta o mínimo necessário. Nenhum sistema é totalmente imune a falhas. Se um incidente puder causar risco ou dano relevante, avisaremos as pessoas afetadas e a ANPD.</p>
                </section>

                <section>
                    <h2 className={h2}>7. Crianças e adolescentes</h2>
                    <p>O site é destinado a adultos e não coleta intencionalmente dados de menores de 18 anos.</p>
                </section>

                <section>
                    <h2 className={h2}>8. Mudanças nesta política</h2>
                    <p>Quando esta política mudar, atualizaremos a data no topo. Se passarmos a usar dados para uma nova finalidade que dependa do seu consentimento, pediremos antes.</p>
                </section>
            </div>
        </article>
    );
};
