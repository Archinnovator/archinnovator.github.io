# Learning Professional Portfolio

A single-page portfolio site for a Learning Product Owner and Learning Experience Designer, built for GitHub Pages.

**Live site:** [https://archinnovator.github.io](https://archinnovator.github.io) (after deployment)

## Deploy to GitHub Pages

1. Create a new repository on GitHub named **`archinnovator.github.io`** (for a user site at the root URL).
2. Push this folder to the repository:

   ```bash
   git init
   git add .
   git commit -m "Add learning professional portfolio"
   git branch -M main
   git remote add origin https://github.com/archinnovator/archinnovator.github.io.git
   git push -u origin main
   ```

3. In the repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose the **main** branch and the **/ (root)** folder, then click **Save**.
6. After a minute or two, your site will be live at **https://archinnovator.github.io**.

   If you use a different repo name (for example, `portfolio`), the URL will be **https://archinnovator.github.io/portfolio**.

## Local preview

Open `index.html` in your browser, or run a simple local server:

```bash
npx serve .
```

## Customize

- Adjust colors and fonts in `styles.css` under the `:root` variables.
- Add a LinkedIn link in the Connect section or footer as needed.

## Structure

- `index.html` — page content and semantic markup
- `styles.css` — responsive layout and visual design
- `script.js` — mobile navigation and scroll highlighting
- `chatbot.js` — portfolio assistant with FAQ responses and quick replies
