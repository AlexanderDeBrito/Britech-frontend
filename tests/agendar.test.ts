import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, mock, test } from 'node:test';
import { onRequest } from '../functions/agendar.ts';

const PADRAO = 'https://doodle.com/booking-page/public/alexander-brito-3vz8/meeting-with-alexander';
const REGISTRO = { AGENDAR_REGISTRO_URL: 'https://registro.example/clique', AGENDAR_REGISTRO_SECRET: 'segredo-de-teste' };

let logs: string[];
let erros: string[];
let envios: { url: string; init: RequestInit }[];
let responder: (init: RequestInit) => Promise<Response>;

beforeEach(() => {
  logs = [];
  erros = [];
  envios = [];
  responder = async () => new Response(null, { status: 204 });
  mock.method(console, 'log', (linha: string) => void logs.push(linha));
  mock.method(console, 'error', (linha: string) => void erros.push(linha));
  mock.method(globalThis, 'fetch', (url: string, init: RequestInit) => {
    envios.push({ url, init });
    return responder(init);
  });
});
afterEach(() => mock.restoreAll());

type Env = Parameters<typeof onRequest>[0]['env'];

async function abrir(
  busca = '',
  { env = {}, method = 'GET', headers = {} }: { env?: Env; method?: string; headers?: Record<string, string> } = {},
) {
  const pendentes: Promise<unknown>[] = [];
  const res = await onRequest({
    request: new Request(`https://britechsolucoes.com/agendar${busca}`, { method, headers }),
    env,
    waitUntil: (p) => void pendentes.push(p),
  });
  return { res, pendentes };
}

const origemRegistrada = () => (JSON.parse(logs[0]) as { origem: string }).origem;

test('GET e HEAD: 302 para o endereço padrão, sem cache', async () => {
  for (const method of ['GET', 'HEAD']) {
    const { res } = await abrir('?origem=site', { method });
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('Location'), PADRAO);
    assert.equal(res.headers.get('Cache-Control'), 'no-store');
  }
  assert.deepEqual(erros, []);
});

test('DOODLE_BOOKING_URL válida troca o destino', async () => {
  const { res } = await abrir('', { env: { DOODLE_BOOKING_URL: 'https://agenda.example/britech' } });
  assert.equal(res.headers.get('Location'), 'https://agenda.example/britech');
});

test('DOODLE_BOOKING_URL inválida ou sem https: usa o padrão e registra erro', async () => {
  for (const url of ['http://agenda.example/', 'javascript:alert(1)', '//agenda.example', 'agenda']) {
    erros = [];
    const { res } = await abrir('', { env: { DOODLE_BOOKING_URL: url } });
    assert.equal(res.headers.get('Location'), PADRAO, url);
    assert.deepEqual(erros, ['{"evento":"agendar_destino_invalido"}']);
  }
});

test('origem: só a lista fechada; o resto vira outro', async () => {
  const casos: [string, string][] = [
    ['?origem=site', 'site'],
    ['?origem=ana', 'ana'],
    ['?origem=template', 'template'],
    ['', 'outro'],
    ['?origem=', 'outro'],
    ['?origem=SITE', 'outro'],
    ['?origem=maria@example.com', 'outro'],
  ];
  for (const [busca, esperada] of casos) {
    logs = [];
    await abrir(busca);
    assert.equal(origemRegistrada(), esperada, busca);
  }
});

test('nada da query entra no destino', async () => {
  const envs: Env[] = [{}, { DOODLE_BOOKING_URL: 'https://agenda.example/britech' }];
  for (const env of envs) {
    const esperado = env.DOODLE_BOOKING_URL ?? PADRAO;
    for (const busca of ['?origem=site', '?origem=site&next=https://evil.example', '?origem=https://evil.example', '?url=//evil.example']) {
      const { res } = await abrir(busca, { env });
      assert.equal(res.headers.get('Location'), esperado, busca);
    }
  }
});

test('outros métodos: 405, sem registro', async () => {
  for (const method of ['POST', 'PUT', 'DELETE', 'OPTIONS']) {
    const { res, pendentes } = await abrir('?origem=site', { method, env: REGISTRO });
    assert.equal(res.status, 405);
    assert.equal(res.headers.get('Allow'), 'GET, HEAD');
    assert.equal(res.headers.get('Location'), null);
    assert.equal(pendentes.length, 0);
  }
  assert.deepEqual(logs, []);
});

