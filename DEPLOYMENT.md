# Deployment Guide

## Production Checklist

- [ ] Update JWT_SECRET to a strong random value
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas (or production MongoDB)
- [ ] Get production Google Gemini API key
- [ ] Set secure file size limits
- [ ] Setup HTTPS certificates
- [ ] Configure CORS for production domain
- [ ] Setup environment variables on hosting platform
- [ ] Test all features in production
- [ ] Setup monitoring and logging
- [ ] Configure backups for MongoDB

## Backend Deployment

### Option 1: Heroku

1. **Prepare Backend**
```bash
cd backend
```

2. **Create Profile**
```bash
cat > Procfile << EOF
web: node src/server.js
EOF
```

3. **Update package.json**
```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

4. **Deploy**
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
heroku config:set GEMINI_API_KEY=your_api_key
heroku config:set NODE_ENV=production
git push heroku main
```

### Option 2: AWS EC2

1. **SSH into instance**
```bash
ssh -i your-key.pem ec2-user@your-instance-ip
```

2. **Install dependencies**
```bash
sudo yum update -y
sudo yum install nodejs npm -y
sudo yum install mongodb-org -y
```

3. **Upload and start**
```bash
# Upload files to server
scp -i your-key.pem -r backend/ ec2-user@your-instance-ip:~/
cd ~/backend
npm install
nohup npm start > server.log 2>&1 &
```

### Option 3: DigitalOcean

1. **Create Droplet** (Ubuntu 20.04)

2. **Setup application**
```bash
# SSH into droplet
ssh root@your-droplet-ip

# Update system
apt update && apt upgrade -y

# Install Node and npm
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
apt-get install -y nodejs

# Install MongoDB
apt-get install -y mongodb

# Clone/upload your code
# Then install and run
cd backend
npm install
npm start
```

3. **Setup PM2 for process management**
```bash
npm install -g pm2
pm2 start src/server.js
pm2 startup
pm2 save
```

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd frontend
vercel
```

3. **Set environment variables**
- Go to Vercel dashboard
- Add `REACT_APP_API_URL=https://your-backend-url`

### Option 2: Netlify

1. **Build frontend**
```bash
cd frontend
npm run build
```

2. **Create `_redirects` file** in public folder
```
/* /index.html 200
```

3. **Deploy**
- Connect GitHub repository to Netlify
- Set build command: `npm run build`
- Set publish directory: `build`
- Add environment variables: `REACT_APP_API_URL=https://your-backend-url`

### Option 3: AWS S3 + CloudFront

1. **Build**
```bash
cd frontend
npm run build
```

2. **Upload to S3**
```bash
aws s3 cp build/ s3://your-bucket-name --recursive
```

3. **Create CloudFront distribution**
- Point to S3 bucket
- Setup SSL certificate
- Configure caching

## Environment Variables for Production

### Backend (.env)
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/learning-app
JWT_SECRET=your-very-secure-random-secret-key
JWT_EXPIRE=7d
PORT=5000
GEMINI_API_KEY=your_production_api_key
NODE_ENV=production
MAX_FILE_SIZE=10485760
```

### Frontend (.env)
```
REACT_APP_API_URL=https://your-api-domain.com
```

## Security Best Practices

1. **Use HTTPS everywhere**
```bash
# Get SSL certificate from Let's Encrypt
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --standalone -d your-domain.com
```

2. **Setup CORS properly**
```javascript
// In backend server.js
const cors = require('cors');
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

3. **Use environment variables for secrets**
- Never commit .env files
- Use .env.example as template
- Set variables through hosting platform UI

4. **Update dependencies regularly**
```bash
npm outdated
npm update
```

5. **Enable MongoDB authentication**
```javascript
// Connection string with auth
mongodb+srv://username:password@cluster.mongodb.net/database
```

## Monitoring and Logging

### Backend Logging
```bash
npm install winston
# Configure in src/utils/logger.js
```

### Setup PM2 Monitoring
```bash
pm2 install pm2-logrotate
pm2 start src/server.js --name "learning-app"
pm2 monit
```

### Monitor Frontend Performance
- Setup Google Analytics
- Monitor Core Web Vitals
- Track error rates

## Database Backups

### MongoDB Atlas (Automatic)
- Backups enabled by default
- Restore from backup in Atlas dashboard

### Manual Backup
```bash
# Export data
mongoexport --uri="mongodb+srv://user:pass@cluster.mongodb.net/learning-app" \
  --collection=users --out=users-backup.json

# Import data
mongoimport --uri="mongodb+srv://user:pass@cluster.mongodb.net/learning-app" \
  --collection=users --file=users-backup.json
```

## Performance Optimization

### Backend
- Add caching layer (Redis)
- Implement rate limiting
- Optimize database queries
- Use CDN for file uploads

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Minification and compression

## CI/CD Pipeline Example (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Backend
        run: |
          # Your deployment script
      
      - name: Deploy Frontend
        run: |
          # Your deployment script
```

## Troubleshooting Production Issues

### Application not starting
```bash
# Check logs
pm2 logs learning-app

# Restart
pm2 restart learning-app
```

### Database connection issues
- Check MongoDB connection string
- Verify firewall rules
- Check database credentials

### High CPU/Memory usage
- Review database queries
- Implement caching
- Add more resources
- Optimize code

### CORS errors in production
- Update CORS origin to production URL
- Check frontend and backend URLs match
- Clear browser cache

## Support and Monitoring URLs

- Backend Health: `https://your-api-domain.com/health` (add endpoint if needed)
- Frontend: `https://your-frontend-domain.com`
- MongoDB Atlas: https://cloud.mongodb.com
- Vercel Dashboard: https://vercel.com/dashboard

## Scaling for Growth

1. **Database scaling**
   - MongoDB Atlas auto-scaling
   - Add read replicas

2. **Backend scaling**
   - Load balancer (AWS ELB)
   - Multiple instances
   - Auto-scaling groups

3. **Frontend scaling**
   - CDN distribution
   - Edge caching
   - Performance monitoring

## Cost Optimization

- Use free tier of MongoDB Atlas (512MB)
- Leverage free tier of hosting platforms
- Monitor API costs (Gemini API)
- Implement rate limiting to control costs
- Use compression for file uploads

---

For more help, refer to the main README.md or contact support.
