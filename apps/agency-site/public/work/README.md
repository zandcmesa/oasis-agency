# Real Work Media Assets

## Source
- **Cornerstone Church:** Live website screenshots from https://cornerstonechurchma.com/ + sermon clip stills from social content packs (August 2024)
- **Foster the City:** Film made for Cornerstone Church's Foster the City launch. Stills, card loop, and English captions (`foster-the-city-launch.en.vtt`)

## Assets (Real artifacts only — no fake UI)

### Cornerstone Church Website
- `cornerstone-site-home.jpg` — Live homepage screenshot (1440px)
- `cornerstone-site-sermons.jpg` — Live sermons listing page
- `cornerstone-site-about.jpg` — Live "Who We Are" page

### Cornerstone Church Sermon Clips (archive, past work)
- `cornerstone-clip-01.jpg` — 9:16 sermon clip still (August 16, 2024 pack)
- `cornerstone-clip-miracles.jpg` — 9:16 sermon clip still ("Neither slumber nor sleep" content)

### Foster the City Promotional Video (current proof for Video campaigns)
- `foster-the-city-launch.mp4` — Final launch promo, web encode (H.264 1280x720, CRF 23, AAC 128k, ~25 MB). Source: `ftc-launch.mp4` master (1080p, 150 MB), kept off the repo.
- `foster-the-city-still.jpg` — Launch promo still (~5s mark, child at window scene)
- `foster-the-city-still-02.jpg` — Launch promo alternate still (~12s mark)

## Usage
The Websites card on the homepage uses the Cornerstone screenshot. The Video campaigns card uses the Foster the City loop and poster. The /work page (with the full Foster film, its captions, and the sermon clip archive) is removed for now; those files stay here so it can be restored from git. Real media only. The Websites card shows the live site screenshot inside a minimal browser frame (`BrowserFrame`) so the landscape screenshot sits cleanly in the card.
