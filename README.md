# Site Adna Jaqueline — Gestão Educacional

Site profissional construído com Next.js 14, Tailwind CSS e TypeScript.

---

## Como rodar localmente

### 1. Pré-requisitos
- Node.js 18 ou superior
- npm ou yarn

### 2. Instalar dependências
```bash
cd adna-jaqueline-site
npm install
```

### 3. Configurar variáveis de ambiente
```bash
cp .env.example .env.local
# Edite o .env.local com seus valores reais
```

### 4. Rodar em desenvolvimento
```bash
npm run dev
```
Abra http://localhost:3000

### 5. Build para produção
```bash
npm run build
npm start
```

---

## Estrutura do projeto

```
src/
├── app/                        # App Router (Next.js 14)
│   ├── layout.tsx              # Layout raiz (Header + Footer)
│   ├── page.tsx                # Home
│   ├── sobre/page.tsx          # Sobre
│   ├── mentoria/
│   │   └── individual/page.tsx # Landing page — Mentoria Individual
│   ├── consultoria/page.tsx    # Landing page — Consultoria
│   ├── blog/page.tsx           # Blog
│   ├── gratuitos/page.tsx      # Materiais Gratuitos
│   └── contato/page.tsx        # Contato
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Navbar sticky com dropdown
│   │   └── Footer.tsx          # Footer com newsletter
│   ├── LeadMagnetForm.tsx      # Formulário de captação de leads
│   └── ContactForm.tsx         # Formulário de contato
└── lib/
    └── utils.ts                # Utilitários (cn)
```

---

## Personalização essencial

### 1. Fotos
Adicione suas fotos em `/public/`:
- `foto-adna.jpg` — foto hero (recomendado: 760×960px)
- `adna-sobre.jpg` — foto página Sobre (800×1000px)
- `adna-og.jpg` — imagem Open Graph para redes sociais (1200×630px)

### 2. Textos
Os textos estão diretamente nas páginas em `src/app/`. Edite:
- Números de impacto no Hero (`page.tsx` — seção `AboutPreview`)
- Depoimentos (substitua pelos reais quando tiver)
- Dados de contato no `Footer.tsx` e `contato/page.tsx`

### 3. Redes sociais
Atualize os links em:
- `src/components/layout/Footer.tsx` (array `social`)
- `src/app/contato/page.tsx` (seção de redes)

### 4. E-mail de contato
No `.env.local`, configure o `CONTACT_EMAIL` com seu email real.

### 5. Integração com MailerLite (newsletter)
Configure `MAILERLITE_API_KEY` e `MAILERLITE_GROUP_ID` no `.env.local`.

---

## Deploy na Vercel (recomendado)

### Opção 1 — Via GitHub (recomendado)
1. Suba o projeto no GitHub
2. Acesse vercel.com e conecte seu repositório
3. A Vercel detecta Next.js automaticamente
4. Configure as variáveis de ambiente no painel da Vercel
5. Deploy automático a cada push

### Opção 2 — Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## Domínio personalizado
1. Compre o domínio `adnajaqueline.com.br` no Registro.br
2. No painel da Vercel, vá em Settings → Domains
3. Adicione o domínio e siga as instruções de DNS
4. Atualize `NEXT_PUBLIC_SITE_URL` no `.env` da Vercel

---

## Próximos passos recomendados

- [ ] Adicionar fotos profissionais reais
- [ ] Substituir depoimentos pelos reais
- [ ] Integrar MailerLite para captação de leads
- [ ] Configurar Google Analytics 4
- [ ] Criar rota `/api/contact` para o formulário de contato
- [ ] Adicionar página `/mentoria/coordenadores`
- [ ] Adicionar página `/formacao`
- [ ] Adicionar página `/eventos`
- [ ] Criar primeiros artigos reais no blog
- [ ] Configurar domínio na Vercel

---

## Stack utilizada
- **Framework:** Next.js 14 (App Router)
- **Estilização:** Tailwind CSS 3.4
- **Linguagem:** TypeScript 5
- **Ícones:** Lucide React
- **Animações:** CSS (Tailwind keyframes)
- **Deploy:** Vercel
- **Fontes:** Playfair Display + Plus Jakarta Sans (Google Fonts)
