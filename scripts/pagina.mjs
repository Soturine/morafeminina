// Gera em `pagina/` a versão do site para o GitHub Pages: cada endereço vira um
// arquivo pronto, com as fotos dentro do próprio site.
// Uso: npm run pagina
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = "/morafeminina";
const out = "pagina";
/** As fotos da loja ficam hospedadas no Lovable, fora deste repositório. */
const lovable = "https://morafeminina.lovable.app";

const build = spawnSync("npm", ["run", "build"], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, PAGINA: base },
});
if (build.status !== 0) process.exit(build.status ?? 1);

rmSync(out, { recursive: true, force: true });
cpSync(".output/public", out, { recursive: true });
rmSync(join(out, "_headers"), { force: true });

const files = readdirSync(out, { recursive: true, encoding: "utf8" }).filter((f) =>
  /\.(html|js|css)$/.test(f),
);
const photos = new Map();
for (const file of files) {
  let text = readFileSync(join(out, file), "utf8");
  text = text.replace(/\/__l5e\/assets-v1\/([\w-]+)\/([\w.-]+)/g, (url, id, name) => {
    photos.set(name, url);
    return `${base}/fotos/loja/${name}`;
  });
  text = text.replace(/(["'`(=])\/(fotos|fontes)\//g, `$1${base}/$2/`);
  // Demonstração: quem deve aparecer na busca é o endereço oficial da loja.
  if (file.endsWith(".html"))
    text = text.replace("<head>", '<head><meta name="robots" content="noindex"/>');
  writeFileSync(join(out, file), text);
}

mkdirSync(join(out, "fotos", "loja"), { recursive: true });
await Promise.all(
  [...photos].map(async ([name, url]) => {
    const answer = await fetch(lovable + url);
    if (!answer.ok) throw new Error(`${name}: ${answer.status}`);
    writeFileSync(join(out, "fotos", "loja", name), Buffer.from(await answer.arrayBuffer()));
  }),
);

rmSync(join(out, "robots.txt"), { force: true });
rmSync(join(out, "sitemap.xml"), { force: true });
writeFileSync(join(out, ".nojekyll"), "");
writeFileSync(
  join(out, "404.html"),
  `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Página não encontrada | Mora Moda</title><style>body{font:1.125rem/1.6 system-ui,sans-serif;color:#1d1626;margin:20vh auto;max-width:32rem;padding:0 1.25rem}a{color:#4b2382}</style><h1>Esta página não existe mais</h1><p>A peça pode ter saído do site. <a href="${base}/">Ver o que tem agora</a></p></html>`,
);
console.log(`${files.length} arquivos e ${photos.size} fotos da loja em ${out}/`);
