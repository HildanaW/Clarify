# 🚀 Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works fine)
- Git

## Step 1: Supabase Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Sign up/login and create a new project
   - Wait for the project to be ready (usually 1-2 minutes)

2. **Get Your Credentials**
   - In your Supabase dashboard, go to Settings → API
   - Copy your Project URL and anon/public key
   - Also copy your service_role key (keep this secret!)

3. **Set Up Database Schema**
   - Go to SQL Editor in your Supabase dashboard
   - Run this SQL to create the basic tables:

```sql
-- Create universities table
create table universities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  domain text not null unique,
  created_at timestamp with time zone default now()
);

-- Create users table
create table users (
  id uuid primary key references auth.users(id) on delete cascade,
  university_id uuid references universities(id),
  email text not null unique,
  full_name text,
  major text,
  graduation_year int,
  gpa_target numeric,
  career_goals text,
  onboarding_complete boolean default false,
  created_at timestamp with time zone default now()
);

-- Create courses table
create table courses (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references universities(id),
  code text not null,
  name text not null,
  description text,
  credits int,
  prerequisites uuid[] default '{}',
  created_at timestamp with time zone default now()
);

-- Create user_course_plans table
create table user_course_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  course_id uuid references courses(id) on delete cascade,
  semester text not null,
  year int not null,
  status text default 'planned',
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table users enable row level security;
alter table courses enable row level security;
alter table user_course_plans enable row level security;

-- Create RLS policies
create policy "Users can view/update their own profile"
on users for all using (auth.uid() = id);

create policy "Anyone can view courses"
on courses for select using (true);

create policy "Users can manage their own course plans"
on user_course_plans for all using (auth.uid() = user_id);

-- Create indexes for performance
create index on users(university_id);
create index on courses(university_id);
create index on user_course_plans(user_id);
```

4. **Enable Email Authentication**
   - Go to Authentication → Settings in Supabase
   - Enable "Email" provider
   - Configure email templates if desired

## Step 2: Local Development Setup

1. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd college-planner
   npm install
   ```

2. **Environment Variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Step 3: Test the Application

1. **Test User Registration**
   - Go to `/signup`
   - Create an account with a university email
   - Check your email for verification link

2. **Test Login**
   - Go to `/login`
   - Sign in with your credentials
   - You should be redirected to `/dashboard`

3. **Test Course Scraping (Admin)**
   - Go to `/admin/scraper`
   - Select a university (e.g., Harvard)
   - Click "Start Scraping"
   - Download the results

## Step 4: Course Scraping Setup

The course scraper requires Chrome/Chromium to be installed:

**macOS:**
```bash
# Chrome is usually pre-installed
# If not, download from https://www.google.com/chrome/
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install chromium-browser
```

**Windows:**
- Download Chrome from https://www.google.com/chrome/

## Troubleshooting

### Common Issues

1. **"Cannot find module" errors**
   ```bash
   npm install
   # or
   rm -rf node_modules package-lock.json && npm install
   ```

2. **Supabase connection errors**
   - Check your environment variables
   - Ensure your Supabase project is active
   - Verify your API keys are correct

3. **Course scraping fails**
   - Ensure Chrome/Chromium is installed
   - Check if the university website is accessible
   - Try with a different university

4. **Authentication issues**
   - Check Supabase Auth settings
   - Verify email templates are configured
   - Check browser console for errors

### Getting Help

- Check the browser console for error messages
- Review the Supabase logs in your dashboard
- Check the terminal for server errors
- Ensure all environment variables are set correctly

## Next Steps

Once the basic setup is working:

1. **Add More Universities** - Extend the course scraper
2. **Build Course Planning Features** - Create the 4-year planner
3. **Add Forum Features** - Implement student discussions
4. **Deploy to Production** - Use Vercel or similar platform

## Production Deployment

1. **Vercel (Recommended)**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Add Environment Variables**
   - Add your Supabase credentials to Vercel dashboard
   - Set `NODE_ENV=production`

3. **Domain Setup**
   - Configure custom domain if needed
   - Update Supabase Auth settings with your domain

## Security Notes

- Never commit `.env.local` to version control
- Keep your service role key secret
- Use environment variables for all sensitive data
- Enable RLS policies in Supabase
- Regularly update dependencies 