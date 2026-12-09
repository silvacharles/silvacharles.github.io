#!/usr/bin/env node
/**
 * Script de validação local pré-deploy
 * Executa: node scripts/validate-local.mjs
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const distDir = path.resolve('./dist');

console.log('🔍 Validação Local Pré-Deploy\n');
console.log('='.repeat(50));

// 1. Build
console.log('\n📦 1. Build de produção...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build concluído');
} catch (e) {
  console.error('❌ Build falhou');
  process.exit(1);
}

// 2. Verificar arquivos essenciais
console.log('\n📁 2. Verificando arquivos essenciais...');
const requiredFiles = [
  'index.html',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'robots.txt',
  'favicon.svg',
  'favicon-16.png',
  'favicon-32.png',
  'favicon-192.png',
  'favicon-512.png',
  'apple-touch-icon.png',
  'safari-pinned-tab.svg',
  'og-image.png',
  'site.webmanifest',
  'blog/index.html',
  'ip/index.html',
  '404.html',
];

let missingFiles = [];
for (const file of requiredFiles) {
  const fullPath = path.join(distDir, file);
  if (fs.existsSync(fullPath)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} - AUSENTE`);
    missingFiles.push(file);
  }
}

// 3. Validar HTML principal
console.log('\n🏷️  3. Validando meta tags essenciais...');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const checks = [
  { name: '<title>', pattern: /<title>.*<\/title>/ },
  { name: 'meta description', pattern: /<meta name="description"/ },
  { name: 'meta keywords', pattern: /<meta name="keywords"/ },
  { name: 'canonical', pattern: /<link rel="canonical"/ },
  { name: 'og:title', pattern: /<meta property="og:title"/ },
  { name: 'og:description', pattern: /<meta property="og:description"/ },
  { name: 'og:image', pattern: /<meta property="og:image"/ },
  { name: 'twitter:card', pattern: /<meta name="twitter:card"/ },
  { name: 'twitter:image', pattern: /<meta name="twitter:image"/ },
  { name: 'JSON-LD Schema', pattern: /<script type="application\/ld\+json">/ },
  { name: 'GA4 gtag', pattern: /gtag\('config'/ },
  { name: 'CSS Variables', pattern: /--bg-primary:/ },
  { name: 'Dark mode media query', pattern: /prefers-color-scheme: dark/ },
];

for (const check of checks) {
  if (check.pattern.test(indexHtml)) {
    console.log(`  ✅ ${check.name}`);
  } else {
    console.log(`  ❌ ${check.name} - AUSENTE`);
  }
}

// 4. Validar Schema.org @graph
console.log('\n📊 4. Validando Schema.org @graph...');
const jsonLdMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (jsonLdMatch) {
  try {
    const jsonLd = JSON.parse(jsonLdMatch[1]);
    if (jsonLd['@graph'] && Array.isArray(jsonLd['@graph'])) {
      const types = jsonLd['@graph'].map(g => g['@type']).filter(Boolean);
      console.log(`  ✅ @graph presente com ${types.length} tipos:`);
      types.forEach(t => console.log(`     - ${t}`));

      const requiredTypes = ['Organization', 'Person', 'WebSite', 'Service', 'BreadcrumbList'];
      for (const rt of requiredTypes) {
        if (types.includes(rt)) {
          console.log(`     ✅ ${rt}`);
        } else {
          console.log(`     ⚠️  ${rt} - NÃO ENCONTRADO`);
        }
      }
    } else {
      console.log('  ❌ @graph não encontrado ou inválido');
    }
  } catch (e) {
    console.log('  ❌ Erro ao parsear JSON-LD:', e.message);
  }
} else {
  console.log('  ❌ JSON-LD não encontrado');
}

// 5. Validar sitemap
console.log('\n🗺️  5. Validando sitemap...');
const sitemapIndex = fs.readFileSync(path.join(distDir, 'sitemap-index.xml'), 'utf-8');
if (sitemapIndex.includes('sitemap-0.xml')) {
  console.log('  ✅ sitemap-index.xml referencia sitemap-0.xml');
} else {
  console.log('  ❌ sitemap-index.xml malformado');
}

const sitemap0 = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf-8');
if (sitemap0.includes('silvacharles.github.io')) {
  console.log('  ✅ sitemap-0.xml contém URLs corretas');
} else {
  console.log('  ❌ sitemap-0.xml URLs incorretas');
}

// 6. Validar robots.txt
console.log('\n🤖 6. Validando robots.txt...');
const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf-8');
const robotsChecks = [
  { name: 'User-agent: *', pattern: /User-agent:\s*\*/ },
  { name: 'Allow: /', pattern: /Allow:\s*\// },
  { name: 'Sitemap', pattern: /Sitemap:/ },
  { name: 'Host', pattern: /Host:/ },
];
for (const check of robotsChecks) {
  if (check.pattern.test(robots)) {
    console.log(`  ✅ ${check.name}`);
  } else {
    console.log(`  ❌ ${check.name} - AUSENTE`);
  }
}

// 7. Preview server (test manual)
console.log('\n🌐 7. Preview server (teste manual)...');
console.log('  ℹ️  Execute separadamente: npm run preview');
console.log('  ℹ  Teste em: http://localhost:4321');
console.log('  ℹ  Verifique: navegação, mobile menu, redirects, dark/light mode');

// Resumo
console.log('\n' + '='.repeat(50));
console.log('📋 RESUMO DA VALIDAÇÃO');
console.log('='.repeat(50));

if (missingFiles.length === 0) {
  console.log('✅ Todos os arquivos essenciais presentes');
} else {
  console.log(`❌ ${missingFiles.length} arquivo(s) ausente(s): ${missingFiles.join(', ')}`);
}

console.log('\n🚀 PRÓXIMOS PASSOS:');
console.log('  1. git add . && git commit -m "feat: modernização completa"');
console.log('  2. git push origin develop');
console.log('  3. Configurar GitHub Pages → Source: GitHub Actions');
console.log('  4. Adicionar secret GA_MEASUREMENT_ID no repositório');
console.log('  5. Validar deploy em:');
console.log('     - https://search.google.com/test/rich-results');
console.log('     - https://validator.schema.org/');
console.log('     - https://pagespeed.web.dev/');