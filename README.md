# College Planner - Academic Planning Platform

A comprehensive web application for college students to plan their academic journey, track progress, and make informed decisions about their education.

## 🚀 Features

### Core Features
- **User Authentication** - Secure signup/login with university email verification
- **Course Planning** - Create personalized 4-year academic plans
- **Course Scraping** - Automated extraction of course catalogs from university websites
- **Goal Tracking** - Set and monitor academic and career goals
- **Student Community** - Forum for peer interaction and study groups
- **Smart Recommendations** - AI-powered course and major suggestions

### Technical Features
- **Next.js 14** - Modern React framework with App Router
- **Supabase** - Backend-as-a-Service for authentication and database
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Puppeteer** - Web scraping for course catalogs
- **React Hook Form** - Form handling with validation

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Chrome/Chromium (for web scraping)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd college-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Set up Supabase Database**
   
   Run the following SQL in your Supabase SQL editor:

   ```sql
   -- Create tables
   create table universities (
     id uuid primary key default gen_random_uuid(),
     name text not null,
     domain text not null unique,
     created_at timestamp with time zone default now()
   );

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

   -- Enable RLS
   alter table users enable row level security;
   alter table courses enable row level security;

   -- Create policies
   create policy "Users can view/update their own profile"
   on users for select using (auth.uid() = id)
   with check (auth.uid() = id);
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 👥 Sharing with your team

**One-time setup (repo owner):**

1. Create a new repository on [GitHub](https://github.com/new) (or GitLab / Bitbucket). Do **not** initialize with a README if this project already has one.
2. Add the remote and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
3. Invite collaborators: **Settings → Collaborators** (GitHub) or **Members** (GitLab), then add by username or email.

**Teammates:** Clone the repo, then follow [Installation](#-installation) above (install deps, copy `env.example` to `.env.local`, get env values from the team, then `npm run dev`).

## 🗄️ Database Schema

### Core Tables

| Table | Description |
|-------|-------------|
| `universities` | University information and domains |
| `users` | Student profiles and academic info |
| `courses` | Course catalog with prerequisites |
| `user_course_plans` | Student course plans by semester |
| `forum_posts` | Student forum discussions |
| `forum_replies` | Replies to forum posts |
| `organizations` | Student clubs and organizations |
| `user_organizations` | User-organization memberships |
| `resources` | Study guides and helpful content |

## 🔧 Course Scraping

The app includes automated course scraping capabilities:

### Supported Universities
- Harvard University
- Stanford University  
- MIT
- Custom universities (with URL)

### Usage

**Via Admin Interface:**
1. Navigate to `/admin/scraper`
2. Select university or provide custom URL
3. Click "Start Scraping"
4. Download results as JSON

**Via Command Line:**
```bash
# Scrape Harvard courses
npm run scrape "Harvard University"

# Scrape custom university
npm run scrape "Custom University" "https://example.edu/courses"
```

### Adding New Universities

1. **Update the scraper script** (`scripts/scrape-courses.js`)
2. **Add university-specific selectors** in the `CourseScraper` class
3. **Test with a small sample** before full scraping

## 🔐 Authentication

### Features
- Email/password authentication
- University email verification
- Automatic user profile creation
- Protected routes and middleware

### Setup
1. Enable Email provider in Supabase Auth settings
2. Configure email templates
3. Set up university domain allowlist (optional)

## 📱 Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/signup` | User registration |
| `/login` | User authentication |
| `/dashboard` | Main user dashboard |
| `/admin/scraper` | Course scraping interface |

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Manual Deployment
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@collegeplanner.com or create an issue in the repository.

## 🔮 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with student information systems
- [ ] AI-powered course recommendations
- [ ] Study group matching
- [ ] Career path visualization
- [ ] Academic advisor portal 