# Cara Deploy Todo App ke Vercel

Aplikasi ini terdiri dari 2 bagian yang perlu di-deploy secara terpisah:
1. **Frontend Next.js** - deploy ke Vercel
2. **Backend API** - deploy ke Vercel sebagai serverless function

## Prerequisites

1. Akun Vercel (gratis di [vercel.com](https://vercel.com))
2. Git repository (GitHub, GitLab, atau Bitbucket)
3. Node.js terinstall di komputer

## Langkah 1: Deploy Backend API

### 1.1 Buat Repository Terpisah untuk API

```bash
# Buat folder baru untuk API
mkdir todo-api-backend
cd todo-api-backend

# Copy file API yang sudah dibuat
cp ../api/* .

# Inisialisasi git
git init
git add .
git commit -m "Initial API commit"
git branch -M main

# Push ke GitHub (ganti YOUR_USERNAME dan YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/todo-api-backend.git
git push -u origin main
```

### 1.2 Deploy API ke Vercel

1. Buka [vercel.com](https://vercel.com) dan login
2. Klik "New Project"
3. Import repository `todo-api-backend`
4. Vercel akan otomatis detect ini adalah Node.js project
5. Klik "Deploy"

### 1.3 Set Environment Variables untuk API

Setelah deployment selesai:
1. Masuk ke dashboard Vercel
2. Pilih project API
3. Klik "Settings" → "Environment Variables"
4. Tambahkan:
   ```
   JWT_SECRET = your-super-secret-jwt-key-here
   FRONTEND_URL = https://your-frontend-url.vercel.app
   ```

**Catatan URL API:** Setelah deploy, Vercel akan memberikan URL seperti `https://todo-api-backend-xxx.vercel.app`

## Langkah 2: Deploy Frontend

### 2.1 Update Konfigurasi Frontend

Update file `lib/config.ts` untuk menggunakan URL API production:

```typescript
export const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://your-api-url.vercel.app/api',
  appName: 'Todo App',
  version: '1.0.0',
};
```

### 2.2 Deploy Frontend ke Vercel

1. Buka [vercel.com](https://vercel.com)
2. Klik "New Project"
3. Import repository frontend
4. Set Environment Variables:
   ```
   NEXT_PUBLIC_API_URL = https://your-api-url.vercel.app/api
   ```
5. Klik "Deploy"

## Langkah 3: Update Environment Variables

### Untuk Frontend:
- `NEXT_PUBLIC_API_URL`: URL API yang sudah di-deploy (contoh: `https://todo-api-backend-xxx.vercel.app/api`)

### Untuk Backend API:
- `JWT_SECRET`: Kunci rahasia untuk JWT (buat yang kuat dan unik)
- `FRONTEND_URL`: URL frontend yang sudah di-deploy (contoh: `https://todo-app-frontend-xxx.vercel.app`)

## Testing Deployment

1. Buka URL frontend yang sudah di-deploy
2. Coba register user baru
3. Login dengan:
   - Admin: `admin@example.com` / `password`
   - User: `user@example.com` / `password`
4. Test semua fitur (create, edit, delete todo)

## Troubleshooting

### CORS Error
Jika ada CORS error, pastikan:
1. `FRONTEND_URL` di environment variables backend sudah benar
2. URL frontend dan backend sudah sesuai

### API Not Found
Pastikan:
1. `NEXT_PUBLIC_API_URL` di frontend sudah benar
2. Backend API sudah di-deploy dan running

### Build Error
Jika ada build error:
1. Pastikan semua dependencies ada di `package.json`
2. Check console Vercel untuk error details
3. Test build lokal dengan `npm run build`

## Alternative: Deploy dengan Vercel CLI

### Install Vercel CLI
```bash
npm i -g vercel
```

### Deploy API
```bash
cd api
vercel
# Follow prompts, set environment variables
```

### Deploy Frontend
```bash
# Di root project
vercel
# Follow prompts, set environment variables
```

## Production Tips

1. **Database**: Untuk production, ganti mock database dengan database nyata (MongoDB, PostgreSQL, dll)
2. **Authentication**: Gunakan JWT secret yang kuat
3. **HTTPS**: Vercel otomatis menyediakan HTTPS
4. **Monitoring**: Gunakan Vercel Analytics untuk monitoring
5. **Domain**: Bisa custom domain di Vercel Pro

## Credentials untuk Testing

Setelah deployment, gunakan credentials ini:
- **Admin**: `admin@example.com` / `password`
- **User**: `user@example.com` / `password`

**Peringatan**: Untuk production, pastikan untuk mengubah password default dan menggunakan database yang proper!
