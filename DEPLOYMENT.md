# 🚀 Deployment Guide - EcoTrack Dashboard

## Pre-deployment Checklist

- [ ] All tests pass (`npm run build`)
- [ ] Environment variables configured
- [ ] API keys obtained and tested
- [ ] Git repository initialized
- [ ] README.md updated with project URL

## Deployment Options

### Option 1: Vercel (Recommended) ⚡

**Why Vercel?**
- Optimized for Next.js
- Zero configuration
- Automatic SSL
- Global CDN
- Free tier available

**Steps:**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - EcoTrack Dashboard"
   git branch -M main
   git remote add origin https://github.com/yourusername/ecotrack.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project:
     - Framework Preset: **Next.js**
     - Build Command: `npm run build`
     - Output Directory: `.next`

3. **Add Environment Variables**

   In Vercel dashboard → Project Settings → Environment Variables:

   ```
   NEXT_PUBLIC_WAQI_API_KEY=your_waqi_key
   NEXT_PUBLIC_CO2_SIGNAL_API_KEY=your_co2signal_key
   NEXT_PUBLIC_NASA_FIRMS_API_KEY=your_nasa_firms_key
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site is live! 🎉

**Automatic Deployments:**
- Every push to `main` triggers a deployment
- Pull requests get preview deployments
- Rollback to any previous deployment instantly

### Option 2: Netlify 🌐

**Steps:**

1. **Install Netlify CLI** (optional)
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Deploy via Netlify CLI**
   ```bash
   netlify deploy --prod
   ```

   Or connect via Netlify Dashboard:
   - Visit [netlify.com](https://netlify.com)
   - Import from Git
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`

4. **Add Environment Variables**
   Settings → Build & Deploy → Environment Variables

### Option 3: Docker 🐳

**Create Dockerfile:**

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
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

**Build and Run:**
```bash
# Build Docker image
docker build -t ecotrack .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_WAQI_API_KEY=your_key \
  -e NEXT_PUBLIC_CO2_SIGNAL_API_KEY=your_key \
  -e NEXT_PUBLIC_NASA_FIRMS_API_KEY=your_key \
  ecotrack
```

**Docker Compose:**

```yaml
# docker-compose.yml
version: '3.8'
services:
  ecotrack:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env.local
    restart: unless-stopped
```

Run: `docker-compose up -d`

### Option 4: AWS Amplify 📦

**Steps:**

1. **Push to Git** (GitHub, GitLab, Bitbucket)

2. **AWS Amplify Console**
   - Visit [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Connect your Git provider

3. **Configure Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

4. **Add Environment Variables**
   App settings → Environment variables

5. **Deploy**

### Option 5: DigitalOcean App Platform 🌊

**Steps:**

1. **Push to GitHub**

2. **DigitalOcean Console**
   - Visit [cloud.digitalocean.com/apps](https://cloud.digitalocean.com/apps)
   - Click "Create App"
   - Connect GitHub repository

3. **Configure App**
   - Type: **Web Service**
   - Build Command: `npm run build`
   - Run Command: `npm start`
   - HTTP Port: `3000`

4. **Add Environment Variables**

5. **Deploy** (starts at $5/month)

## Post-Deployment

### Performance Optimization

1. **Enable Analytics**
   ```bash
   # Add to next.config.js
   module.exports = {
     // ... existing config
     experimental: {
       optimizeCss: true,
     },
   }
   ```

2. **Configure CDN Caching**
   - Vercel: Automatic
   - Others: Configure headers in `next.config.js`

3. **Add Monitoring**
   - [Vercel Analytics](https://vercel.com/analytics)
   - [Sentry](https://sentry.io/) for error tracking
   - [Google Analytics](https://analytics.google.com/)

### Security Headers

Add to `next.config.js`:

```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          }
        ]
      }
    ]
  }
}
```

### Custom Domain

**Vercel:**
1. Domains → Add Domain
2. Configure DNS records (automatic)

**Netlify:**
1. Domain settings → Add custom domain
2. Update nameservers

### SSL Certificate

All platforms provide **automatic SSL** via Let's Encrypt!

## Monitoring & Maintenance

### Health Checks

Create a health check endpoint:

```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
}
```

### API Rate Limiting

Monitor your API usage:
- WAQI: Check dashboard at aqicn.org
- CO2 Signal: Monitor via email alerts
- NASA FIRMS: No limits on free tier

### Automated Deployments

**GitHub Actions** (optional):

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - run: npm run lint
```

## Rollback Plan

### Vercel
- Deployments → Previous deployment → "Promote to Production"

### Netlify
- Deploys → Previous deploy → "Publish deploy"

### Docker
```bash
# Tag versions
docker tag ecotrack:latest ecotrack:v1.0.0

# Rollback
docker run ecotrack:v1.0.0
```

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Restart deployment after adding variables
- Check for typos in variable names

### Performance Issues

- Enable Next.js Image Optimization
- Implement lazy loading for heavy components
- Use React Query caching effectively
- Consider implementing service workers

## Cost Estimates

| Platform | Free Tier | Paid Tier |
|----------|-----------|-----------|
| **Vercel** | 100GB bandwidth/month | $20/month (Pro) |
| **Netlify** | 100GB bandwidth/month | $19/month (Pro) |
| **AWS Amplify** | 15GB bandwidth/month | Pay-as-you-go |
| **DigitalOcean** | No free tier | $5/month (Basic) |

## Support & Help

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Community**: GitHub Discussions

---

**Ready to deploy? Choose your platform and go live! 🚀**
