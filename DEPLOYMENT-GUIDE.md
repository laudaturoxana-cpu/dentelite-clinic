# 🚀 Ghid de deployment - DentElite Clinic Website

## 📋 Cuprins

1. [Opțiuni de deployment](#opțiuni-de-deployment)
2. [Conectare domeniu custom](#conectare-domeniu-custom)
3. [Livrare către client](#livrare-către-client)
4. [Costuri estimate](#costuri-estimate)
5. [Recomandări](#recomandări)

---

## 🌐 Opțiuni de deployment

### ⭐ **Opțiunea 1: Vercel (RECOMANDAT)**

**De ce Vercel?**
- ✅ Gratuit pentru proiecte comerciale
- ✅ Creat de echipa Next.js - optimizare perfectă
- ✅ SSL gratuit automat
- ✅ CDN global super rapid
- ✅ Deploy automat la fiecare commit GitHub
- ✅ Preview URLs pentru fiecare branch
- ✅ Domeniu custom gratuit inclus
- ✅ Analytics inclus
- ✅ Zero configurare

**Cum faci deployment pe Vercel:**

#### Varianta A - Cu GitHub (Recomandat)

1. **Creează cont gratuit**: [vercel.com](https://vercel.com)
2. **Conectează GitHub**
3. **Import repository** (sau creează unul nou)
4. **Push codul**:
   ```bash
   cd /Users/roxanalaudatu/dentelite-clinic
   git init
   git add .
   git commit -m "Initial commit - DentElite Clinic"

   # Creează repo pe GitHub, apoi:
   git remote add origin https://github.com/[username]/dentelite-clinic.git
   git push -u origin main
   ```
5. **În Vercel**: New Project → Import din GitHub
6. **Vercel detectează automat Next.js** și face deploy
7. **Gata!** Primești URL: `dentelite-clinic.vercel.app`

#### Varianta B - Cu Vercel CLI

```bash
# Instalează Vercel CLI global
npm install -g vercel

# Din folderul proiectului
cd /Users/roxanalaudatu/dentelite-clinic

# Deploy (prima dată îți cere login)
vercel

# Pentru production
vercel --prod
```

**Conectare domeniu custom pe Vercel:**

1. Du-te în **Project Settings** → **Domains**
2. Adaugă domeniul (ex: `denteliteclinic.ro`)
3. Vercel îți dă DNS records:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. Configurezi aceste DNS-uri la provider-ul de domenii
5. Aștepți 5-60 minute pentru propagare
6. **SSL se configurează automat!**

---

### 🔷 **Opțiunea 2: Netlify**

Similar cu Vercel, tot gratuit și simplu:

1. **Cont gratuit**: [netlify.com](https://netlify.com)
2. **Conectează GitHub repo**
3. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. **Deploy automat**

**DNS pentru domeniu custom:**
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: [site-name].netlify.app
```

---

### 🏢 **Opțiunea 3: Hosting tradițional (cPanel, Hostinger, etc.)**

Dacă clientul are deja hosting tradițional:

**Pasul 1 - Build pentru producție:**

```bash
cd /Users/roxanalaudatu/dentelite-clinic

# Instalează dependențele
npm install

# Build
npm run build

# Start server
npm start
```

**Pasul 2 - Configurare server:**

Ai nevoie de:
- Node.js 18+ instalat pe server
- PM2 pentru a ține aplicația running

```bash
# Pe server:
npm install -g pm2

# Pornește aplicația
pm2 start npm --name "dentelite" -- start

# Salvează pentru restart automat
pm2 save
pm2 startup
```

**Pasul 3 - Nginx reverse proxy:**

Configurare Nginx pentru domeniu:

```nginx
server {
    listen 80;
    server_name denteliteclinic.ro www.denteliteclinic.ro;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Nota:** Această opțiune e mai complexă și necesită cunoștințe server.

---

### 🐳 **Opțiunea 4: Docker (Pentru clienți enterprise)**

Creează Dockerfile:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

Deploy pe:
- AWS ECS
- Google Cloud Run
- DigitalOcean App Platform
- Azure Container Apps

---

## 🌍 Conectare domeniu custom

### Unde poate clientul să cumpere domeniu?

#### România:
- **RotLD** - rotld.ro (oficial .ro)
- **Hostinger** - hostinger.ro
- **gazduire.ro**
- **westhost.ro**

**Preț domeniu .ro**: 40-60 lei/an

#### Internațional:
- **Namecheap** - namecheap.com (recomandat)
- **Google Domains** - domains.google
- **Cloudflare** - cloudflare.com/products/registrar

**Preț domeniu .com**: $10-15/an

---

### Cum configurezi DNS-ul?

#### Pentru Vercel:

1. **Cumpără domeniul** (ex: `denteliteclinic.ro`)
2. **Du-te la provider** → DNS Management
3. **Adaugă aceste records**:

```
Type: A
Name: @
Value: 76.76.21.21
TTL: Auto

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: Auto
```

4. **În Vercel**: Settings → Domains → Add `denteliteclinic.ro`
5. **Aștepți 5-60 minute** pentru propagare DNS
6. **SSL se configurează automat!**

#### Pentru Netlify:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: [site-name].netlify.app
```

#### Pentru Cloudflare (recomandat pentru securitate extra):

1. **Transfer DNS-ul la Cloudflare** (gratuit)
2. **Proxy prin Cloudflare**: protecție DDoS, cache, CDN
3. **Conectează cu Vercel/Netlify** prin CNAME

---

## 📦 Livrare către client

### **Opțiunea A: GitHub Repository (Recomandat)**

**Avantaje:**
- ✅ Control versiune
- ✅ Backup automat
- ✅ Deployment automat
- ✅ Colaborare ușoară
- ✅ Profesional

**Pași:**

1. **Creează repository privat** pe GitHub
2. **Push codul**:
   ```bash
   cd /Users/roxanalaudatu/dentelite-clinic
   git init
   git add .
   git commit -m "DentElite Clinic - Website complet"
   git branch -M main
   git remote add origin https://github.com/[username]/dentelite-clinic.git
   git push -u origin main
   ```
3. **Opțiuni pentru client**:
   - **A) Dai acces read/write** - clientul poate vedea și edita
   - **B) Transfer ownership** - devine al clientului complet
   - **C) Păstrezi ownership** - oferi servicii maintenance

---

### **Opțiunea B: Arhivă ZIP/TAR**

Pentru clienți care vor doar fișierele:

```bash
# Creează arhivă (fără node_modules și .next)
cd /Users/roxanalaudatu
tar -czf dentelite-clinic-delivery.tar.gz \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='.git' \
  dentelite-clinic/

# Sau ZIP:
zip -r dentelite-clinic-delivery.zip dentelite-clinic/ \
  -x "*/node_modules/*" "*.next/*" "*.git/*"
```

**Include și un README pentru client:**

```markdown
# Instalare și Rulare

## Cerințe:
- Node.js 18 sau mai nou (descarcă de la nodejs.org)

## Pași:

1. Dezarhivează fișierele
2. Deschide terminal în folderul proiectului
3. Rulează:
   ```
   npm install
   npm run build
   npm start
   ```
4. Deschide browserul la http://localhost:3000

Pentru deployment live, vezi DEPLOYMENT-GUIDE.md
```

---

### **Opțiunea C: Acces Vercel/Netlify**

1. **Deploy pe Vercel** cu contul tău
2. **Adaugă clientul ca Team Member**
3. **Transfer ownership** (opțional):
   - Settings → Transfer Project
   - Clientul preia controlul complet

---

## 💰 Costuri estimate

### Pentru hosting și domeniu:

| Serviciu | Cost | Recomandat |
|----------|------|------------|
| **Domeniu .ro** | 40-60 lei/an | RotLD, Hostinger |
| **Domeniu .com** | $10-15/an | Namecheap |
| **Vercel Hosting** | GRATUIT | ⭐ DA |
| **Netlify Hosting** | GRATUIT | DA |
| **Email profesional** | 5-10€/lună | Google Workspace, Hostinger |
| **SSL Certificate** | GRATUIT (inclus) | Auto pe Vercel/Netlify |

### Servicii opționale:

| Serviciu | Cost | Când e necesar |
|----------|------|----------------|
| **Cloudflare Pro** | $20/lună | Pentru protecție DDoS avansată |
| **Analytics** | Gratuit | Inclus în Vercel |
| **Backup automat** | Gratuit | GitHub inclus |
| **CDN Global** | Gratuit | Inclus în Vercel/Netlify |

**Cost total anual minim: 40-60 lei** (doar domeniul!)

---

## 🎯 Recomandări pentru clinica dentară

### Setup recomandat:

1. **Hosting**: Vercel (gratuit, rapid, profesional)
2. **Domeniu**: `denteliteclinic.ro` sau `dentelite.ro`
3. **Email**: `contact@denteliteclinic.ro`, `programari@denteliteclinic.ro`
4. **DNS**: Cloudflare (gratuit, securitate extra)
5. **Analytics**: Vercel Analytics (gratuit) + Google Analytics
6. **Backup**: GitHub (automat)

### Flow complet:

```
Client cumpără domeniu (denteliteclinic.ro)
        ↓
Tu deploy pe Vercel (gratuit)
        ↓
Configurezi DNS (5 minute)
        ↓
SSL automat activat (10 minute)
        ↓
Website LIVE! 🎉
```

---

## 📧 Email profesional pentru clinică

### Opțiuni:

**1. Google Workspace (recomandat)**
- Cost: 5-6€/user/lună
- Include: Gmail profesional, Drive, Calendar, Meet
- Email: `contact@denteliteclinic.ro`

**2. Hostinger Email**
- Cost: 1€/lună
- Basic, suficient pentru clinică mică

**3. Cloudflare Email Routing (gratuit)**
- Forward email către Gmail personal
- Gratuit, dar nu poți trimite cu domeniul

---

## 🔧 Maintenance și updates

### Ce servicii poți oferi clientului:

**Pachet Basic** (200-300 lei/lună):
- Updates conținut (texte, prețuri)
- Actualizare poze
- Răspuns tehnic la probleme
- Backup și securitate

**Pachet Premium** (500-800 lei/lună):
- Tot din Basic +
- Optimizare SEO lunară
- Rapoarte Analytics
- Modificări design minor
- Integrări noi (booking, CRM)

**Pachet Enterprise** (1000+ lei/lună):
- Tot din Premium +
- Dezvoltare funcționalități noi
- A/B testing
- Optimizare conversii
- Consultanță marketing digital

---

## 📞 Checklist final înainte de livrare

- [ ] Website funcționează perfect local
- [ ] Toate link-urile funcționează
- [ ] WhatsApp button merge cu numărul corect
- [ ] Formulare de contact funcționează
- [ ] Responsive pe mobile, tablet, desktop
- [ ] Texte verificate (fără greșeli)
- [ ] SEO meta tags configurate
- [ ] Favicon adăugat
- [ ] Google Analytics (opțional)
- [ ] SSL activat
- [ ] DNS propagat complet
- [ ] Email profesional configurat
- [ ] Backup făcut
- [ ] Documentație livrată clientului

---

## 🎓 Resurse utile

- **Vercel Docs**: vercel.com/docs
- **Next.js Docs**: nextjs.org/docs
- **DNS Checker**: dnschecker.org
- **SSL Checker**: ssllabs.com/ssltest
- **Speed Test**: pagespeed.web.dev

---

## 💡 Sfaturi pro

1. **Întotdeauna folosește GitHub** - e backup-ul tău și versioning
2. **Deploy pe Vercel/Netlify** - nu complica cu hosting tradițional
3. **SSL e obligatoriu** - Vercel/Netlify îl dau automat
4. **Cloudflare e extra layer** - protecție și cache gratuit
5. **Testează pe mobile** - majoritatea pacienților caută pe telefon
6. **Google My Business** - mai important ca website-ul pentru local SEO
7. **Integrează cu WhatsApp Business** - pacienții preferă mesaje

---

**Website creat de Roxana Lăudatu**
Contact: [calendly.com/laudatu-roxana/30min](https://calendly.com/laudatu-roxana/30min)
