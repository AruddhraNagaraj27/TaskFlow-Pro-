# 🚀 TaskFlow Pro - Quick Reference

## Installation & Startup

### First Time Setup
```bash
# Windows
setup.bat

# macOS/Linux
bash setup.sh

# Docker
docker-compose up --build
```

### Starting Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# API: http://localhost:5000/api/v1
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# UI: http://localhost:5173
```

---

## Database Commands

### Create Database
```bash
createdb taskflow_db  # macOS/Linux
```

### Reset Database ( Deletes all data)
```bash
cd server
npx prisma migrate reset
npm run seed
```

### View Database
```bash
psql taskflow_db

# Useful commands:
\dt                    # Show all tables
SELECT * FROM users;   # View users
SELECT * FROM tasks;   # View tasks
\q                     # Exit
```

### Backup Database
```bash
pg_dump taskflow_db > backup.sql
```

### Restore Database
```bash
psql taskflow_db < backup.sql
```

---

## Git Commands

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: TaskFlow Pro"
git branch -M main
git remote add origin https://github.com/username/taskflow-pro.git
git push -u origin main
```

### Regular Workflow
```bash
git status
git add .
git commit -m "feature: add task filtering"
git push
```

### Commit Messages
```
feat: add search functionality
fix: correct status update logic
docs: update API documentation
refactor: improve error handling
style: format code
test: add unit tests
```

---

## API Testing

### Postman Collection
1. Open Postman
2. Import `postman/TaskFlow.postman_collection.json`
3. Set `token` variable from login response

### Manual API Testing with cURL

**Login:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@taskflow.com","password":"Demo@123"}'
```

**Create Task:**
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title":"My Task",
    "description":"Task description",
    "priority":"HIGH"
  }'
```

**Get Tasks:**
```bash
curl -X GET "http://localhost:5000/api/v1/tasks?page=1&limit=10&status=PENDING" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## npm Commands

### Backend
```bash
npm install              # Install dependencies
npm run dev             # Start development server
npm run seed            # Seed demo data
npm start               # Start production server
npm list                # List all packages
npm update              # Update packages
npm audit               # Check security vulnerabilities
```

### Frontend
```bash
npm install
npm run dev             # Start Vite dev server
npm run build           # Build for production
npm run preview         # Preview production build
npm list
npm update
```

---

## Docker Commands

### Build & Run
```bash
docker-compose up              # Start all services
docker-compose up -d           # Start in background
docker-compose up --build      # Rebuild images
docker-compose down            # Stop all services
docker-compose down -v         # Stop and remove volumes
```

### Debugging
```bash
docker-compose ps              # Show running containers
docker-compose logs            # View all logs
docker-compose logs backend    # Backend logs only
docker-compose exec backend npm run seed  # Run command in container
```

---

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://user:pass@localhost:5432/taskflow_db"
JWT_SECRET="your-secret-key"
CLIENT_URL="http://localhost:5173"
```

### Frontend (.env)
```
VITE_API_URL="http://localhost:5000/api/v1"
```

---

## Port Management

### Check Ports in Use
```bash
# Windows
netstat -ano | findstr :5000

# macOS/Linux
lsof -i :5000
```

### Kill Process on Port
```bash
# Windows
taskkill /PID 1234 /F

# macOS/Linux
kill -9 1234
# or
lsof -ti:5000 | xargs kill -9
```

### Use Different Port
```bash
# Frontend
npm run dev -- --port 3000

# Backend
PORT=3001 npm run dev
```

---

## File Locations

```
TaskFlow-Pro/
├── server/
│   ├── src/
│   │   ├── controllers/        # API handlers
│   │   ├── services/           # Business logic
│   │   ├── routes/             # API routes
│   │   ├── middlewares/        # Auth, validation
│   │   ├── validators/         # Input rules
│   │   └── server.js           # Entry point
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   └── seed.js             # Demo data
│   ├── .env                    # Configuration (gitignored)
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── context/            # State management
│   │   ├── hooks/              # Custom hooks
│   │   ├── api/                # API client
│   │   └── main.jsx            # React entry
│   ├── index.html
│   └── package.json
│
├── README.md                   # Main documentation
├── SETUP_GUIDE.md              # Detailed setup
├── DEPLOYMENT.md               # Deployment guide
├── docker-compose.yml          # Docker config
└── postman/                    # API collection
```

---

## Development Tips

### VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Thunder Client (Postman alternative)
- GitLens

### Debugging React
```javascript
// Add to console
console.log('state:', variable);
React DevTools (browser extension)
```

### Debugging Backend
```javascript
// Add to server.js
console.log('API Call:', req.method, req.path);
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 5000 in use | `lsof -ti:5000 \| xargs kill -9` |
| Database won't connect | Verify PostgreSQL running, check .env |
| Module not found | Run `npm install` in correct directory |
| CORS error | Check CORS config in server.js |
| Token expired | Login again to get new token |
| Build fails | Clear cache: `rm -rf node_modules && npm install` |

---

## Performance Tips

### Frontend
- Use React DevTools Profiler
- Check bundle size: `npm run build`
- Lazy load routes
- Memoize expensive components

### Backend
- Use database indexes
- Cache frequently accessed data
- Optimize queries with Prisma
- Use pagination for large datasets

### Database
```sql
-- Add indexes
CREATE INDEX idx_user_id ON tasks(user_id);
CREATE INDEX idx_status ON tasks(status);

-- Check query performance
EXPLAIN ANALYZE SELECT * FROM tasks WHERE user_id = '123';
```

---

## Testing Checklist

### Before Submission
- [ ] Create account (register)
- [ ] Login with credentials
- [ ] Create task
- [ ] Edit task
- [ ] Change task status
- [ ] Delete task
- [ ] Search tasks
- [ ] Filter by status
- [ ] Filter by priority
- [ ] Pagination works
- [ ] View statistics
- [ ] Logout
- [ ] All API endpoints in Postman work
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Passwords hashed in database

---

## Useful Links

- **Node.js**: https://nodejs.org
- **PostgreSQL**: https://www.postgresql.org
- **Express.js**: https://expressjs.com
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Prisma**: https://www.prisma.io
- **Docker**: https://www.docker.com

---

## Emergency Commands

### Reset Everything
```bash
# Backend
cd server
rm -rf node_modules
npm install
npx prisma migrate reset
npm run seed

# Frontend
cd ../client
rm -rf node_modules
npm install
```

### Start Fresh
```bash
rm -rf server/node_modules server/package-lock.json
rm -rf client/node_modules client/package-lock.json
npm install --prefix server
npm install --prefix client
```

---

## How to Excel in Assessment

✅ **Code Quality**
- Clean, readable code
- Proper error handling
- Input validation
- Security best practices

✅ **Features**
- All required features working
- Additional features implemented
- Smooth user experience
- Beautiful UI

✅ **Documentation**
- Clear README
- API documentation
- Setup instructions
- Code comments

✅ **Git**
- Meaningful commits
- Clean history
- No sensitive data in repo

---

## Success Metrics 🎯

- ✅ All CRUD operations work
- ✅ Authentication implemented
- ✅ Validation on both ends
- ✅ Clean architecture
- ✅ Beautiful UI
- ✅ Mobile responsive
- ✅ Professional README
- ✅ Docker support
- ✅ Proper error handling
- ✅ Database relationships work

**Total: 100% Complete! 🚀**

---

**Keep this handy during development!**
