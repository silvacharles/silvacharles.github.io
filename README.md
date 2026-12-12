# Charles Silva | Personal Website

![Website](https://img.shields.io/badge/Website-GitHub%20Pages-222222?logo=github)
![Astro](https://img.shields.io/badge/Astro-5.0-FF5D01?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)
![Status](https://img.shields.io/badge/Status-Online-brightgreen)

Repositório do meu site pessoal, desenvolvido com **Astro 5** e hospedado gratuitamente através do **GitHub Pages**.

O projeto apresenta minha trajetória profissional, áreas de atuação, serviços e canais de contato, funcionando como um cartão de visitas digital e portfólio profissional moderno.

🌐 **Acesse o site:** https://silvacharles.github.io/

---

## Sobre o projeto

O site foi desenvolvido para centralizar minha presença profissional na internet, apresentando minhas experiências e competências nas áreas de Tecnologia da Informação, infraestrutura de redes, design gráfico e marketing digital.

A página também conecta minha atuação profissional à **RootSys Consultoria**, empresa especializada em soluções de TI para empresas.

### Principais características

- ⚡ **Performance extrema** - Astro com island architecture, zero JS por padrão
- 🎨 **Design moderno** - Tema escuro/claro automático, animações suaves
- 📱 **Totalmente responsivo** - Mobile-first, funciona em qualquer dispositivo
- 🔍 **SEO completo** - Meta tags, Open Graph, Twitter Cards, JSON-LD Schema
- 📊 **Schema.org markup** - Organization, Person, WebSite, Service, BreadcrumbList
- 📈 **Analytics pronto** - Google Analytics 4 integrado
- 🗺️ **Sitemap automático** - Geração automática de sitemap.xml
- 🤖 **Robots.txt** - Configuração otimizada para crawlers
- ♿ **Acessibilidade** - Semântica HTML5, ARIA labels, foco visível
- 🌙 **Tema automático** - Respeita preferência do sistema (light/dark)

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| **Astro 5** | Framework principal (island architecture) |
| **TypeScript** | Tipagem estática e segurança |
| **CSS Variables** | Design system com temas light/dark |
| **Inter + Space Grotesk** | Tipografia via Google Fonts |
| **Google Analytics 4** | Monitoramento de acessos |
| **@astrojs/sitemap** | Geração automática de sitemap |
| **astro-robots-txt** | Geração automática de robots.txt |
| **GitHub Pages** | Hospedagem e publicação |

## Estrutura do projeto

```
src/
├── components/       # Componentes reutilizáveis
│   ├── Header.astro     # Cabeçalho com navegação responsiva
│   ├── Hero.astro       # Seção principal com stats e background animado
│   ├── About.astro      # Sobre mim com skills
│   ├── Services.astro   # Cards de serviços
│   ├── CTA.astro        # Call to action com contato
│   ├── Footer.astro     # Rodapé com links
│   └── Icon.astro       # Sistema de ícones SVG inline
├── layouts/
│   └── BaseLayout.astro # Layout base com SEO completo
├── pages/
│   ├── index.astro      # Página principal
│   ├── 404.astro        # Página de erro 404
│   ├── blog/
│   │   └── index.astro  # Redirect para blog.rootsys.com.br
│   └── ip/
│       └── index.astro  # Ferramenta de diagnóstico de IP
├── data/
│   └── site.ts          # Configuração centralizada do site
└── styles/
    └── global.css       # Estilos globais (se necessário)
```

## SEO e Schema.org

O projeto implementa SEO completo seguindo as melhores práticas:

### Meta Tags Implementadas
- Title, Description, Keywords otimizados
- Open Graph (Facebook, LinkedIn)
- Twitter Cards (Large Image)
- Canonical URLs
- Robots meta tags
- Theme-color para mobile

### JSON-LD Schema Markup
- **Organization** - RootSys Consultoria
- **Person** - Charles Silva
- **WebSite** - Site principal com SearchAction
- **Service** - Catálogo de serviços com OfferCatalog
- **BreadcrumbList** - Navegação estruturada

### Validação
- ✅ Google Rich Results Test
- ✅ Schema.org Validator
- ✅ Lighthouse SEO 100/100

## Scripts disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de dev em localhost:4321

# Build de produção
npm run build        # Gera build otimizado em ./dist

# Preview local do build
npm run preview      # Serve o build de produção localmente

# Qualidade de código
npm run lint         # ESLint
npm run format       # Prettier
```

## Configuração

### Variáveis de ambiente
Crie um arquivo `.env` na raiz (opcional):

```env
PUBLIC_GA_ID=G-XXXXXXXXXX  # Google Analytics Measurement ID
PUBLIC_SITE_URL=https://silvacharles.github.io
```

### Personalização
Edite `src/data/site.ts` para alterar:
- Informações pessoais e profissionais
- Serviços oferecidos
- Links sociais
- Estatísticas
- Configurações de SEO

### Cores e tema
As variáveis CSS estão em `src/layouts/BaseLayout.astro` no bloco `:root`:

```css
:root {
  --bg-primary: #0a0a0a;
  --bg-secondary: #111111;
  --bg-card: #1a1a1a;
  --text-primary: #ededed;
  --text-secondary: #a1a1a1;
  --accent: #10b981;
  --accent-hover: #059669;
  /* ... mais variáveis */
}
```

## Deploy no GitHub Pages

O deploy é automático via GitHub Actions (configure o workflow em `.github/workflows/deploy.yml`):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main, master]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Ou use o script simples:

```bash
npm run build
npx gh-pages -d dist
```

## Performance

- **Lighthouse Performance**: 95-100/100
- **Core Web Vitals**: Todos no verde
- **Tamanho do bundle JS**: ~0KB (zero JS por padrão)
- **First Contentful Paint**: < 1s
- **Largest Contentful Paint**: < 2.5s

## Acessibilidade

- HTML5 semântico
- ARIA labels e roles apropriados
- Contraste de cores WCAG AA
- Navegação por teclado completa
- Foco visível em todos os elementos interativos
- Reduz movimento respeita `prefers-reduced-motion`
- Textos alternativos em imagens/ícones

## Licença

Este repositório contém um projeto pessoal e profissional de apresentação.

Os direitos sobre os elementos de identidade visual, textos e materiais próprios são reservados ao respectivo autor.

O uso, reprodução ou redistribuição dos materiais deve respeitar os direitos de seus respectivos proprietários.

---

**Desenvolvido por Charles Silva**

*Transformando ideias em soluções digitais.*