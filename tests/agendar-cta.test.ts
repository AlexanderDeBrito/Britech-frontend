import assert from 'node:assert/strict';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { createServer, type ViteDevServer } from 'vite';

// O próprio Vite compila o site (TSX e o atalho "@/"): sem biblioteca de teste.
let vite: ViteDevServer;
let render: (url: string) => string;
let paths: string[];

before(async () => {
  const root = path.resolve(import.meta.dirname, '..');
  vite = await createServer({
    configFile: path.join(root, 'vite.config.ts'),
    server: { middlewareMode: true, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom',
    logLevel: 'error',
  });
  const entry = await vite.ssrLoadModule('/src/entry-server.tsx');
  render = entry.render as typeof render;
  paths = entry.INDEXABLE_PATHS as string[];
});
after(() => vite.close());

const links = (html: string) => html.match(/<a [^>]*href="\/agendar[^>]*>.*?<\/a>/g) ?? [];

test('header: "Agendar conversa" é o primário e o diagnóstico, o secundário', () => {
  const header = render('/sobre/').match(/<header.*?<\/header>/s)?.[0] ?? '';
  const [agendar = '', ...resto] = links(header);
  assert.equal(resto.length, 0);
  assert.match(agendar, /href="\/agendar\?origem=site"/);
  assert.match(agendar, /bg-primary/);
  assert.match(agendar, />Agendar conversa</);
  const diagnostico = header.match(/<a [^>]*href="\/diagnostico\/"[^>]*>/)?.[0] ?? '';
  assert.match(diagnostico, /border-border-strong/);
  assert.doesNotMatch(diagnostico, /bg-primary/);
});

test('um caminho para a agenda além do header, só onde o formulário está no topo', () => {
  for (const url of ['/', '/diagnostico/', '/contato/']) {
    const html = render(url);
    assert.equal(links(html).length, 2, url);
    assert.match(html, /<form/, url);
  }
  assert.equal(links(render('/sobre/')).length, 1);
});

test('/agendar não é rota do site: o prerender não gera página para ela', () => {
  assert.ok(paths.length > 0);
  assert.ok(!paths.some((p) => p.startsWith('/agendar')));
});
