# ShadowYar Portfolio

A multi-page personal portfolio with a dark cyber/HUD-inspired interface. It introduces ShadowYar, presents current learning areas, showcases selected projects, and provides contact links. The site is built with plain HTML, CSS, and JavaScript; no build tool or framework is required.

## Pages

- **Home** (`index.html`) — animated title, profile image, and portfolio overview.
- **About** (`about.html`) — short profile and focus areas.
- **Skills** (`skills.html`) — current learning areas and animated progress indicators.
- **Projects** (`projects.html`) — selected project cards. Update these cards as projects evolve.
- **Contact** (`contact.html`) — GitHub and email links.

## Built With

- HTML5 for page structure
- CSS3 for the responsive layout, visual effects, and animations
- Vanilla JavaScript for the mobile menu, typing animation, status messages, and skill-bar animations
- Google Fonts (Inter and JetBrains Mono), loaded remotely when an internet connection is available

## Project Structure

```text
shadowyar-portfolio/
├── index.html
├── about.html
├── skills.html
├── projects.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── profile.jpg
├── README.md
└── .gitignore
```

## Run Locally

No package installation or compilation is needed.

1. Download or clone this repository.
2. Open the project folder in your editor.
3. Open `index.html` directly in a browser, or use the Live Server extension in Visual Studio Code.
4. Navigate through the Home, About, Skills, Projects, and Contact pages.

Example with Git:

```bash
git clone https://github.com/shadowyar-root/personal-portfolio.git
cd personal-portfolio
```

If your repository uses a different name, replace `personal-portfolio` in the commands above with its actual name.

## Customize the Site

- **Profile photo:** replace `assets/profile.jpg` and keep the same filename, or update the image path in `index.html`.
- **Colors and layout:** edit the CSS custom properties near the top of `css/style.css`.
- **Typing animation and interactions:** edit `js/main.js`.
- **Page content and projects:** edit the relevant HTML file.
- **Contact details:** update the links in `contact.html` before publishing if they change.

## Publish with GitHub Pages

1. Push the project files to a GitHub repository.
2. Open the repository on GitHub and select **Settings**.
3. Open **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the branch containing the site (usually `main`) and the root folder (`/`).
6. Save and wait for GitHub Pages to publish the site.

The published address will be shown in the repository's Pages settings.

## Notes

- The terminal-style panel is decorative; it does not execute system commands.
- Skill-bar percentages are visual indicators of learning progress, not formal assessments or certifications.
- Google Fonts require an internet connection; system fallback fonts are provided.
- Do not commit passwords, API keys, access tokens, or other private information.

## Author

**ShadowYar** — [GitHub profile](https://github.com/shadowyar-root)
