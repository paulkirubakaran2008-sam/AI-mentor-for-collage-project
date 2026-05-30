# Deployment Guide: AI College Project Mentor

Since the **AI College Project Mentor** is built as a highly optimized, fully responsive, client-side Single Page Application (SPA), it does not require database hosting or a dedicated backend node. This makes it eligible for **100% free, high-performance global hosting** on major cloud platforms.

Below are the step-by-step instructions for the three most popular and reliable deployment channels.

---

## Option 1: Netlify (Easiest, Drag-and-Drop or Git)

Netlify is incredibly fast for hosting static frontends. You can deploy it in under 60 seconds.

### Method A: Manual Drag-and-Drop (No Git needed)
1. Go to [Netlify App](https://app.netlify.com/) and create a free account.
2. Navigate to the **Sites** tab.
3. Scroll to the bottom where you see the card: **"Want to deploy a new site without connecting to Git? Drag and drop your site folder here."**
4. Drag your entire `ai project` folder containing `index.html`, `style.css`, `app.js`, and `projects-db.js` into that box.
5. Netlify will deploy it instantly and give you a public URL (e.g., `https://glowing-space-12345.netlify.app`).

### Method B: Git Integration (Continuous Deployment)
1. Initialize a git repository in your project folder, commit your files, and push them to **GitHub** (or GitLab/Bitbucket).
2. Log into Netlify and click **Add New Site** > **Import from Git**.
3. Authorize GitHub and select your repository.
4. Set the build settings:
   *   **Build Command:** *Leave empty* (we run on pure client-side code).
   *   **Publish Directory:** `.` (or leave it blank).
5. Click **Deploy Site**. Every time you push new features to GitHub, Netlify will build and deploy updates automatically.

---

## Option 2: GitHub Pages (Free, Integrated with Repository)

If you are already hosting your source code on GitHub, you can publish it directly to the web with one switch.

1. Create a public repository on GitHub (e.g., `ai-college-project-mentor`).
2. Initialize git locally in your workspace directory and push the files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of AI Mentor app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```
3. Open your repository on GitHub in a web browser.
4. Go to **Settings** (top navigation tab) > **Pages** (left sidebar).
5. Under **Build and deployment**:
   *   **Source:** Select *Deploy from a branch*.
   *   **Branch:** Select `main` and directory `/ (root)`.
6. Click **Save**.
7. Within 1-2 minutes, GitHub will publish your site to `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/`.

---

## Option 3: Vercel (Fastest Serverless Frontends)

Vercel is a premium platform for front-end developers that scales globally with excellent performance.

### Method A: Connect Git Repo
1. Create a free account at [Vercel](https://vercel.com).
2. Click **Add New** > **Project**.
3. Import your GitHub repository.
4. Vercel will auto-detect it as an HTML/CSS/JS project.
5. Keep default settings and click **Deploy**.

### Method B: Deploy via Vercel CLI (From your Terminal)
If you have Node/NPM set up globally on your developer machine, you can run:
```bash
# Install Vercel CLI globally
npm install -g vercel

# Run the deploy command inside your project folder
vercel
```
Follow the short terminal prompts (select default settings). Vercel will instantly generate a preview link and deploy it.

---

## 🔒 Custom Domain Setup (Optional)
On all three platforms (Netlify, GitHub Pages, Vercel), you can map a custom university or personal domain (e.g., `https://mentor.yourcollege.edu`) for free.
1. Add your custom domain name in the platform's **Domain Management** settings.
2. Update your domain registrar's DNS records (create an `A` record pointing to the hosting server's IP, or configure a `CNAME` alias).
3. The platform will automatically issue and renew a free **SSL certificate (HTTPS)** for your domain.