test('HEAD redireciona, mas não conta como clique', async () => {
  const { res, pendentes } = await abrir('?origem=site', { method: 'HEAD', env: REGISTRO });
  await Promise.all(pendentes);
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('Location'), PADRAO);
  assert.deepEqual(logs, []);
  assert.equal(pendentes.length, 0);
  assert.equal(envios.length, 0);
});

test('registro (log e envio) só tem quando, origem e user-agent cortado', async () => {
  const { pendentes } = await abrir('?origem=ana&email=maria@example.com', {
    env: REGISTRO,
    headers: {
      'User-Agent': 'x'.repeat(300),
      'CF-Connecting-IP': '203.0.113.7',
      'X-Forwarded-For': '203.0.113.7',
      Referer: 'https://origem.example/pagina',
      Cookie: 'bt_attr=abc',
    },
  });
  await Promise.all(pendentes);
  const { evento, ...clique } = JSON.parse(logs[0]) as Record<string, string>;
  assert.equal(evento, 'agendar_clique');
  assert.deepEqual(Object.keys(clique).sort(), ['origem', 'quando', 'userAgent']);
  assert.equal(new Date(clique.quando).toISOString(), clique.quando);
  assert.equal(clique.userAgent, 'x'.repeat(200));
  assert.deepEqual(JSON.parse(String(envios[0].init.body)), clique);
  const tudo = [...logs, JSON.stringify(envios)].join();
  for (const proibido of ['203.0.113.7', 'maria', 'origem.example', 'bt_attr']) assert.ok(!tudo.includes(proibido), proibido);
});

test('envio assinado: a assinatura confere com o corpo cru', async () => {
  const { pendentes } = await abrir('?origem=site', { env: REGISTRO });
  await Promise.all(pendentes);
  assert.equal(envios.length, 1);
  const { url, init } = envios[0];
  assert.equal(url, REGISTRO.AGENDAR_REGISTRO_URL);
  assert.equal(init.method, 'POST');
  const hmac = createHmac('sha256', REGISTRO.AGENDAR_REGISTRO_SECRET).update(String(init.body)).digest('hex');
  assert.equal(new Headers(init.headers).get('X-Britech-Signature'), `sha256=${hmac}`);
});

test('sem as duas variáveis, nada é enviado', async () => {
  const { AGENDAR_REGISTRO_URL, AGENDAR_REGISTRO_SECRET } = REGISTRO;
  const envs: Env[] = [{}, { AGENDAR_REGISTRO_URL }, { AGENDAR_REGISTRO_SECRET }];
  for (const env of envs) {
    const { pendentes } = await abrir('?origem=site', { env });
    assert.equal(pendentes.length, 0);
  }
  assert.equal(envios.length, 0);
  assert.equal(logs.length, 3);
});

test('falha no envio não muda o 302 e o log não traz endereço nem segredo', async () => {
  const falhas: [string, () => Promise<Response>][] = [
    ['HTTP 500', async () => new Response(null, { status: 500 })],
    ['TypeError', async () => Promise.reject(new TypeError(`falhou ${REGISTRO.AGENDAR_REGISTRO_URL} segredo-de-teste`))],
  ];
  for (const [motivo, falha] of falhas) {
    erros = [];
    responder = falha;
    const { res, pendentes } = await abrir('', { env: REGISTRO });
    assert.equal(res.status, 302);
    await Promise.all(pendentes);
    assert.deepEqual(erros, [JSON.stringify({ evento: 'agendar_registro_falhou', motivo })]);
  }
});

test('destino que não responde: o 302 sai na hora e o envio desiste em 2 s', async () => {
  // Segura o processo vivo: o timer do AbortSignal.timeout não faz isso no Node.
  const vivo = setTimeout(() => {}, 5_000);
  responder = (init) => new Promise((_, reject) => init.signal?.addEventListener('abort', () => reject(init.signal?.reason)));
  const inicio = performance.now();
  const { res, pendentes } = await abrir('', { env: REGISTRO });
  assert.equal(res.status, 302);
  assert.ok(performance.now() - inicio < 500);
  await Promise.all(pendentes);
  const total = performance.now() - inicio;
  clearTimeout(vivo);
  assert.ok(total > 1_800 && total < 3_000, `${total} ms`);
  assert.deepEqual(erros, ['{"evento":"agendar_registro_falhou","motivo":"TimeoutError"}']);
});
