# Pythagora — Numerologia Pitagórica

Consulta de numerologia pitagórica clássica baseada no nome completo e na data de nascimento.  
Single-page app, zero dependências, funciona offline como PWA.

---

## Funcionalidades

- **7 cálculos numerológicos**: Motivação (alma), Impressão (persona), Expressão (nome completo), Caminho de Vida, Número do Dia, Número da Atitude e Número do Poder
- **Números Mestres**: 11, 22 e 33 preservados e destacados com badge dourado
- **Números Kármicos**: 13, 14, 16 e 19 detectados antes da redução, com textos dedicados
- **Textos completos** baseados em Balliett (1908), Campbell (1931), Sepharial (1913) e Kozminsky (1912)
- **Bilíngue**: PT 🇧🇷 / EN 🇬🇧, com detecção automática via `navigator.language`
- **Dark / Light theme** com toggle e persistência via localStorage
- **PWA**: instalável, funciona offline, ícone na tela inicial

---

## Estrutura do Repositório

```
/
├── index.html       ← App completo (single file)
├── manifest.json    ← PWA manifest
├── sw.js            ← Service Worker (cache-first)
├── icon-192.png     ← Ícone PWA 192×192
├── icon-512.png     ← Ícone PWA 512×512
├── icon.svg         ← Fonte vetorial dos ícones
├── og-image.png     ← Preview para redes sociais (1200×630) ← adicionar manualmente
└── README.md
```

---

## Deploy

### Cloudflare Pages (recomendado)
1. Fork ou push deste repo no GitHub/GitLab
2. Cloudflare Pages → Create project → conectar repositório
3. Build command: *(vazio)*  
   Output directory: `/` (raiz)
4. Deploy — pronto

### GitHub Pages
```bash
git init
git add .
git commit -m "init: Pythagora v1"
git branch -M main
git remote add origin https://github.com/SEU_USER/pythagora.git
git push -u origin main
```
Ativar em: Settings → Pages → Branch: `main` / Folder: `/ (root)`

### Netlify / Vercel
Arraste a pasta para o painel de deploy — funciona sem configuração.

---

## Atualizar Cache do Service Worker

Ao publicar uma nova versão, atualize o número do cache em `sw.js`:

```js
var CACHE_NAME = 'pythagora-v2'; // ← incrementar a cada release
```

---

## OG Image

O arquivo `og-image.png` (1200×630px) é referenciado nas meta tags mas precisa ser criado manualmente.  
Sugestão: fundo escuro `#080810`, símbolo Ψ em violeta `#a97dd4`, nome **Pythagora** em IBM Plex Serif.

---

## Créditos

Feito com ❤️ por **SOLLUN**  
Textos baseados em literatura clássica livre de copyright:
- L. Dow Balliett — *The Philosophy of Numbers* (1908)
- Florence Campbell — *Your Days are Numbered* (1931)
- Sepharial — *The Kabala of Numbers* (1913)
- Isidore Kozminsky — *Numbers, their Meaning and Magic* (1912)

---

## Roadmap

- [ ] Mapa numerológico visual (diagrama)  
- [ ] Export PDF do mapa completo  
- [ ] Numerologia chinesa (capítulo separado)  
- [ ] Versão paga com interpretações personalizadas via IA  
- [ ] Terceiro idioma (ES / FR)
