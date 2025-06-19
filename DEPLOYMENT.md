# 🚀 Deploy to Vercel - Step by Step

## Quick Deployment (5 minutes)

### 1. **Prepare Your Code**
Make sure all your changes are committed to git:
```bash
git add .
git commit -m "Ready for deployment"
```

### 2. **Deploy to Vercel**

**Option A: Using Vercel CLI (Recommended)**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow the prompts:
# - Link to existing project? → No
# - Project name → college-planner (or your choice)
# - Directory → ./ (current directory)
# - Override settings? → No
```

**Option B: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Configure settings and deploy

### 3. **Set Environment Variables**

After deployment, go to your Vercel project dashboard:

1. **Settings** → **Environment Variables**
2. Add these variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

### 4. **Redeploy**
After adding environment variables, redeploy:
```bash
vercel --prod
```

## 🎯 **What You'll Get**

- **Live URL**: `https://your-project.vercel.app`
- **Automatic deployments** on every git push
- **HTTPS** and **CDN** included
- **Analytics** and **performance monitoring**

## 🔧 **Testing Your Deployed App**

1. **Visit your live URL**
2. **Sign up** with your university email
3. **Complete onboarding** with your major/interests
4. **Generate a 4-year course plan**
5. **Test the course scraper** (admin section)

## 📱 **Features Available**

### ✅ **Working Now**
- User authentication (signup/login)
- Course planning with mock data
- 4-year schedule generation
- Responsive design
- Dashboard interface

### 🔄 **Coming Soon**
- Real course scraping for Augustana
- Forum and community features
- Goal tracking
- Progress monitoring

## 🛠️ **Customization**

### **Add Your University**
1. Update the course scraper with Augustana-specific selectors
2. Add real course data to the database
3. Customize the UI with your school colors

### **Add More Features**
- Student forums
- Study group matching
- Career path visualization
- Integration with university systems

## 🔍 **Troubleshooting**

### **Common Issues**

1. **Environment Variables Not Working**
   - Check Vercel dashboard settings
   - Redeploy after adding variables

2. **Supabase Connection Errors**
   - Verify your Supabase project is active
   - Check API keys are correct

3. **Build Errors**
   - Check the build logs in Vercel dashboard
   - Ensure all dependencies are in package.json

### **Getting Help**
- Check Vercel deployment logs
- Review browser console for errors
- Verify Supabase connection

## 🎉 **Success!**

Once deployed, you'll have a fully functional college planning app that you can:
- Share with other students
- Use for your own academic planning
- Extend with additional features
- Customize for your specific needs

**Your app will be live at: `https://your-project.vercel.app`** 