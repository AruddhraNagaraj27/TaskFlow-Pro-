# 🚀 TaskFlow Pro - Deployment Guide

This guide covers deploying TaskFlow Pro to production environments.

## Table of Contents
- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Heroku Deployment](#heroku-deployment)
- [Vercel Deployment](#vercel-deployment)
- [Railway Deployment](#railway-deployment)
- [Self-Hosted Deployment](#self-hosted-deployment)
- [Environment Variables](#environment-variables)
- [Monitoring & Maintenance](#monitoring--maintenance)

---

## Pre-Deployment Checklist

### Security
- [ ] Change JWT_SECRET to a secure random string
- [ ] Enable HTTPS on production
- [ ] Configure CORS properly
- [ ] Remove debug logging from production
- [ ] Use strong database passwords
- [ ] Configure firewall rules
- [ ] Set up SSL certificates

### Performance
- [ ] Build frontend for production
- [ ] Enable caching headers
- [ ] Configure CDN if needed
- [ ] Set up database backups
- [ ] Configure monitoring/alerts
- [ ] Load test the application
- [ ] Review and optimize database queries

### Code Quality
- [ ] Run tests
- [ ] Check for console.logs
- [ ] Verify error handling
- [ ] Review environment variables
- [ ] Update README with production URLs
- [ ] Create database backup strategy

---

## Heroku Deployment

### Deploy Backend to Heroku

#### Step 1: Install Heroku CLI
```bash
# Windows
choco install heroku-cli

# macOS
brew install heroku/brew/heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

#### Step 2: Login to Heroku
```bash
heroku login
```

#### Step 3: Create Heroku App
```bash
cd server
heroku create taskflow-pro-api
```

#### Step 4: Add PostgreSQL Database
```bash
heroku addons:create heroku-postgresql:standard-0 -a taskflow-pro-api
```

#### Step 5: Set Environment Variables
```bash
heroku config:set \
  NODE_ENV=production \
  JWT_SECRET="generate-a-random-secure-string-here" \
  CLIENT_URL="https://taskflow-pro.vercel.app" \
  -a taskflow-pro-api
```

#### Step 6: Configure Procfile
Create `server/Procfile`:
```
release: npx prisma migrate deploy
web: npm start
```

#### Step 7: Update package.json Scripts
```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  }
}
```

#### Step 8: Deploy
```bash
git push heroku main
```

#### Step 9: View Logs
```bash
heroku logs --tail -a taskflow-pro-api
```

### Deploy Frontend to Heroku (Alternative)

```bash
cd client
heroku create taskflow-pro-web
npm run build
git push heroku main
```

---

## Vercel Deployment

### Deploy Frontend to Vercel

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```

#### Step 3: Deploy Frontend
```bash
cd client
vercel --prod
```

#### Step 4: Configure Environment
In Vercel dashboard > Project Settings > Environment Variables:
```
VITE_API_URL=https://taskflow-pro-api.herokuapp.com/api/v1
```

#### Step 5: Deploy
```bash
vercel --prod
```

---

## Railway Deployment

### Deploy Complete Stack to Railway

#### Step 1: Create Railway Account
Visit https://railway.app

#### Step 2: Create New Project
- Go to Dashboard
- Click "New Project"
- Connect GitHub repository

#### Step 3: Add PostgreSQL Service
- Click "Add Service"
- Select "PostgreSQL"
- Railway will create database automatically

#### Step 4: Deploy Backend
```bash
# In Railway dashboard, link your server folder
# Configure variables:
NODE_ENV=production
JWT_SECRET=your-secret-key
DATABASE_URL=provided-by-railway
CLIENT_URL=https://your-frontend-url
```

#### Step 5: Deploy Frontend
```bash
# Link client folder
# Build command: npm run build
# Start command: npm run dev
```

---

## Self-Hosted Deployment

### Using DigitalOcean/AWS/VPS

#### Step 1: Setup Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install PM2 (process manager)
sudo npm install -g pm2
```

#### Step 2: Clone Repository
```bash
cd /var/www
sudo git clone <repository-url>
cd TaskFlow-Pro
```

#### Step 3: Setup Backend
```bash
cd server
npm install
npm run build  # if you have a build step

# Create production .env
sudo nano .env
```

Add:
```
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:password@localhost/taskflow_db
JWT_SECRET=your-production-secret
CLIENT_URL=https://yourdomain.com
```

#### Step 4: Start Backend with PM2
```bash
pm2 start "npm start" --name "taskflow-api"
pm2 startup
pm2 save
```

#### Step 5: Setup Frontend
```bash
cd ../client
npm install
npm run build
```

#### Step 6: Configure Nginx
Create `/etc/nginx/sites-available/taskflow`:
```nginx
# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/TaskFlow-Pro/client/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### Step 7: Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/taskflow /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 8: Setup SSL with Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo certbot --nginx -d api.yourdomain.com
```

---

## Environment Variables

### Backend Production Variables
```bash
# Required
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://user:password@host:5432/dbname
JWT_SECRET=generate-a-64-character-random-string

# Optional
CLIENT_URL=https://yourdomain.com
LOG_LEVEL=info
```

### Frontend Production Variables
```bash
VITE_API_URL=https://api.yourdomain.com/api/v1
```

### Generate Secure JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Database Migrations in Production

### Automatic Migrations (Recommended)
In `server/Procfile`:
```
release: npx prisma migrate deploy
web: npm start
```

### Manual Migrations
```bash
npx prisma migrate deploy --skip-seed
```

### Backup Before Migration
```bash
# PostgreSQL backup
pg_dump -U postgres taskflow_db > backup.sql

# Upload backup somewhere safe
```

---

## Monitoring & Maintenance

### Application Health Checks
```bash
# Check if API is responding
curl https://api.yourdomain.com/api/v1/health

# Check database connection
psql $DATABASE_URL -c "SELECT 1;"
```

### View Logs

#### Heroku
```bash
heroku logs --tail -a taskflow-pro-api
```

#### PM2
```bash
pm2 logs taskflow-api
pm2 logs --lines 100  # Last 100 lines
```

#### Nginx
```bash
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

### Performance Monitoring

```bash
# Node.js memory usage
pm2 monit

# System resources
htop

# Database connections
psql $DATABASE_URL -c "SELECT count(*) as connections FROM pg_stat_activity;"
```

### Database Maintenance

```bash
# Backup database
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Analyze query performance
psql $DATABASE_URL -c "ANALYZE;"

# Vacuum (cleanup)
psql $DATABASE_URL -c "VACUUM ANALYZE;"
```

### SSL Certificate Renewal

```bash
# Automatic renewal (Let's Encrypt)
sudo certbot renew --dry-run  # Test
sudo certbot renew             # Actual renewal
```

---

## Troubleshooting Deployment

### Common Issues

#### 502 Bad Gateway
```bash
# Check if backend is running
pm2 status

# Check logs
pm2 logs taskflow-api

# Restart backend
pm2 restart taskflow-api
```

#### Database Connection Failed
```bash
# Verify connection string
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1;"

# Check credentials
psql -U postgres -h localhost -d taskflow_db -c "SELECT 1;"
```

#### High Memory Usage
```bash
# Check processes
pm2 monit

# Increase heap size
NODE_OPTIONS=--max-old-space-size=1024 pm2 start ...

# Restart
pm2 restart all
```

#### Slow Database Queries
```bash
# Enable slow query logging
psql $DATABASE_URL << EOF
SET log_min_duration_statement = 1000;  -- Log queries > 1 second
EOF

# Check logs
tail -f /var/log/postgresql/postgresql.log
```

---

## Rollback Procedure

### Git Rollback
```bash
# Find previous commit
git log --oneline

# Rollback to specific commit
git revert <commit-hash>
git push
```

### Database Rollback
```bash
# Restore from backup
psql $DATABASE_URL < backup.sql

# Or use Prisma
npx prisma migrate resolve --rolled-back <migration_name>
npx prisma migrate deploy
```

---

## Performance Optimization

### Frontend
```bash
# Build with optimizations
npm run build

# Check bundle size
npm run build -- --analyze
```

### Backend
```bash
# Enable caching
REDIS_URL=redis://localhost:6379

# Use connection pooling
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require&connection_limit=10"
```

### Database
```sql
-- Create indexes
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
```

---

## Disaster Recovery Plan

1. **Daily Backups**
   ```bash
   # Automated backup script
   pg_dump $DATABASE_URL | gzip > backups/backup-$(date +%Y%m%d-%H%M%S).sql.gz
   ```

2. **Test Backups**
   - Monthly restore from backup
   - Verify data integrity

3. **Monitoring**
   - Set up alerts for errors
   - Monitor disk space
   - Track response times

4. **Documentation**
   - Keep deployment notes
   - Document custom configurations
   - Maintain password manager

---

## Success Indicators ✅

Once deployed:
- [ ] Frontend loads without errors
- [ ] Can login with demo credentials
- [ ] Can create/update/delete tasks
- [ ] API responds to requests
- [ ] Database is backing up
- [ ] Monitoring is active
- [ ] SSL certificate is valid
- [ ] Response time < 500ms
- [ ] Uptime > 99%

---

## Support & Help

- Check logs first
- Review error messages
- Test with Postman
- Verify environment variables
- Check database connectivity
- Review Nginx config

**You're now production-ready! 🚀**
