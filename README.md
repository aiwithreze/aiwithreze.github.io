# ai with reze — Official Website (GitHub Pages Ready)

This folder contains the complete, 100% English static website for **ai with reze** (`@ai_with_reze`), featuring:
- **Home Hub** with quick navigation to GitHub Repos, Skill Files & Prompts, Claude Skill, AI Reel Pack, Reels, and Help Desk
- **GitHub Repositories & Direct Links** with highlighted capability badges above crisp tool names and DM auto-jump links (`#/reel/<slug>`)
- **Skill Files & Prompts** with visual output previews and one-click copy
- **AI Reel Pack (₹99)** with instant demand-validation alerts to Gmail (`fk30022310@gmail.com`) plus 1-tap WhatsApp (`+91 8745921272`) and Instagram DM (`@ai_with_reze`)
- **Claude Skill** section (intentionally empty / ready for future drops)
- **Help Desk & Floating Quick-Help** routing visitor issues directly to Gmail, WhatsApp, or Instagram

## 1. Deploy Free on GitHub Pages
1. Create a public GitHub repository (for example, `ai-with-reze-site`).
2. Upload all files and folders from this zip (`index.html`, `reels-data.js`, `skills-data.js`, `assets/`, `videos/`).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
4. Your site goes live at `https://<your-username>.github.io/ai-with-reze-site/`.

## 2. Connect a Custom Domain
1. Rename `CNAME.example` to `CNAME` and replace `aiwithreze.com` with your domain.
2. In your domain registrar DNS settings, add GitHub Pages `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a `CNAME` for `www` pointing to `<your-username>.github.io`.
3. Enable **Enforce HTTPS** in **Settings → Pages**.

## 3. Activate Instant Gmail Alerts (One-Time Step)
Both the **₹99 AI Reel Pack** click/interest tracker and the **Help Desk** form use FormSubmit (`https://formsubmit.co/ajax/fk30022310@gmail.com`) with zero backend required:
1. After your site is live, open it and click the **₹99 AI Reel Pack** button (or submit one test Help Desk ticket).
2. Check `fk30022310@gmail.com` for the one-time **FormSubmit Activation Email** and click **Activate Form**.
3. From that moment onward, every click on the ₹99 AI Reel Pack and every Help Desk submission lands straight in your Gmail inbox automatically.

## 4. Easy Updates Anytime
- **Add new Reels or GitHub repos**: Edit `reels-data.js` directly on GitHub and click **Commit changes**.
- **Add new Skill prompts or preview images**: Upload the image into `assets/skills/` and add an entry in `skills-data.js`.
- **Instagram Auto-DM Links**: Send `https://yourdomain.com/#/reel/<slug>` in ManyChat/DM automation — opening the link jumps straight to the GitHub Repo section for that reel with a prominent **Home** button at the top.
