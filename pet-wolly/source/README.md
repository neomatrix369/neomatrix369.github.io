# Making Wolly

[Play Wolly](https://neomatrix369.github.io/pet-wolly/) or explore the browser source for this release.

- [Desktop and pet behaviour](src/wolly.ts) handles mouse and touch input, physics, windows, the demo and the choir.
- [Animation player](src/wollySprites.ts) uses the bundled eSheep64 catalog and exact LiL_Stenly sprite sheet used by the desktop pet.
- [London at night](src/wollyNight.ts) animates the Thames, the wheel, the bus and the lights.
- [Special effects](src/wollyMagic.ts) draws the constellations and snow.
- [Styles](src/wolly.css) and [page](wolly.html) define the desktop.

## Build locally

From this directory in a checkout of the Pages repository, use Node.js 22 and Python 3. The artwork and carols live alongside this directory in the published site.

```sh
mkdir -p public
cp -R ../wolly ../audio public/
npm install --no-save --package-lock=false esbuild@0.28.2
node scripts/build-wolly.mjs
python3 -m http.server 8080 --directory dist/pet-wolly
```

Open [localhost](http://localhost:8080). Click Choir to start the music. The bundled original sheep sprite and animation catalog work offline; the X embed needs internet access.
Click or tap the desktop to start the US Army Chorus. The playlist cycles through [Silent Night](https://commons.wikimedia.org/wiki/File:Silent_Night_(choral).ogg), [Hark! The Herald Angels Sing](https://commons.wikimedia.org/wiki/File:U.S._Army_Band_-_Hark!_The_Herald_Angels_Sing.ogg), [Joy to the World](https://commons.wikimedia.org/wiki/File:Joy_To_The_World.ogg), [Good King Wenceslas](https://commons.wikimedia.org/wiki/File:U.S._Army_Band_-_Good_King_Wenceslaus.ogg) and [Here We Come A-Wassailing](https://commons.wikimedia.org/wiki/File:U.S._Army_Band_-_Here_We_Come_A-wassailing.ogg). Recordings from Christmas With The Chorus are public domain in the US. Silent Night includes added bells. Use Choir to pause or resume, ⏭ to skip and the slider to adjust all five songs (8% by default). The choir sounds slightly left of centre. Gold notes above St Paul’s follow the singing and disappear when muted or paused. Sound separately controls the ferry horn, bus beeps, bells, fireworks and pet sounds. Gold sound waves follow the bridge bus’s double beep. Blue waves spread from the ferry’s horn. Muting Sound or choosing reduced motion hides both effects.

### Wolly’s guided moments

Use **Tour** for 22 live demonstrations with a moving spotlight, voice narration, Back, Next, Pause, Replay and Exit. Arrow keys navigate, Space pauses and Escape exits. **Cute things** plays a short sequence of sheep actions. Sound must be enabled and the browser must have received a user interaction.

The sheep action recordings come from [gSheep Yellow / Yogurt by Oliver B.](https://github.com/Adrianotiger/desktopPet/blob/master/Pets/yellow_sheep/animations.xml). Vocal bleats are synthesized in the browser. The choir starts at the volume shown on the slider and briefly recedes during sheep sounds. Browsers do not expose the operating system’s speaker volume.

Holiday visitors cross the scene occasionally. The Three Kings pause beneath the three named stars of [Orion’s Belt](https://www.mos.org/article/getting-know-orion-belt). Named Codex cameos use [official sprite sheets](https://persistent.oaistatic.com/codex/pets/v1/codex-spritesheet-v4.webp). The penguin costume scales with Wolly.

On each London hour, Sound plays synthesized Westminster chimes and Big Ben’s hour strikes, followed by a quiet church bell. Tour includes a preview. [UK Parliament](https://www.parliament.uk/about/living-heritage/building/palace/big-ben/facts-figures/) describes the real bells.

The Christmas countdown window appears from 25 October through 24 December in London time. During the New Year relay, each city arrival gets a three-burst fireworks welcome and Wolly hops with the matching flag.

### Worldwide New Year fireworks relay

From 10:00 UTC on 31 December 2026 to 11:00 UTC on 1 January 2027, the relay follows eleven representative locations from Kiritimati to American Samoa. Documented show runtimes set proportional display slots; an unavailable runtime uses the median known runtime as a schedule estimate so both ends of the inhabited time-zone range are represented. Fireworks and the matching country pennant appear with each city. The city/runtime references are in [wollyNewYearData.ts](src/wollyNewYearData.ts).
