# Lakbay Pilipinas 🌏

A gamified, point-and-click web experience exploring 12 iconic tourist spots in the Philippines.

![Lakbay Pilipinas](https://via.placeholder.com/800x400.png?text=Lakbay+Pilipinas+Screenshot)

## Tech Stack
- HTML5
- CSS3 (Vanilla, Variables, Keyframes)
- Vanilla JavaScript
- [Leaflet.js](https://leafletjs.com/) (Mapping)
- CartoDB Voyager Map Tiles
- Google Fonts (Fredoka One, Nunito)

## Features
- **3D Globe Intro:** CSS-animated equirectangular globe map.
- **Interactive Map:** Leaflet integration with custom SVG markers.
- **Dynamic Content Panels:** Full details, pros/cons, best months chart, and Google Maps embeds for 12 spots.
- **Gamification:** Digital passport with local storage persistence and stamp sound effects.
- **Champion Screen:** Confetti celebration upon visiting all spots.
- **Accessibility:** Keyboard navigation, ARIA labels, responsive layouts.

## Local Development
Zero build steps required. Simply clone the repository and open `index.html` in any modern web browser.

```bash
git clone https://github.com/[username]/lakbay-pilipinas.git
cd lakbay-pilipinas
# Open index.html in your browser
```

## GitHub Pages Deployment
1. Fork or upload this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under "Source", select **Deploy from a branch**.
4. Select branch: `main`, folder: `/ (root)`.
5. Click **Save**.
6. Your site will be live at: `https://[username].github.io/[repo-name]/`

*Note: A `.nojekyll` file is included to prevent GitHub Pages from processing the site with Jekyll.*

## Credits
Character art style inspired by chunky 3D claymorphic designs (Stumble Guys / Fall Guys aesthetic), implemented purely via inline SVGs.
