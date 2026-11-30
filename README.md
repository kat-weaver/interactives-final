# Is the Chicago Board of Education a two-party system?

An interactive scrollytelling visualization illustrating how Chicago Board of Education candidates align across policy questions compared with their CGC / CTU endorsements.

## Preview Locally on Your Laptop

1. Ensure `election coverage clips.png` is placed in this project folder alongside `index.html`.
2. Open `index.html` directly in any modern web browser, or run a local server:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Controls

- Scroll down and up to step through the introduction, candidate filtering, and all policy question slides.
- Use the **Show Labels / Hide Labels** button in the bottom-right corner (once bubbles transition to colored dots) to toggle candidate districts and names back on or off.
- Hover over or focus any bubble/dot to view that board member's district, name, group, and survey response.
- Optionally click any dot on the right-side progress rail to jump to a section.

## Publish to GitHub Pages

1. Push `index.html`, `styles.css`, `data.js`, `app.js`, `README.md`, and `election coverage clips.png` to the `main` branch of a GitHub repository.
2. In your GitHub repository, go to **Settings -> Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. GitHub will publish your interactive story at `https://<your-username>.github.io/<your-repo-name>/`.
