<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/01447212-0a5b-4bc9-a5f1-e7abaf5a9ca4

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. (Optional) Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key.
   If no key is configured, the app will use local fallback recommendations.
3. Run the app:
   `npm run dev`

## Deploy to GitHub Pages

The app is configured for automatic deployment to GitHub Pages:

1. Create a new repository on GitHub
2. Push this code to your repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
3. Enable GitHub Pages in your repository settings:
   - Go to Settings → Pages
   - Select "GitHub Actions" as the source
4. The app will automatically deploy when you push to the main branch

Your app will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`
