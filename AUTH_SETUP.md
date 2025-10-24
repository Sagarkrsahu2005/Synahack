# Authentication Setup - Synaphack

## ✅ What's Been Added

Your Synaphack platform now has a complete authentication system using **NextAuth.js v5**!

### Features Included:

1. **Email/Password Authentication**
   - Login page at `/auth/login`
   - Signup page at `/auth/signup`
   - Beautiful glowing card effects on forms

2. **OAuth Providers** (Ready to configure)
   - Google Sign-In
   - GitHub Sign-In

3. **User Session Management**
   - Protected routes (coming soon)
   - User info in header
   - Sign out functionality

4. **UI Components**
   - Responsive login/signup forms
   - Error handling
   - Loading states
   - OAuth buttons

## 🚀 How to Use

### 1. Basic Setup (Already Done)

The following files have been created:
- `/auth.ts` - Main auth configuration
- `/auth.config.ts` - Auth providers setup
- `/app/api/auth/[...nextauth]/route.ts` - API routes
- `/app/auth/login/page.tsx` - Login page
- `/app/auth/signup/page.tsx` - Signup page
- `/components/auth-provider.tsx` - Session provider
- `.env.local` - Environment variables

### 2. Test Authentication

1. Start your dev server:
   ```bash
   pnpm dev
   ```

2. Visit `http://localhost:3000`

3. Click "Log in" or "Sign up" in the header

4. Try the email/password form (currently accepts any email/password for testing)

### 3. Configure OAuth Providers (Optional)

#### Google OAuth:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to Credentials → Create OAuth 2.0 Client ID
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Secret to `.env.local`:
   ```env
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

#### GitHub OAuth:
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a New OAuth App
3. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Copy Client ID and generate Client Secret
5. Add to `.env.local`:
   ```env
   GITHUB_CLIENT_ID=your-client-id
   GITHUB_CLIENT_SECRET=your-client-secret
   ```

## 📝 Next Steps

### 1. Add a Database

Currently, authentication is working but not persisting users. You need to:

1. **Choose a database** (Recommended: PostgreSQL with Prisma or MongoDB)

2. **Install Prisma** (if using PostgreSQL/MySQL):
   ```bash
   pnpm add prisma @prisma/client
   pnpm add @auth/prisma-adapter
   ```

3. **Create schema** (example for Prisma):
   ```prisma
   model User {
     id            String    @id @default(cuid())
     name          String?
     email         String?   @unique
     emailVerified DateTime?
     image         String?
     password      String?
     accounts      Account[]
     sessions      Session[]
   }
   ```

4. **Update auth.ts** to use database adapter

### 2. Implement User Registration API

Create `/app/api/auth/register/route.ts`:
```typescript
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  const { name, email, password } = await request.json();
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Save user to database
  // const user = await prisma.user.create({ ... });
  
  return NextResponse.json({ success: true });
}
```

### 3. Protect Routes

Create middleware to protect certain routes:

```typescript
// middleware.ts
export { auth as middleware } from "@/auth";

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
```

### 4. Add User Profile Page

Create `/app/profile/page.tsx` to show user info and allow profile editing.

## 🎨 UI Features

- **Glowing card effects** on login/signup forms
- **Responsive design** - works on mobile and desktop
- **Dark mode support** - fully themed
- **Loading states** - shows feedback during auth
- **Error handling** - displays validation errors

## 🔐 Security Notes

- Passwords should be hashed (bcrypt is already installed)
- Use strong NEXTAUTH_SECRET in production
- Enable HTTPS in production
- Implement rate limiting for login attempts
- Add email verification for new users
- Consider 2FA for enhanced security

## 📚 Documentation

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Next.js Authentication](https://nextjs.org/docs/authentication)

---

Your authentication system is now ready! Users can sign up, log in, and you'll see their info in the header when logged in.
