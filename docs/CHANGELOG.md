# Changelog

## v6.0.11
**Trouble at the Henhouse - Patch** - December 23, 2026
Six 'Little Bones' puzzles that played the wrong song move to other tapes (jD, December 23, 2026). No. 37 (December 22) said 'Yawning or Snarling' but played 'Twist My Arm': its tape has numbered files, not song names, and runs two tracks off the setlist. No. 37 has been played, so it stays as it was.
- **Swapped, same song and same day** (jD's approval by puzzle number), each to a tape whose files carry the song names:
  - No. 39 'Morning Moon' (played 'Yer Not the Ocean'): now House of Blues, Cleveland, May 31, 2009
  - No. 40 'Wheat Kings' (played 'Heaven Is a Better Place Today'): now Ottawa City Hall, July 10, 2004
  - No. 43 'Twist My Arm' (played 'Gift Shop'): now SkyDome, Toronto, June 21, 2003
  - No. 50 'Fiddler's Green' (wrong by the tape's track order): now Abbotsford Centre, August 8, 2009
  - No. 51 'Eldorado' (played 'Twist My Arm'): now House of Blues, Cleveland, November 2, 2012
  - No. 53 'Bobcaygeon' (played 'Lionized'): now Historic Fort York, Toronto, June 23, 2006
- **How they were checked:** Claude Code transcribed each new tape and matched the words to the Handbook's lyrics. The start points are the 30% default until jD sets them on the setup page.
- **Skip list:** the six old tapes and No. 37's are in `data/clip-starts.json`, so no new puzzle uses them for those songs.
- **Still to check:** at least 20 puzzles from No. 87 on have file tags that name a different song.
- **How:** `data/clip-pool.json`, `data/clip-starts.json`, `data/game-schedule-lock.json`; `APPROVED` in `scripts/check-game-schedule.js` (empty it after this push).
- Cache bumped to `hh-v6.0.11`; footer label bumped to v6.0.11 (Trouble at the Henhouse - Patch)

## v6.0.10
**Trouble at the Henhouse - Patch** - December 19, 2026
Umami now measures page speed and catches errors (jD approved the Umami Pro list, December 19, 2026).
- **Umami tag:** every page adds `data-performance="true"` (Core Web Vitals: LCP, INP, CLS, FCP, TTFB) and `data-errors="true"` (uncaught script errors and failed promises). The two page builders that write the tag (`build-show-pages.js`, `build-podcasts.js`) and the templates `build-seo-pages.js` reads have it too. `js/clean-address.js` now also cuts the "?" part out of every piece of text in a speed or error report (an error's message or stack can hold an address), and only checks plain page views for repeats, so those reports are never dropped as one.
- **Privacy:** the Umami paragraph now also says it measures how fast each page loads.
- Cache bumped to `hh-v6.0.10`; footer label bumped to v6.0.10 (Trouble at the Henhouse - Patch)

## v6.0.9
**Trouble at the Henhouse - Patch** - December 19, 2026
The Handbook moves to its own address, https://thehiphandbook.com (jD, December 19, 2026: "i'd like to move away from the prefixes").
- **New address everywhere:** every canonical, share (og) and structured-data address, `sitemap.xml`, `robots.txt`, `llms.txt`, the game share lines, and the Passport card now say thehiphandbook.com. The build scripts that write them (`build-seo-pages.js`, `build-show-pages.js`, `build-podcasts.js`, `build-song-index.js`, `build-sitemap-dates.js`) use it too.
- **Old addresses forward:** www.thehiphandbook.com and the two Netlify addresses 301 to the same path on thehiphandbook.com, and forum-portal.tthpods.com still lands on the claim page (`_redirects`). The old rules that sent thehiphandbook.com to the tthpods address are gone.
- **Fans keep their things (jD, December 19, 2026: "Build the carry-over first"):** a browser keeps what it saves per address, so a plain forward would have reset game streaks, guest Passports and sign-ins. On thehiphandbook.tthpods.com every page now shows the new `moving.html`, whose `js/moving.js` picks up the saved keys listed in `js/carry-keys.js` and hands them, after the "#", to the new `carry-in.html` on thehiphandbook.com. `js/carry-in.js` keeps each one only where the new address has nothing saved under it yet, wipes the "#" part, and opens the page the fan asked for. It also switches off the old address's offline copy. Files and data on the old address (`/data/`, images, `robots.txt`, `sitemap.xml` and the rest) 301. Around mid-February 2027 the block becomes one plain 301, so search engines see a clean permanent move (then use Search Console's Change of Address).
- **Umami:** the tag counts thehiphandbook.com only (`data-domains`). The old addresses never show a page any more, so they have nothing to count.
- **The network's Home Page** link (footer, Yer Hip Links, `llms.txt`, the Radio Show publisher) is now https://tthpods.com/home.
- **Audit:** `audit-site.js` checks own-site addresses against thehiphandbook.com.
- Cache bumped to `hh-v6.0.9`; footer label bumped to v6.0.9 (Trouble at the Henhouse - Patch)

## v6.0.8
**Trouble at the Henhouse - Patch** - December 10, 2026
'Are We Family' joins the setup page: Claude Code writes the puzzles, jD fixes the details and approves them (jD, December 10, 2026: "you write. i review.").
- **New tab** on `/game-setup`: 'Little Bones' and 'Are We Family'. Each draft shows its four groups (easiest first), the evidence for every song (the album, the Countdown place, the live count, or the lyric line), and its red herrings. jD can rename a group, swap a song (picked from the official song list), move a group up or down, add a hidden word or a line under a group, then Approve, or send it back with "Needs a change" and a note.
- **Eight drafts waiting**, Nos. 16 to 23 (Saturdays, March 6 to April 24, 2027), written from the Handbook's own data only. Nothing reaches the game until jD approves, Claude Code pulls, and jD pushes.
- **Scripts:** `check-family-drafts.js` works out each group from the data and proves there's only one way to sort the 16 songs; `send-family-drafts.js` sends drafts to the page (never over one jD has touched, unless he sent it back); `pull-game-setup.js` now also adds approved puzzles to the end of `data/family-puzzles.json`, in number order, rechecked first. A swapped song that no longer fits its group holds the puzzle back for a look.
- **Database:** the setup table keeps a puzzle's groups, and a new `setup_save_puzzle` function saves them, behind the same passphrase (`docs/The Hip Handbook - Game Setup - Are We Family.sql`, applied December 10, 2026; the Rebuild file has it too).
- **Approval list emptied:** `APPROVED` in `scripts/check-game-schedule.js` is back to empty now that v6.0.7 is pushed.
- **Privacy:** "My setup page" now says "the games", not "the daily games" ('Are We Family' is weekly). Nothing new is kept about anyone.
- **How:** `game-setup.html`, `js/game-setup.js`, `css/game-setup.css`, `scripts/check-family-drafts.js`, `scripts/send-family-drafts.js`, `scripts/pull-game-setup.js`, `data/source/family-drafts.json` (not published), `privacy.html`.
- Cache bumped to `hh-v6.0.8`; footer label bumped to v6.0.8 (Trouble at the Henhouse - Patch)

## v6.0.7
**Trouble at the Henhouse - Patch** - December 10, 2026
Tomorrow's 'Little Bones' clip, with jD's approval (jD, December 10, 2026).
- **No. 26 'One Night in Copenhagen'** (December 11) starts where jD set it on the setup page, not 30% in. It may already be in play east of Toronto, so it went through `APPROVED` (empty it after this push).
- **Schedule check:** `APPROVED` now also covers a changed detail (a clip's start point) on a day that may already be in play. Before, it only covered a swapped puzzle, and such a change always failed.
- **How:** `data/clip-starts.json`, `data/clip-pool.json`, `scripts/check-game-schedule.js`.
- Cache bumped to `hh-v6.0.7`; footer label bumped to v6.0.7 (Trouble at the Henhouse - Patch)

## v6.0.6
**Trouble at the Henhouse - Patch** - December 10, 2026
Start points for the two swapped 'Little Bones' tapes (jD, December 10, 2026).
- **Start points** set by jD on the setup page for No. 27 'We Want to Be It' (Halifax, 2013) and No. 33 'Nautical Disaster' (Boston, 1994), the tapes swapped in v6.0.5. No. 26 still keeps the 30% start: it may already be in play.
- **Approval list emptied:** `APPROVED` in `scripts/check-game-schedule.js` is back to empty now that the v6.0.5 swaps are pushed.
- **How:** `data/clip-starts.json`, `data/clip-pool.json`, `scripts/check-game-schedule.js`.
- Cache bumped to `hh-v6.0.6`; footer label bumped to v6.0.6 (Trouble at the Henhouse - Patch)

## v6.0.5
**Trouble at the Henhouse - Patch** - December 10, 2026
jD's first week of 'Little Bones' clips from the setup page (jD, December 10, 2026).
- **Start points** set by jD for Nos. 28 to 32 (December 13 to 17), pulled from the setup page with `scripts/pull-game-setup.js`. His pick for No. 26 (December 11) waits: that puzzle may already be in play east of Toronto, and he hasn't approved changing it mid-day.
- **Two wrong songs swapped** (jD's approval by puzzle number): No. 27 'We Want to Be It' moves from the June 28, 2013 Hengelo tape to Halifax Metro Centre, February 2, 2013, and No. 33 'Nautical Disaster' from the September 21, 2015 Minneapolis tape to the Orpheum Theatre, Boston, November 10, 1994. Both old tapes have numbered files, not song names, and play a different song at that track. They're now on the skip list in `data/clip-starts.json`, so no new puzzle uses them. Their start points are still the 30% default until jD sets them.
- **How:** `data/clip-starts.json`, `data/clip-pool.json`, `data/game-schedule-lock.json`; `APPROVED` in `scripts/check-game-schedule.js` (empty it after this push).
- Cache bumped to `hh-v6.0.5`; footer label bumped to v6.0.5 (Trouble at the Henhouse - Patch)

## v6.0.4
**Trouble at the Henhouse - Patch** - December 10, 2026
A setup page for jD, so he can set up 'Little Bones' clips from his phone (jD, December 10, 2026). Puzzles No. 22 (December 7) and No. 23 (December 8) played the wrong song: Nos. 21 onward started 30% into the track because nobody had picked their start points, and the Hip Archive's track list can be a track off (the January 10, 2015 Toronto tape plays 'Courage (for Hugh MacLennan)' where it says 'Looking for a Place to Happen').
- **Game Setup** (new, `/game-setup`, not linked anywhere, kept out of search): signed in with jD's passphrase. For each 'Little Bones' puzzle still to come it plays the whole tape with a bar to jump anywhere, sets where the clip starts ("Start here", nudges of 1 and 5 seconds), and plays exactly what players hear on each try (2, 4, 8, 15, and 30 seconds). Each puzzle can be saved, marked "Wrong song", or marked "Come back later", with a note. Played puzzles can be heard but not changed.
- **Where picks go:** a new closed table, `setup_picks`, that only three new database functions can reach, each checking the passphrase (`setup_sign_in`, `setup_list_picks`, `setup_save_pick`). Wrong passphrases count against the same per-address limit as membersHIP sign-ins. Supabase logins stay off. The change is `docs/The Hip Handbook - Game Setup.sql`, and the Database Rebuild file has it as step 9b.
- **Into the game:** `node --env-file=.env scripts/pull-game-setup.js` (new) copies saved start points for puzzles not yet played into `data/clip-starts.json`, then `build-clip-pool.js` as before. Start points aren't part of the game lock. "Wrong song" marks are only listed: swapping a scheduled recording still needs jD's say-so by puzzle number.
- **Privacy:** a short "My setup page" section on the privacy page.
- **How:** `game-setup.html`, `js/game-setup.js`, `css/game-setup.css` (not precached: it's for jD only), `scripts/pull-game-setup.js`, `_headers` (noindex), `privacy.html`, `docs/The Hip Handbook - Game Setup.sql`, `docs/The Hip Handbook - Database Rebuild.sql`.
- Cache bumped to `hh-v6.0.4`; footer label bumped to v6.0.4 (Trouble at the Henhouse - Patch)

## v6.0.3
**Trouble at the Henhouse - Patch** - December 3, 2026
The text size button gets a third size and says what it does (jD, December 3, 2026).
- **Text size: Big, Bigger, Biggest:** the button now reads "Text size" with the size it is on underneath, in place of the "Aa" circle. Each tap moves one step: Big (the normal size), Bigger (about 15% bigger, the old Large), Biggest (about 30% bigger, new), then back to Big. The button fills gold when the text is above Big, and its own words stay the same size so the menu bar never moves. Anyone who picked Large in v6.0.1 lands on Bigger. The choice stays on the device (`tth_text_size`: nothing, `large`, or `xlarge`) and applies before the page draws. The '(Un)Locked' tiles grow with Biggest too. Umami keeps the event names Regular, Large, and Extra Large, so the counts carry on. The privacy page says "Bigger or Biggest".
- **How:** `js/shared-footer.js` (the button), `js/clean-address.js` (applies Biggest in the `<head>`), `css/shared.css` (`html.text-xlarge` and the button), `css/unlocked.css`; `privacy.html`.
- Cache bumped to `hh-v6.0.3`; footer label bumped to v6.0.3 (Trouble at the Henhouse - Patch)

## v6.0.2
**Trouble at the Henhouse - Patch** - December 3, 2026
Two fixes after players found the games confusing (jD, December 3, 2026).
- **'Mystery' colours:** the boxes and keys now use Wordle's dark-mode colours, so anyone who plays Wordle reads them at a glance: green is the right letter in the right spot, yellow is in the word in another spot, grey is not in the word, all with white letters. The bar (green) and dot (yellow) stay, so colour is still never the only clue. Keys not in the word stay dark and faded. The copied score uses Wordle's squares (green, yellow, black) and the score card the same colours. Scores shared December 1 to 3 keep the old squares. Gold and red leave the game's boxes (jD, December 3, 2026: off-brand colours are fine here).
- **'(Un)Locked' Shuffle:** now a real button with an icon, "Shuffle letters", first in the row under the scrambled word, instead of a small text link between Clear and "Unscramble it for me".
- **How:** `css/mystery.css`, `js/mystery.js`, `mystery.html` (How it works); `unlocked.html`, `css/unlocked.css`.
- Cache bumped to `hh-v6.0.2`; footer label bumped to v6.0.2 (Trouble at the Henhouse - Patch)

## v6.0.1
**Trouble at the Henhouse - Patch** - December 2, 2026
New rules for '(Un)Locked' and a text size button on every page (jD, December 2, 2026).
- **'(Un)Locked' rules 5:** you start on 100 with word 1 on the board, scrambled, and can guess the song at any time. Unscrambling a word yourself is free; "Unscramble it for me" costs 5. A wrong guess costs 10 and opens the next word, and "Next word" opens it for the same 10 without a guess. Words left scrambled stay on the board to work on (tap a word's letters to switch to it). A miss after word 5 opens the album hint (or the year, for a title track), then one last guess. The lowest winning score is 25. A loss still keeps 1 point for each word unscrambled without help. The 10-second clock, the 10 to open a word, the start card, and the blind guess are gone.
- **'(Un)Locked' word order:** the longest of the first four words shows first, so the word everyone sees first is a hard one; the giveaway stays last. Only the order on screen changes: `data/trunk-pool.json` and the game lock are untouched.
- **'(Un)Locked' Shuffle:** a button under any scrambled word mixes its letters for a fresh look, free and as often as you like.
- **'(Un)Locked' squares and stats:** new squares for a word left scrambled (white) and a Next word skip (fast-forward). The wins chart counts words showing (1 to 5, then the hint); old blind wins count in the 1 row. A game half played when the update lands finishes on the rules it started under (rules 4, clock and all).
- **Text size** (new): an "Aa" button in the menu bar on every page with the menu, and at the top corner of the home page, switches between Regular and Large (about 15% bigger). The choice stays on the device (`tth_text_size`) and applies before the page draws, so nothing jumps. The '(Un)Locked' tiles grow with it. The privacy page says so.
- **How:** `js/unlocked.js` (`RULES = 5`), `unlocked.html`, `css/unlocked.css`; `js/shared-footer.js` (the button), `js/clean-address.js` (applies Large in the `<head>`), `css/shared.css` (`html.text-large`); `privacy.html`.
- Cache bumped to `hh-v6.0.1`; footer label bumped to v6.0.1 (Trouble at the Henhouse - Patch)

## v6.0
**Trouble at the Henhouse** - December 1, 2026 ('Mystery' opens December 1)
The first release of v6, on "Trouble at the Henhouse". Every show The Hip played gets its own page, the map is rebuilt around them, and the site gets a menu and search on every page, a sixth daily game, the band's story, and a page for any day of Hip history.
- **About This Map** (`/about-this-map`, new) replaces the Tour Map, and `/tour-map` forwards there. The map scrolls with the page (two fingers on a phone), with one pin a city, because setlist.fm puts every venue at its city's centre. Search, and browse by year, tour, and place. Old `#play=` and `#show=` links still open the right show. The old tour map files stay, marked noindex, until v6.1 (jD, November 5, 2026).
- **Show, venue, and city pages** (new): 1,099 show pages, 712 venue pages, and 307 city pages. A show page has the setlist with every song linked to its song page, the player and the "Keep playing in its own window" button when there is a recording, video when there is one, where the night fell on its tour, I Was There, and the setlist.fm credit.
- **Podcast episodes on 17 show pages** (jD, November 12, 2026): the 15 Yer Hipstories: Reflections From The Final Tour episodes on their Man Machine Poem nights, the Bathouse Finale and 'That Night in Kingston: Nine Years Later' on Kingston, August 20, 2016, the "March 25th 1995" podUMENTARY on Saturday Night Live, March 25, 1995, and both Live Between Us episodes on Cobo Arena, Detroit, November 23, 1996. jD edits them by hand in `data/show-episodes.json`.
- **Menu and search on every page:** a search box and the six home page sections (Shuffle, Games, Listen, Live Shows, Watch, and Dig Deeper) at the top of every page. Wide screens get a button for each section, phones get one Menu button (jD, November 12, 2026). Away from the home page, a show in the search results opens its show page. Not on the 404, offline, or membersHIP claim pages, or the old tour map.
- **Song pages:** tap a year's bar on the plays chart (or pick the year) to list that year's shows under the chart.
- **'Mystery'** (`/mystery`, new), the daily word game: one hidden word a day from the world of The Hip, 5 to 8 letters, six tries. A gold box with a bar is the right letter in the right spot, a red box with a dot is in the word somewhere, dark is not in the word, so colour is never the only clue. After the game, a line says where the word comes from (a song title, a lyric, an album, or the band). 399 words to January 3, 2028, append-only and locked like the other games. Opens Tuesday, December 1, 2026 (puzzle One). The Games page now has six tabs (two rows of three, one row of six from 1100px wide). Saved on the device only (`tth_mystery_v1`), and the privacy page says so.
- **About The Hip** (jD, November 21, 2026): the band's story on the home page, under the search and above On This Day. The short version shows, and "Read the whole story" opens the long one in place: Kingston, the records, on the road (with jD's Another Roadside Attraction 1993 memory), 2016, after, and the five. The search-engine data on Discography, Top 40, Setlists, and Lyrics no longer gives an end date for The Hip (jD, November 21, 2026).
- **On This Day** (`/on-this-day`, new): the web version of the Mac widget, for Windows and phones. Any day of Hip history with every event on it (shows with red play marks, releases, episodes, birthdays, and more), arrows to move day by day, Back to today, a countdown to the next live stream, and a Listen on picker kept on the device. It installs as its own app in Chrome and Edge. The facts it shares with the widget live in `data/on-this-day-extras.json` (words approved by jD, November 24, 2026).
- **Another Roadside Attraction tour labels** (jD, November 24, 2026): Vancouver, July 13, 1995 and Craven, July 17, 1995 are now Another Roadside Attraction 1995, and Kingston, September 2, 1993 is no longer filed under Another Roadside Attraction 1993. Two 'Bring It All Back' puzzles (872 and 903, in 2029) show the right tour hint; the show and date in each are unchanged.
- **'Grace, Too' share card** remade: the live card still said 719 plays and a December 9, 1993 debut after v5.13.3 fixed the page.
- **Short address** (jD, November 26, 2026): thehiphandbook.com and www.thehiphandbook.com, bought at WHC, forward every page to the same page here with a permanent redirect, over https. The domain runs on Netlify DNS with its own Let's Encrypt certificate. Shipped on its own in eab728e1, without a version number. **How:** `_redirects`.
- **How:** `about-this-map.html`, `mystery.html`, `on-this-day.html`, and `on-this-day.webmanifest` (new); `js/about-this-map.js`, `js/show-page.js`, `js/site-search.js`, `js/mystery.js`, `js/on-this-day.js` and their styles (new, precached); `scripts/build-show-pages.js`, `scripts/build-mystery-pool.js`, and `scripts/build-on-this-day.js` (new, in the pipeline in `CLAUDE.md`); `js/shared-footer.js` (the menu, whose `SECTIONS` the audit checks against `index.html`); a `noTour` fix type in `scripts/apply-setlist-corrections.js`; `scripts/build-sitemap-dates.js` reads the author date, so moving a branch keeps the dates; `_headers` sends `.webmanifest` files as `application/manifest+json`; `llms.txt`, `privacy.html`, and the sitemap list the new pages.
- Cache bumped to `hh-v6.0`; footer label bumped to v6.0 (Trouble at the Henhouse)

## v5.13.4
**Titanic Terrarium - Patch** - November 29, 2026
"Hipeponymous" released November 8, 2005, not November 1 (jD, November 29, 2026), the same day as "Yer Favourites" (fixed in v5.13.3).
- **Discography:** the box set's release date, in `data/discography.json` and `js/discography-app.js`.
- **Words Into Birds:** the clue for HIPEPONYMOUS in puzzle No. 7 (January 2, 2027, not yet played) now reads "Box set released November 8, 2005". jD approved the change by puzzle number; the game lock was updated with it (`check-game-schedule.js --update-lock`).
- Cache bumped to `hh-v5.13.4`; footer label bumped to v5.13.4 (Titanic Terrarium - Patch)

## v5.13.3
**Titanic Terrarium - Patch** - November 29, 2026
Two facts fixed (jD, November 29, 2026), found when the On Shuffle Fact Checker set the Handbook beside its new copy of Hipbase and jD's Shownotes checked facts.
- **'Grace, Too' first played live July 1, 1994, Molson Park, Barrie**, not December 9, 1993 at The Phoenix Concert Theatre, Toronto. setlist.fm lists 'Grace, Too' third at the Phoenix; Hipbase has the same night, in the same order, without it, and marks the July 1, 1994 show as its live debut. jD ruled to go with Hipbase. The Phoenix setlist now has 14 songs, and 'Grace, Too' is at 718 shows in the setlists on record (was 719).
- **"Yer Favourites" released November 8, 2005**, not November 1 (jD's Shownotes checked fact).
- **How:** a `keepSongs` fix for show `23effcff` in `data/setlist-corrections.json`, then `apply-setlist-corrections.js` and the rebuilds it lists, and `build-seo-pages.js` (the 'Grace, Too' song page). The date in `data/discography.json` and `js/discography-app.js`.
- Cache bumped to `hh-v5.13.3`; footer label bumped to v5.13.3 (Titanic Terrarium - Patch)

## v5.13.2
**Titanic Terrarium - Patch** - November 29, 2026
Four album facts fixed on the Discography page (jD, November 29, 2026), from jD's review of the On Shuffle Fact Checker's checked facts.
- **"The Tragically Hip" (EP):** three singles, not two. 'Last American Exit' (1988) is the third, after 'Small Town Bringdown' and 'Highway Girl', as Wikipedia lists them.
- **"Up to Here":** Canadian chart peak is No. 13 (RPM, February 1990), not No. 9, as Wikipedia has it.
- **"In Between Evolution":** recorded in Seattle, at Studio X (Heart's old Bad Animals studio, renamed in 1997), not The Bathouse and The Warehouse in Vancouver. The Warehouse was "World Container". Michael Barclay's "The Never-Ending Present" (page 257) and Wikipedia agree.
- **"Man Machine Poem":** recorded, mixed, and mastered before Gord Downie's terminal brain cancer diagnosis, not after it (Barclay, page 356).
- **How:** `js/discography-app.js`.
- Cache bumped to `hh-v5.13.2`; footer label bumped to v5.13.2 (Titanic Terrarium - Patch)

## v5.13.1
**Titanic Terrarium - Patch** - November 26, 2026
Save image works in Safari (found by jD, November 26, 2026). On the Games page, pressing Save image under a share card did nothing in Safari, however many times it was pressed. Chrome saved it fine.
- **Why:** each game on the Games page runs in a frame, and Safari counts saving the card (a picture the page makes itself, at a blob: address) as loading it in that frame. The site's security rules only let the site's own pages into frames, so Safari refused it. It had been that way since the Games page arrived in v5.11.
- **Fix:** `frame-src` in `_headers` now allows `blob:` as well as the site's own pages. Only the Handbook's own code can make a blob: address, so nothing from outside gets in. This covers the cards in all five games, the song cards, and the Passport card.
- **Guard:** `audit-site.js` fails if a script saves a card this way and `frame-src` doesn't allow `blob:`.
- **How:** `_headers`, `scripts/audit-site.js`.
- Cache bumped to `hh-v5.13.1`; footer label bumped to v5.13.1 (Titanic Terrarium - Patch)

## v5.13
**Titanic Terrarium** - November 26, 2026
A live show keeps playing while you browse (jD, November 26, 2026). A show played from the shuffle machine, Show of the Day, a setlist, or anywhere else opens the Tour Map player, and it stopped as soon as a fan went to another page, because the browser stops a page's sound when the page closes.
- **Pop-out player:** the Tour Map player has a new button, "Keep playing in its own window". It moves the show to a small window at the same track and second, and the map's player closes. The fan browses and plays the games in the main window while the show plays in the small one. On a phone the small window opens as a new tab.
- **The small window** (`/player`, new) is the same player, laid out to fill the window, with the tracklist open. It has no site menu or footer on purpose: a link opening another page there would stop the show. Most browsers want a tap before a new window plays sound, so it may say "Tap play to keep the show going", and that tap picks up at the same second. The x stops the show and closes the window. Popping out again reuses the same window.
- **One show at a time:** when a show starts in any Handbook window or tab, any other show that is playing pauses. A 'Little Bones' clip pauses the show too, and the show stays paused until the fan presses play (jD, November 26, 2026). The windows tell each other inside the fan's own browser, so nothing new is collected and `privacy.html` is unchanged.
- **Kept out of search:** `/player` is marked noindex and left out of the sitemap. `llms.txt` lists it.
- **How:** `player.html`, `js/player-page.js`, and `css/player.css` (new, precached), `js/tour-map-player.js` (starts partway through a show, the pop-out button, one show at a time, no bottom padding when the player sits in the page), `tour-map.html` and `css/tour-map.css` (the button, which says what it does: an icon alone wasn't clear, jD, November 26, 2026; on a phone it has its own row), `js/little-bones.js`, `llms.txt`.
- Cache bumped to `hh-v5.13`; footer label bumped to v5.13 (Titanic Terrarium)

## v5.12.3
**Emergency - Patch** - November 24, 2026
The weekly live nights for The Hip Handbook - On This Day, the Mac widget that ships with the January Yer Letter (Friday, January 1, 2027).
- `data/on-this-day-schedule.json` (new): the weekly live nights the On This Day Mac widget reads once a day. It shows "<show> is live tonight at 8pm ET." on each night (jD, November 24, 2026):
  - The Tragically Hip Album Countdown: Mondays, January 4 to April 5, 2027 (14 nights)
  - The Tragically Hip On Shuffle - Live Stream: Wednesdays, April 14 to June 9, 2027
  - Yer Hipstories: Another Roadside Attraction: Mondays, June 14 to August 23, 2027, skipping July 5 and August 2 (nine nights)
  - The Tragically Hip On Shuffle - Live Stream: Wednesdays from September 1, 2027, with no end date yet
- To move, skip, or end a week after the widget is out, edit this file and push: the widget picks it up within a day. A file that doesn't read right is ignored, and the widget keeps its built-in copy.
- No page changes and nothing new collected: the widget only reads this public file, so `privacy.html` is unchanged.
- Cache bumped to `hh-v5.12.3`; footer label bumped to v5.12.3 (Emergency - Patch)

## v5.12.2
**Emergency - Patch** - November 23, 2026
The Radio Show catches up with RedCircle (jD, November 23, 2026). The pages had not been rebuilt since v5.7 (November 5), so the last three On Shuffle episodes were missing, and 23 listed episodes linked to RedCircle pages that no longer open them.
- **Three new episodes:** The Tragically Hip On Shuffle - Live Stream for 'Thugs' (November 9), 'Locked in the Trunk of a Car' (November 16), and 'As Makeshift as We Are' (November 23). On Shuffle now lists 42.
- **105 episodes are off the feed:** jD took them off RedCircle. 23 of them were on the pages (among them Interview Series 001 to 003, the Pete Van Dyk, 50 Mission, Dale Robertson, Nathan Astin, and Tribute Singers conversations, Yer Letters #1 to #3, three podLists, and the "March 25th 1995" podUMENTARY), and their links landed on RedCircle's show page, not the episode. They come off with the rest.
- **168 titles follow RedCircle's new ones,** in house style ('Song Fifteen', quoted album titles, "It's A Good Life - Curtain Up").
- **The conversations stay on the Interview Series:** jD retitled them "Introduce Yerself - <name>", which the sorting rules didn't know, so 12 would have gone back to their original shows. A new rule keeps every "Introduce Yerself - " episode on the Interview Series, filed by its RedCircle season under the show it was recorded on (jD's ruling, November 5). "Introduce Yerself: <name>" matches too (jD, November 23, 2026). The Interview Series now lists 15, and its About text calls the Fully & Completely ones "the Introduce Yerself conversations" (it said "the Hipstories").
- **Weekly feed check:** `.github/workflows/podcast-feed-check.yml` (new) runs `build-podcasts.js --fetch --check` (new) every Monday at 10am Toronto. If an episode is new, gone, retitled, or redated, the run fails and GitHub emails jD with the list. It changes nothing and commits nothing.
- **Feed guard:** `--fetch` refuses a feed with under 250 episodes (it was 300, and the feed now has 280).
- **How:** `scripts/build-podcasts.js`, `data/podcast-feed.json` (fetched), `data/podcast-shows.json`, `.github/workflows/podcast-feed-check.yml`, `CLAUDE.md` (the 60-day note now names all three workflows). `podcasts.html` and `podcasts/*.html` rebuilt.
- Cache bumped to `hh-v5.12.2`; footer label bumped to v5.12.2 (Emergency - Patch)

## v5.12.1
**Emergency - Patch** - November 21, 2026
Every song has its own link preview (jD, November 21, 2026; SEO audit SEO-16). Shared on Facebook, Messenger, or iMessage, a song link used to show the same band photo as every other song. It now shows that song's own card: the title, the record it came from, times played live, plays by year, debut and latest, and the fan ranking.
- **One design:** the picture is the Facebook-size card the song page already makes with "Make the card", so the preview and a fan's own card match. Its alt text is the card's own words.
- **How it's made:** `scripts/build-og-cards.js` (new) serves the site on jD's Mac, opens each song page in headless Google Chrome, presses "Make the card", and saves a JPEG in `assets-optimized/og/song/`, 189 in all (about 18 MB). Each file name carries a fingerprint of the song's data and the card code, so a changed card gets a new name (pictures keep for a week) and only changed cards are made again (all 189 take about 25 seconds). `--check` reports without Chrome. It runs before `build-seo-pages.js` in the data pipeline (`CLAUDE.md`, step 9).
- **Kept JPEG, no WebP:** link-preview robots read JPEG, and no page shows these pictures, so `build-webp.js` skips the folder, as it does the band link-preview photo.
- **Guard:** `audit-site.js` fails if a page's preview picture on this site has no file.
- **How:** `scripts/build-og-cards.js`, `data/og-cards.json` (written by it, left out of the published site), `scripts/build-seo-pages.js` (each song's og:image and og:image:alt), `scripts/audit-site.js`, `scripts/build-webp.js`, `scripts/netlify-publish.js`, `CLAUDE.md`. `song/*.html` rebuilt.
- Cache bumped to `hh-v5.12.1`; footer label bumped to v5.12.1 (Emergency - Patch)

## v5.12
**Emergency** - November 21, 2026
jD's rulings on the November 2026 SEO audit (`audits/The Hip Handbook - SEO Audit - November 2026.md`, section 6), and a fix for a jump v5.11.6 made worse.
- **No jump on /setlists, /lyrics, and /top-40:** v5.11.6 stopped the header shrinking, but that left the band photo at the foot of the page on screen while the list loaded, then pushed it down (layout shift 0.444 on /setlists, up from 0.362). Each of the three pages now names its view on the page, so its own section shows from the first paint and holds a screen's height while the list loads; the photo starts below the screen.
- **Titles lead with the band** (jD, November 21, 2026; the song-title names stay as each page's heading): "The Hip Handbook - A Fan Archive for The Tragically Hip" (home), "The Tragically Hip Discography", "The Tragically Hip Lyrics Search", "The Tragically Hip Setlists, Every Live Show", "Fan-Ranked Top 40 Songs by The Tragically Hip", "The Tragically Hip Live Stats", "The Tragically Hip Tour Map, Every Live Show", and "Every Song by The Tragically Hip", each with " - The Hip Handbook" where it fits.
- **Google Search Console:** the home page carries Google's verification line, so jD can verify the site and submit the sitemap.
- **Maple leaf favicon as a file:** the 🍁 every page used was written inside the page, which Google can't use for search results. It is now `/favicon.svg`, linked from all 223 pages (jD, November 21, 2026: the maple leaf, not the TTH circle). `/favicon.ico` is unchanged.
- **The membersHIP sign-up page is out of search** (jD): `/forum-invite` is marked noindex and left out of the sitemap (220 addresses). The Passport stays in.
- **Band data:** the `dissolutionDate` is gone from the band's details on the Discography, Lyrics, Setlists, and Top 40 pages (jD: it should come out), and the band now points to its Wikipedia page there and on every song page.
- **One name for the recordings:** "The Hip Archive", the archive's own title, on the song pages and their descriptions, the Songs list, Little Bones, the home page's Show of the Day, the tour map, and Yer Hip Links (it was "The Tragically Hip Archive" in some places and "the Hip Archive" in others).
- **AI training crawlers blocked** in `robots.txt` (jD): GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, meta-externalagent, and Bytespider. Search engines, and assistants fetching a page because a person asked, are still welcome.
- **No italics anywhere** (guide v8.1): photo credits on the Discography pages, the music video notes, and 14 smaller notes (no setlist yet, cover songs, date notes, empty On This Day, and the rest) are upright now.
- **`llms.txt`:** the Passport is listed at `/my-shows`, its real address.
- **How:** `scripts/build-seo-pages.js` (titles from `seo` in `FEATURE_VIEWS`, the view class on `<body>`, the band's Wikipedia link), `js/discography-app.js`, `css/discography.css`, the page titles in `index.html`, `discography.html`, `live-stats.html`, `tour-map.html`, and `song.html`, `forum-invite.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `favicon.svg` (new, precached), every page's icon line and `scripts/build-podcasts.js`, the italic rules in five style sheets, `music-videos.html` and `js/home.js`. Generated pages rebuilt.
- Cache bumped to `hh-v5.12`; footer label bumped to v5.12 (Emergency)

## v5.11.6
**An Inch an Hour - Patch** - November 21, 2026
Song pages get found. From the November 2026 SEO audit (`audits/The Hip Handbook - SEO Audit - November 2026.md`): nothing on the site linked to the 189 song pages except the Songs list, and nothing linked to the Songs list except the song pages, so search engines found them only through the sitemap (SEO-01).
- **Songs on the home page:** a new card in Listen, "Every Song" over "Songs", opens the list of every song.
- **Live Show Stats links to song pages:** the most-played, openers, closers, one-timers, longest gaps, and never-played lists now open `/song/<slug>`, not the old Discography address. Covers and anything not on the official song list stay as plain text.
- **Song pages link to each other:** every song page has a "More from "<album>"" card with plain links to the other songs first released on that record, in track order (186 of 189 songs; three are alone on their record).
- **The Songs list is in the page itself:** `/song` carries every song as a plain link in the HTML as sent, so search engines and AI assistants that don't run scripts see the whole list. The script redraws it with the filter as before.
- **No more "no live performances" on played songs:** every song page had a hidden line saying "No live performances on record for this one", even 'Bobcaygeon'. Readers that ignore "hidden" could take it at face value. It is now in the page only for the 19 songs it's true for (SEO-05).
- **New song page titles** (jD, November 21, 2026): `'Bobcaygeon' by The Tragically Hip - The Hip Handbook`, in place of `'Bobcaygeon' - Song - The Hip Handbook`, so the band's name is where people search for it. A title over 60 characters drops " - The Hip Handbook" (SEO-07).
- **No jump on /setlists, /lyrics, and /top-40:** the page script hid the Discography's search, stats, and menu after loading, so everything below jumped up (layout shift 0.36 on /setlists). The three pages now start that way.
- **No jump on the games:** each game page holds the footer below the screen while the game loads (layout shift 0.34 on 'Bring It All Back'). Not inside the Games page, whose frames grow to fit each game.
- **How:** `index.html`, `js/live-stats.js`, `scripts/build-seo-pages.js` (titles, "More from", the never-played line, the Songs list, view mode), `song.html`, `js/song.js` (`songTitle` and `NEVER_TEXT`, in step with the build script), `css/song.css`, `css/bring-it-all-back.css`. `song/*.html`, `song.html`'s list, `lyrics.html`, `setlists.html`, and `top-40.html` rebuilt with `build-seo-pages.js`.
- Cache bumped to `hh-v5.11.6`; footer label bumped to v5.11.6 (An Inch an Hour - Patch)

## v5.11.5
**An Inch an Hour - Patch** - November 21, 2026
Two fixes to 'Are We Family', found in the launch screenshot on the day Puzzle One opened.
- **No more split titles:** song titles on the tiles broke in the middle of a word ('Long Time Run-ning', 'Springtime in Vien-na'), because the tiles let the browser hyphenate anywhere. Titles now wrap between words only. On phones, a tile whose longest word won't fit ('Bumblebee', 'Attawapiskat') shrinks its own text just enough, never below 9 pixels. Only a word that still won't fit after that may break, with a hyphen: 'Transformation' on a 375-pixel phone, and five long words ('Attawapiskat', 'Copenhagen', 'MacLennan', 'Transformation', and 'Wherewithal') on the narrowest phones (320 pixels).
- **Puzzle numbers spelled out** (jD, November 3, 2026): "Puzzle No. 1" is now "Puzzle One" in the heading, the share text, the share card, the card's alt text, and the share sheet title.
- **Checked** with every song title in the puzzle pool at 320, 375, 390, and desktop widths: nothing spills out of a tile.
- **How:** `fitTiles()` in `js/are-we-family.js`, `hyphens: manual` with an `.aw-hy` exception in `css/are-we-family.css`.
- Cache bumped to `hh-v5.11.5`; footer label bumped to v5.11.5 (An Inch an Hour - Patch)

## v5.11.4
**An Inch an Hour - Patch** - November 20, 2026
The shuffle machines match the rest of the Handbook (jD, November 20, 2026: they looked off next to the more refined look of the site).
- **New look:** each machine is now a card like On This Day, with a small caps label like Show of the Day. The red cabinet, bulbs, lever, gold arrows, and 3D title are gone. The reels are three dark wells with the middle row between two thin Gold lines, in place of the white windows. The Shuffle button is the same red pill as "Play this show" and sits straight under the reels, with the pick under it. Two greys that are not on the brand list (`#5a5a5a`, `#6e6e6e`) are gone with the cabinet.
- **Same height:** on wide screens the two machines now stay the same height after a spin. Before, the Song Shuffle machine grew to fit its links and the pair went uneven.
- **No drum roll** on the Handbook (jD, November 20, 2026). The ticks as the reels pass, the clunk as each one lands, and the bell on the reveal stay. The reels still take 8 seconds. The drums stay in the On Shuffle stream app.
- **Headings:** the section headings (Shuffle, Games, Listen, and the rest) are header-sized now, with more room above each group (jD, November 20, 2026). The same headings on the Discography, Lyrics, Setlists, and Top 40 pages grow with them.
- **No italics:** the photo credit under the band photo and the "Today's pick" line in Show of the Day are upright now (guide v8.1: no italics anywhere).
- **How:** `css/shuffle-machine.css` rewritten, `js/shuffle-machine.js` no longer builds the bulbs, lever, or arrows and has no drum roll, `.nav-group-title` in `css/shared.css`, `css/home.css`, and `index.html`.
- Cache bumped to `hh-v5.11.4`; footer label bumped to v5.11.4 (An Inch an Hour - Patch)

## v5.11.3
**An Inch an Hour - Patch** - November 20, 2026
The shuffle machines no longer squeeze on mid-size screens.
- **Fix:** v5.11.2 put the two machines side by side from 900 pixels wide, but below 1100 the home page's column is only 640 pixels, so each machine shrank to 290 and reel text like "Saskadelphia" and "Amsterdam, Netherlands" spilled out of its reel (found on the live site at 1024 pixels). They now sit side by side only from 1100 pixels up, and stack at the full 400 below that.
- **Checked** after a spin at 1024 and 1100 pixels wide, with the site's real security headers: 400 pixels each, no reel text spilling, no sideways scroll.
- Cache bumped to `hh-v5.11.3`; footer label bumped to v5.11.3 (An Inch an Hour - Patch)

## v5.11.2
**An Inch an Hour - Patch** - November 20, 2026
The shuffle machines sit in proportion with the rest of the home page (jD, November 20, 2026: everything else looked undersized next to them).
- **Size:** each machine is capped at 400 pixels wide, and everything inside it shrinks with it. On a wide screen each was 552 by 596 pixels with a 42-pixel title; now 400 by 453 with a 28-pixel title, side by side in the middle of the row, from 900 pixels wide up. Phones were already narrower than 400, so they only lose a little title size.
- **Checked** at 375, 768, and 1440 pixels wide after a spin: no reel text cut off and no sideways scroll.
- **How:** `css/shuffle-machine.css` only.
- Cache bumped to `hh-v5.11.2`; footer label bumped to v5.11.2 (An Inch an Hour - Patch)

## v5.11.1
**An Inch an Hour - Patch** - November 20, 2026
The Games page shows its games again.
- **Fix:** in v5.11 every game on the Games page was a blank box on the live site. The site's security policy said `frame-src 'none'`, which stops any page being shown inside another, the site's own included. The local preview ignores that policy, so the testing missed it. It now says `frame-src 'self'`: the site can show its own pages inside itself, and outside sites are still blocked. `frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN` are unchanged, so no other site can show the Handbook inside theirs.
- **Game heights:** each game's box now follows where the game's content ends. Before, it used a measure that is never less than the box itself, so a box could grow while a game loaded but never shrink back, and the short "Opens Saturday" screens sat in an empty 900 pixel box. Checked: all five fit their content, and a box grows and shrinks as a game's content does.
- **Guard:** `audit-site.js` now fails if the policy stops the site framing its own pages.
- **Tested** this time on a local server that sends the site's real security headers, the step that would have caught it.
- Cache bumped to `hh-v5.11.1`; footer label bumped to v5.11.1 (An Inch an Hour - Patch)

## v5.11
**An Inch an Hour** - November 20, 2026
All five games on one page, so fans can play them in a row without going home in between (jD, November 20, 2026).
- **The Games page:** `/games` has five tabs: Bring It All Back, (Un)Locked, Little Bones, Are We Family, and Words Into Birds. Each tab shows where the fan stands today: Done, Started, New today (or New this week), or when it opens. It reads each game's saved game on the fan's device and never changes it, and it updates the moment a game saves.
- **Playing:** the game sits under the tabs at its full height, so the whole page scrolls as one, and the tabs stay at the top of the screen. A game loads the first time its tab opens and keeps its place when you switch away and back. The page opens on the game in the address (`/games#little-bones`), or else the first one not done today. On phones the tabs slide sideways.
- **Inside the Games page,** each game keeps its title and instructions and drops the Home link, footer, and sign-in bar. A link inside a game opens in the whole window. Played on its own page, every game is exactly as it was, and no game or puzzle schedule changed.
- **Home page:** the five game cards open their tab on the Games page.
- **How:** `games.html`, `js/games.js`, and `css/games.css`. Each game page loads the new `js/embed-mode.js` in its head, which does nothing unless the page is inside the Games page. `audit-site.js` fails if the Games page's start dates or saved-game keys stop matching the games. The new page is in the sitemap, `llms.txt`, and the offline list.
- **Visit counts:** a game opened on the Games page counts as a visit to the Games page and to that game's page.
- **Sitemap:** the new Games address, and the five game addresses, carry today's date.
- Cache bumped to `hh-v5.11`; footer label bumped to v5.11 (An Inch an Hour)

## v5.10
**Scared** - November 20, 2026
Two shuffle machines replace the red Shuffle buttons on the home page (jD, November 20, 2026), built from the slot machine jD uses to pick the song on The Tragically Hip On Shuffle - Live Stream.
- **Song Shuffle:** three reels, Decade, Album, and Song, spin through the 188 official songs that have an album ('Dare Devil (Reprise)' has none, so it sits out). It lands on the song with its album and year, a link to the song page, and the five streaming services, with a fan's chosen service first.
- **Live Show Shuffle:** three reels, Year, Place, and Venue, spin through the 628 shows with a Hip Archive recording. It lands on the venue, date, and city, with a Play this show button that opens the tour map and plays it. Four shows have no venue on record and say so.
- **Both:** the pick is made on the press, every song or show with the same chance, and the reels land about 8 seconds later. A drum roll runs from the press to the reveal, then a bell. A sound switch turns both machines quiet, and the same pick never comes up twice in a row on one device. Fans whose device asks for less motion get a one-second reveal.
- **Look:** Handbook colours: a Deep Black cabinet with Red trim and a Red button, Gold lights, pointers, and payline, white reels with Deep Black text, and Poppins. Depth comes from solid shadows only. Side by side at 1100 pixels wide and up, one above the other on phones; checked at 320, 375, and 1280 pixels wide with nothing cut off and no sideways scroll.
- **Fallback:** until the machines load, or if they can't, the two old red buttons show and work as before. The Random Song button on the Discography, Lyrics, Setlists, and Top 40 pages is unchanged.
- **Privacy:** the page says the machines keep their sound choice and last pick on yer device.
- **How:** `js/shuffle-machine.js` and `css/shuffle-machine.css`, with no inline scripts. The machines read `data/shuffle-pool.json` (49 KB), built by the new `scripts/build-shuffle-pool.js` from `song-index.json` and `tour-map.json`; it is step 7 of the data pipeline, takes `--check`, and `audit-site.js` fails if it is out of date. The album each song lands on follows the song page's rule (the earliest studio album or EP, else the earliest release). The three new files are in the offline list.
- **Sitemap:** the home and Privacy addresses carry today's date, because those two pages changed.
- Cache bumped to `hh-v5.10`; footer label bumped to v5.10 (Scared)

## v5.9.5
**Inevitability of Death - Patch** - November 20, 2026
Three songs get their album (jD, November 20, 2026).
- **Bonus tracks on "In Violet Light":** 'Ultra Mundane', 'Problem Bears', and 'Forest Edge' were on the official song list but in no track list, so their song pages showed no album. They now sit on "In Violet Light" as bonus tracks, in that order. Each song page reads From "In Violet Light" (2002), with "Bonus track" on the album line and no track number.
- **Album pop-up:** "In Violet Light" lists the three under a new Bonus tracks heading, below its eleven tracks. Each has the same live stats card and stream button as any track.
- **Nothing else moved:** the album still counts eleven tracks, so the Top 40 album breakdown, Random Hip Song, and the headline counts are as they were. The song index before and after: 189 songs, 1,364 shows, and 20,124 plays, with songs that have an album going from 185 to 188. 'Dare Devil (Reprise)' is the one song still without an album.
- **How:** a new `bonusTracks` list on the album, in both places album facts live (`data/discography.json` and `js/discography-app.js`). `build-song-index.js` gives a bonus track its album with the note "Bonus track", `js/song.js` leaves the track number off, and `audit-site.js` fails if the two places disagree. An optional `bonusNote` names the release that carries them; it is not set yet.
- **Sitemap:** the three song addresses carry today's date.
- Cache bumped to `hh-v5.9.5`; footer label bumped to v5.9.5 (Inevitability of Death - Patch)

## v5.9.4
**Inevitability of Death - Patch** - November 17, 2026
Six more pages use a wide screen, the second pass after v5.9.3 (jD, November 16, 2026). Phones and tablets are unchanged.
- **Radio Show:** the hub runs five shows across instead of three. On each of the 10 show pages the artwork and the story sit on the left, and stay in view on a window 800 pixels tall or taller, while the episode guide runs down the right.
- **Yer Hip Passport:** Rarities you caught sits beside Songs you heard most, the checklist runs the full width, the map sits beside the share card, and Yer shows runs two across. The order on screen is the order in the page. About 30 percent shorter at 1440 pixels wide with 14 shows stamped.
- **Unplucked Gems:** five eras across instead of four. An opened era is wider and lists its sessions two across.
- **Video For New Recruits:** the eras spread across the screen, all seven in one row at 1440 pixels wide. An opened era is wider and lists its videos two across.
- **Yer Hip Links:** three links across in each section.
- **Official Music Videos:** the grid uses the full screen, five videos across at 1440 pixels wide where it was three. About a third shorter.
- **Left as they were:** the five games and the Privacy page stay narrow on purpose. Discography, Top 40, Tour Map, Lyrics Search, and the Setlist Explorer already use the width.
- **How:** the same pattern as v5.9.3. Every new rule sits inside a `min-width: 1100px` block, in `css/podcasts.css`, `css/passport.css`, `css/unplucked-gems.css`, `css/video-for-new-recruits.css`, and the in-page styles of `links.html` and `music-videos.html`. Measured before and after at 375, 768, 1024, and 1099 pixels wide on nine pages: no element moved. The Passport was checked as a guest with sample shows on the preview only, never the live database.
- **Sitemap:** the Links and Music Videos addresses carry today's date, because those two pages changed.
- Cache bumped to `hh-v5.9.4`; footer label bumped to v5.9.4 (Inevitability of Death - Patch)

## v5.9.3
**Inevitability of Death - Patch** - November 16, 2026
Three pages use a wide screen (jD, November 16, 2026). Phones and tablets are unchanged.
- **Desktop layouts:** on a screen 1100 pixels wide or wider, the home page, the song pages, and Live Show Stats spread out instead of sitting in one narrow column. The other pages are as they were.
- **Home:** On This Day sits beside Show of the Day. The five games run in one row, Listen and Live Shows run four across, and Watch and Dig Deeper sit side by side. The header is unchanged. The page is about a quarter shorter at 1440 pixels wide.
- **Song pages:** the four stat tiles run across the top, with Plays by year, On record, Lyrics, and Fan ranking on the left and the Archive recordings on the right. A song with no recordings gets the share card on the right. The opened list of every live performance runs two across under each year, and the all-songs list at `/song` runs three across.
- **Live Show Stats:** the lists pair up two across, with Openers above Closers beside the Top 20. The page is about 30 percent shorter at 1440 pixels wide.
- **How:** CSS only, in `css/home.css`, `css/song.css`, and `css/live-stats.css`. Every new rule sits inside one `min-width: 1100px` block per file, so a narrower screen never reads it. Measured before and after at 375, 768, 1024, and 1099 pixels wide on six pages: no element moved. No page, script, or data file changed, and the 189 song pages were not rebuilt.
- Cache bumped to `hh-v5.9.3`; footer label bumped to v5.9.3 (Inevitability of Death - Patch)

## v5.9.2
**Inevitability of Death - Patch** - November 16, 2026
Little Bones opens two days early (jD, November 16, 2026).
- **Little Bones:** the start date moves from Wednesday, November 18 to Monday, November 16, 2026. Nobody had played a puzzle. No puzzle changed and none moved in the order: Puzzle One is still Puzzle One, and each of jD's hand-set start points stays on its clip. Every clip lands two days earlier, so the 412 scheduled days now run to January 1, 2028 (it was January 3). The v5.9 and v5.8 entries below still say November 18: they are the record of that day.
- **Are We Family and Words Into Birds:** unchanged. Both open Saturday, November 21, 2026.
- **Schedule lock:** the move is recorded in `data/game-schedule-lock.json`, let through by jD's approval in `scripts/check-game-schedule.js` (`APPROVED_START`), which is emptied once this is pushed.
- Cache bumped to `hh-v5.9.2`; footer label bumped to v5.9.2 (Inevitability of Death - Patch)

## v5.9.1
**Inevitability of Death - Patch** - November 13, 2026
Two wording fixes from the v8 brand audit decisions (jD, November 13, 2026).
- **Are We Family:** the button reads "Lock it in", matching Little Bones. Fan copy never says "submit". The how-to-play line says the same.
- **"Every show on record":** the tour map's description, its card on the home page, and the setlist.fm card on the Links page now say "on record", because setlist.fm is not a complete list of every show. `build-site-stats.js` reads the new home page wording.
- Cache bumped to `hh-v5.9.1`; footer label bumped to v5.9.1 (Inevitability of Death - Patch)

## v5.9
**Inevitability of Death** - November 13, 2026
The fixes from the November 13 site audit, ahead of Little Bones opening on November 18 and the two weekly games on November 21 (jD, November 13, 2026). No puzzle and no start date changed.
- **Words Into Birds:** the grid's squares sit inside rows a screen reader can count. No square moved on screen.
- **All five games, past the last puzzle:** a game still starts again from its first puzzle, and now says so: "(rerun)" on the heading and the share text, "- RERUN" on the card. Add puzzles on the end before a run finishes and no rerun is shown (the weekly games run to February 27, 2027).
- **Link tags reach Umami, and nothing else does:** new `js/clean-address.js` runs before the Umami script on every page. It lets `utm_source`, `utm_medium`, and `utm_campaign` through and cuts everything else after the "?", on the page's address and on the address a visitor came from (search words, the first name on an invite link, `fbclid`). `data-exclude-search` is gone from all 221 pages. `audit-site.js` fails if a page has the Umami tag without the script ahead of it.
- **Privacy page:** names all five games as keeping progress on the device, says Umami sees a tagged link's tag, and adds "Something here that shouldn't be?" with the address to write to.
- **Footer:** a new line on every page, "An amalgamation of data from all across the world wide web and beyond! Made by a fan for the fans." (jD's wording).
- **(Un)Locked in the Trunk of a Car:** the "Still locked" label is Light Grey. Mid Grey on the dimmed row was too faint to read (3.97 to 1).
- **Song pages:** the structured data names the band's own site as the artist's address. It used to name the Handbook's home page.
- **Radio Show pages:** each of the 10 show pages carries PodcastSeries structured data (name, address, description, artwork, feed, publisher).
- **`llms.txt` (new, at the root):** what the Handbook is, who runs it, that it is a fan project, the pages, and where the information comes from, for AI assistants. `robots.txt` is unchanged and stays open (jD, November 13, 2026).
- **Sitemap:** every address now carries the date its page last changed (jD, November 13, 2026, replacing the earlier "no dates on built pages" ruling). New `scripts/build-sitemap-dates.js` sets them from git as the last step before a release commit. The two builders that write parts of the sitemap keep the dates already there.
- **Little Bones preflight:** new `scripts/check-clip-files.js` asks Backblaze for the first bytes of every clip (all 412 answered on the first run). GitHub runs it every Monday. It is not part of the Netlify build.
- **Little Bones clips:** jD auditioned the first 20 in the clip picker, set the start point on 18 of them, and swapped rough tapes for another recording of the same song on puzzles 4, 14, 18, and 20 (twice on 4, 18, and 20), all before the game opened. The other clips still start 30% in.
- **Housekeeping:** `supabase/config.toml` deleted (it switched on Apple sign-in under the retired name, and nothing read it). Seven data files only the build scripts read are no longer published. Both GitHub workflows get a read-only token and actions pinned to exact commits. The CARTO map key lives in one file, `js/map-key.js`, instead of two.
- Cache bumped to `hh-v5.9`; footer label bumped to v5.9 (Inevitability of Death)

## v5.8.6
**Thugs - Patch** - November 12, 2026
New scoring, a clock, and a start card for (Un)Locked in the Trunk of a Car (jD, November 12, 2026). Under the v5.8.5 rules a revealed word cost only 5 more than one a fan unscrambled, every clean game landed between 50 and 100, and the first screen led with the blind guess instead of the move most fans need.
- **Start on 100, and three things take points away:** opening a word (10), the clock on that word, and a wrong guess (5, and it opens the next word). A blind guess with no words showing is still the only way to 100.
- **The clock:** each open word has 10 more points on it, and 1 goes every 10 seconds the word stays scrambled. Revealing the word takes whatever is left of the 10, so a reveal never beats unscrambling, and it is free once the clock has run out. The clock starts when the word's tiles show, runs through a reload, and can never cost more than 10 a word. A gold bar and a line under the word box show what is left, and the points at the top tick down with it.
- **The album hint costs 10** (after a miss with all five words open), then one last guess.
- **A win scores at least 10. A loss keeps 1 point for each word unscrambled without a reveal,** so 0 means no words and no song. Losses used to score 0 whatever the fan had unscrambled.
- **Start card:** before the first move the page shows a big "Open word 1" button with "Guess blind for 100" beside it and one line on the costs. Give up stays hidden until the first move. On a fan's first game on a device, How it works sits open.
- **Games carried over the update:** a finished game keeps its score. A game half played under the v5.8.5 rules finishes on them, with no clock. One with no move made yet starts under the new rules.
- How it works on /unlocked is rewritten. The puzzle schedule is untouched, and nothing new is collected: the clock's times stay in the browser with the rest of the saved game.
- Cache bumped to `hh-v5.8.6`; footer label bumped to v5.8.6 (Thugs - Patch)

## v5.8.5
**Thugs - Patch** - November 11, 2026
Gentler scoring for (Un)Locked in the Trunk of a Car (jD, November 11, 2026). The v5.8.2 rules cost 20 for a miss (the miss, plus the word it opened) and doubled a revealed word's cost, so one revealed word could leave a fan on 70.
- **The words set the score:** 100 for a blind guess, then 90, 80, 70, 60, and 50 after words 1 to 5, and 30 with the album hint.
- **Slips cost 5:** a wrong guess, or a word revealed instead of unscrambled. Wrong unscrambles stay free.
- **A wrong guess still opens the next word** (after word 5, the album hint, then one last guess). Opening the next word yourself is still allowed.
- **A win scores at least 10.** The out-of-points lockout is gone; missing the last guess or giving up scores 0.
- The guess box says what a miss leads to ("A miss opens word 1, worth 85"), and the next-word button says what the next word is worth.
- **Games carried over the update:** a finished game keeps its score. A game half played under the v5.8.2 rules scores whichever rules give it more.
- How it works on /unlocked is rewritten. The puzzle schedule is untouched.
- Cache bumped to `hh-v5.8.5`; footer label bumped to v5.8.5 (Thugs - Patch)

## v5.8.4
**Thugs - Patch** - November 8, 2026
- **Home page games:** the daily and weekly games sit apart (jD, November 8, 2026). Bring It All Back and (Un)Locked in the Trunk of a Car share the first row, Little Bones runs the full width under them, and Are We Family and Words Into Birds have their own row below. Phones still show one card per row.
- **Home page cards:** the small titles above each card ("Little Bones", "Music @ Work" and the rest) are no longer italic, to match the no-italics rule (jD, November 8, 2026).
- Cache bumped to `hh-v5.8.4`; footer label bumped to v5.8.4 (Thugs - Patch)

## v5.8.3
**Thugs - Patch** - November 7, 2026
- **Home page:** the games section header reads "Games" instead of "Play" (jD, November 7, 2026), so fans know what they'll find there.
- Cache bumped to `hh-v5.8.3`; footer label bumped to v5.8.3 (Thugs - Patch)

## v5.8.2
**Thugs - Patch** - November 7, 2026
New scoring for (Un)Locked in the Trunk of a Car (jD, November 7, 2026). Guesses on the song now cost points.
- **Start on 100, and everything costs 10:** the first guess is blind (no words show until one is opened). Opening a word costs 10. Every wrong guess costs 10 and opens the next word, which costs its own 10. Revealing a word instead of unscrambling it costs 10 more. After word 5 a wrong guess opens the album hint (or the year, for a title track) for 10, then one last guess.
- **Pass is gone:** with every open word unscrambled, a player can guess, or open the next word themselves with the new "Open word N (-10)" button ("Skip it - open word 1 (-10)" before the blind guess). Each word has to be unscrambled or revealed before the next guess.
- **No minimum win:** reaching 0 locks the trunk for the day. Reveal and Open word hide when only 10 points are left, so only a miss can take a player to 0.
- **Share squares:** a red square for each wrong guess, in the order it happened, and the miss count in the share line and on the score card.
- **Games carried over the update:** a game finished under the old ladder keeps its score. A half-played one carries on under the new rules, but its wrong guesses stay free and it keeps at least 10 points. Points totals from November 2 to 7 stay as they were.
- The How it works box on /unlocked is rewritten for the new rules. The puzzle schedule is untouched.
- Cache bumped to `hh-v5.8.2`; footer label bumped to v5.8.2 (Thugs - Patch)

## v5.8.1
**Thugs - Patch** - November 6, 2026
- **Home page:** the two band photos at the bottom are gone (jD, November 5, 2026), with their credit lines: the red curtain photo (Anthony Pidgeon) and the overpass photo (Gordon Hawkins). The image files stay in `assets-optimized/band/`.
- Cache bumped to `hh-v5.8.1`; footer label bumped to v5.8.1 (Thugs - Patch)

## v5.8
**Thugs** - November 6, 2026
Three new games, a share card for every song, and five lyric fixes. The games open on their own dates, after this goes live.
- **Little Bones (new daily game, /little-bones):** a few seconds of The Hip live from a real show in The Tragically Hip Archive. Name the song from the shortest clip you can: 2 seconds, then 4, 8, 15 and 30 with each wrong guess or skip. Then guess the year of the show for a bonus. Opens Wednesday, November 18, 2026, with 412 days scheduled (through January 3, 2028). New `scripts/build-clip-pool.js` builds `data/clip-pool.json` from jD's start points and skipped tapes in `data/clip-starts.json`, set with the local clip picker (`scripts/clip-picker.html`, never published). The audio comes from the Archive's Backblaze host, already in the CSP and on the privacy page.
- **Are We Family (new weekly game, /are-we-family):** sixteen songs by The Hip, four hidden groups of four. 100 points with no mistakes, then 80, 60 and 40. A new puzzle every Saturday from November 21, 2026. jD signed off all 15 puzzles (through February 27, 2027), hand-made in `data/family-puzzles.json`.
- **Words Into Birds (new weekly crossword, /words-into-birds):** 20 clues a week, 15 about The Hip and 5 music linking words (picked by `scripts/build-bird-grids.js` from `data/bird-links.json`), on a grid at most 15 squares wide so it fits a phone. Start at 100 points: Check word or Check grid costs 5, Show letter costs 10, finish and you keep at least 10, give up and it's 0. A new grid every Saturday from November 21, 2026. 15 puzzles scheduled (through February 27, 2027). A Hip answer can come back only 5 or more puzzles after its last use, a linking word after 2.
- All three save progress, stats and streaks on the device, share a no-spoiler score in text, and make a score card in the three sizes. Each has a home page card, a sitemap entry, and a place in the offline cache.
- **Song pages share card:** every song page gets a Share this song section with the same three sizes and buttons as the Passport and game cards (Facebook 1200 x 630, Instagram post 1080 x 1350, Instagram story 1080 x 1920). The card shows the times played live, plays by year (red bars, the busiest year in gold), the live debut and latest dates, the fan ranking spelled out ("Fan-ranked Number Four"), and the song's address. A song never played live says so. Tall cards shrink to fit long titles. `song/*.html` rebuilt with `build-seo-pages.js`.
- **Lyrics:** five typos fixed (jD, November 5, 2026): Millhaven ('38 Years Old'), Northumberland and Clayoquot ('Silver Jet'), "forsake" ('New Orleans Is Sinking'), and "Coastline" ('Fly'). The discography page's word count drops by one (4,474 to 4,473).
- `scripts/check-game-schedule.js` now covers the weekly games and lets a game's puzzles change until it opens. `scripts/audit-site.js` checks all three games' data and run-out dates, every crossword grid (20 clues, crossings agree, no stray words, joined up, 15 wide at most), and the Hip and linking-word gaps.
- CLAUDE.md and the Overview cover the new games, their test addresses (`?day=N`, `?week=N`, `?reset=1`), and `build-clip-pool.js --force` on the never-run list.
- Cache bumped to `hh-v5.8`; footer label bumped to v5.8 (Thugs)

## v5.7.1
**Nautical Disaster - Patch** - November 5, 2026
Fixes from the first week of Umami numbers after the October 29 promo.
- **Shared game links stop breaking:** the Bring It All Back and (Un)Locked share text now ends with a line break, so when a fan pastes it and keeps typing, their words start on a new line instead of sticking to the link. Six visitors last week landed on addresses like /bring-it-all-backHey.
- **The "page not found" page rescues those links:** new `js/not-found.js` sends any dead address that starts with a game, the tour map, the discography, setlists, or podcasts to that page.
- **Return players:** "Game - Started" and "Unlocked - Started" now carry two rough numbers from the device: which game this is for them (`game`: First game, 2nd or 3rd, 4th to 7th, 8th to 15th, 16th or more) and when they last played (`last`: Yesterday, 2-7 days ago, Over a week ago). Umami's visitor count resets when a phone changes network, so its retention report undercounts; these don't. See them under Events, the Started event, Properties. The privacy page says so (updated November 5, 2026).
- **Fewer false "JS Error" reports:** when a browser refuses the offline helper (private windows, some in-app browsers, a dropped connection), the refusal was logged as a "JS Error". It now fails quietly; the site works without it.
- CLAUDE.md picks up the shared rules block (v2026-11-03.3) and the November 3 brand rulings.
- Cache bumped to `hh-v5.7.1`; footer label bumped to v5.7.1 (Nautical Disaster - Patch)

## v5.7
**Nautical Disaster** - November 5, 2026
- **Radio Show (new page, /podcasts):** a button for each of the nine shows from The Tragically Hip Podcast Series, plus The Completists (podList, the podUMENTARYs, and GEDfest Past, Present, & Future). Each show has its own page at /podcasts/<show> with its artwork, a description drafted from jD's show cards, and an episode guide, oldest first, where every episode opens on RedCircle. The home page's Listen group has a Podcasts card.
- **What's left out (jD, 2026-11-05):** the Sunday Evening Jams, the In Memoriams, the Christmas episodes, An Evening For Sara J, the two episodes under a retired name, the Gord tribute, 'Remember Montreal', and every trailer, call for submissions, announcement, and update. Only one copy of each episode shows: the corrected or latest upload, and the anniversary re-releases stay on their original episode.
- **The Interview Series** page holds every conversation recorded on the other shows, which come off those shows' pages: the Hipstories and the Strippers Union conversation from Fully & Completely, the "Talking with" episodes from Getting Hip to The Hip, the Introduce Yerself bonus conversations from Discovering Downie, and the Matt Merritt Gord Downie addendum from the Top Forty Countdown.
- New `scripts/build-podcasts.js` reads the network's one RedCircle feed (`--fetch`), saves it to `data/podcast-feed.json`, and sorts each episode onto its show. Names, years, artwork and descriptions are in `data/podcast-shows.json`. `audit-site.js` checks the pages are up to date and now also checks pages in `podcasts/`.
- Show artwork is in `assets-optimized/podcasts/`, served from the Handbook itself, so no new outside host and no privacy page change.
- Cache bumped to `hh-v5.7`; footer label bumped to v5.7 (Nautical Disaster)

## v5.6.4
**So Hard Done By - Patch** - November 2, 2026
- **(Un)Locked, one word at a time:** only the word you're working on shows its scrambled letters. The words still to come read "Still locked" with no letters, so nobody can unscramble all five in their head and name the song on the free first guess. Each word opens the same way as before: unlock the one before it, then guess or pass. Scoring and the puzzles are unchanged. "How it works" says so.
- Cache bumped to `hh-v5.6.4`; footer label bumped to v5.6.4 (So Hard Done By - Patch)

## v5.6.3
**So Hard Done By - Patch** - November 2, 2026
- **Share cards:** on the Facebook-size score card for (Un)Locked and Bring It All Back, the grey line about the game ran past the right edge of the card. It now breaks onto two lines inside the right-hand column. The Instagram and Story cards were already fine.
- Cache bumped to `hh-v5.6.3`; footer label bumped to v5.6.3 (So Hard Done By - Patch)

## v5.6.2
**So Hard Done By - Patch** - November 2, 2026
- **(Un)Locked opens today:** jD moved the start from Wednesday, November 4 to Monday, November 2, a soft launch before the public one on November 3. Puzzle No. 1 is today's. No puzzle changed or moved in the schedule: every day shifts two days earlier, so the 407-puzzle run ends December 13, 2027.
- `scripts/check-game-schedule.js` takes a start-date move jD approved (`APPROVED_START`), since the guard refuses any move once a game is a day from opening. The lock is re-recorded from November 2.
- Cache bumped to `hh-v5.6.2`; footer label bumped to v5.6.2 (So Hard Done By - Patch)

## v5.6.1
**So Hard Done By - Patch** - November 1, 2026
jD's rulings on the audit items v5.6 left open (2026-11-01). Everything else jD ruled on stays as it is: the privacy page lines, the Links card, the album-note titles, the streaming-button, tag, and game colours, the hover shades, adjectival "Hip", "audience" and "visitors", and one shared link-preview picture.
- **No gradients (BRAND-06):** the dark fade over every album cover is gone, so covers show as released. A cover that won't load, and the music video placeholder, are flat Dark Purple.
- **'Fireworks' lyrics (BRAND-07):** the leftover "Tragically Hip Fireworks lyrics" header line is gone. The words themselves are unchanged.
- **Unplucked Gems spelling (BRAND-13):** 50 plain misspellings in the notes are fixed ("unfortunately", "completely", "Gord", "Paul's" and the rest). Wording, style, and session names stay as the tracker wrote them. The fixes live in `data/unplucked-corrections.json`, and new `scripts/apply-unplucked-corrections.js` applies them. `parse-sessions-csv.js` runs it after any rebuild, so a fresh tracker import keeps them.
- **"No." not "#" (BRAND-14):** video titles read "Soundboard Compilation No. 1" (in the `build-youtube-videos.js` clean step). Set headings from setlist.fm show one form everywhere: "Set #1", "1st set", "First Set" and "Set  I" all read "Set 1", and "First Encore" reads "Encore 1". The data stays as setlist.fm has it.
- **The Hip (BRAND-15):** jD's own date note for Quidi Vidi Park, St. John's (July 1, 1992) now reads "The Hip played". setlist.fm's own notes are left as written.
- **Unused images (PERF-09, LINK-03):** 74 image files no page used (7.4 MB) are deleted: the old JPG originals of the WebP covers and photos, three uncredited band photos, and one icon. They're still in Git history.
- Cache bumped to `hh-v5.6.1`; footer label bumped to v5.6.1 (So Hard Done By - Patch)

## v5.6
**So Hard Done By** - November 1, 2026
Fixes from the second pre-relaunch audit (2026-11-01), made in eleven batches at once and merged on top of v5.5.1. The report is `AUDIT_REPORT.md` on jD's Mac; finding IDs are in brackets.
- **Visible data:** 'Poets' is back at No. 23 on its song page, because a version's fan vote no longer replaces the song's own ranking (DATA-01). The Discography song search counts live performances the same way as the song pages and Live Stats, so 'We'll Go, Too' and 16 other songs show the right numbers (DATA-02). One-play songs read "played live once, on" the date (BRAND-09).
- **Netlify credits:** shared links use a smaller 1200x630 preview picture (75 KB, down from 165 KB), so Facebook's link robot uses far less bandwidth (COST-01). Pushes that only change notes or tools are skipped (COST-02).
- **Safer deploys:** Netlify runs the site audit before it publishes, so a failed check stops the deploy and the live site stays as it was (CODE-03). The daily games are guarded by a committed lock of every scheduled day and both start dates (GAME-01, GAME-02). Notes and tools aren't published at all (SEC-08). forum-portal and Netlify's branch address forward to the real site (SEC-09). Nine pages give search engines their short address (SEO-01).
- **Members:** new `docs/The Hip Handbook - Member Hardening.sql` for jD to run by hand. Passport saves need real-looking show IDs, each member has hourly and daily limits, wiped lists can be restored for 30 days, the everyone-at-once brake slows things down instead of locking members out, claims are limited, and visitor addresses are scrambled with a secret kept only in the database (SEC-01, SEC-02, SEC-03, SEC-05, PRIV-01). New `docs/The Hip Handbook - Database Rebuild.sql` has the whole member database in run order (REL-02). The membersHIP number stays hidden until you tap "Show my number" (SEC-12).
- **Friendly errors:** sign-in, claiming a number and saving shows give up after 15 seconds with a plain line and never show raw server text. A show that fails to save goes back the way it was, with a note (REL-04, BRAND-08). The claim page reads out errors and the new number, and Enter works (A11Y-10).
- **Daily games:** both games change puzzles at midnight Toronto time for every fan, wherever they are, and countdowns, the (Un)Locked opening and streaks follow it (GAME-06). Switching apps mid-game after midnight no longer throws the game away (GAME-03). 'My Music at Work' gets the year hint, the share line says the words in words, short partial guesses are stricter, and the audit warns 90 days before a schedule runs out (GAME-08, GAME-12, GAME-13, GAME-05). Stats say they're saved on this device only (GAME-10). No scheduled puzzle moved.
- **Offline and speed:** offline, the home-screen app opens saved pages at their short addresses and shows a friendly "You're offline" page instead of "Page Not Found" (FUNC-01, PERF-08). On a weak signal, saved pages and data show after 4 seconds and refresh in the background (PERF-05). The home search shows albums and songs right away, and the Setlists page no longer jumps or downloads the setlists twice. Discography, Lyrics and Top 40 no longer download every setlist on open (PERF-02, PERF-03, PERF-06).
- **Tour Map and player:** on phones the filters fold behind one Filters button, so the map shows on the first screen (DEV-02, PERF-01). The map and slider run 1985 to 2022 (DATA-04), and region codes like "Amsterdam, 07" are gone (FUNC-08). Tap the progress bar to skip, see the show name on phones, and get track info and buttons on the lock screen (A11Y-01, FUNC-03, DEV-03). The player keeps working if the map can't load, and stops after two failed tracks in a row (REL-06). Leftover file names in the player read "Track 5", or the song title found in the file name, for 1,788 tracks (DATA-07, BRAND-01). Leaflet is served from the Handbook itself, so unpkg is gone (PRIV-04). The CARTO map key stays: without it every tile reads "API KEY REQUIRED" (the audit's SEC-14 was wrong).
- **Accessibility:** visible Mid Grey outlines on text boxes and dropdowns. Pop-ups keep yer place. Unplucked Gems notes, live stats flips and the On This Day banner work from the keyboard. Screen readers hear search suggestions, filter counts, game results and toggle states (A11Y-02 to A11Y-20). axe-core finds no problems on any page.
- **Brand and copy:** faint text is Mid Grey and body text Light Grey (BRAND-02, part). The Links page no longer calls the community "official" (BRAND-03). The "Up to Here" box set casing is fixed and the Home search link opens it (BRAND-04). One name each for Yer Hip Passport, "View on map" and The Tragically Hip Archive, plus spelling fixes (BRAND-11, BRAND-12). Cities are counted by city, province or state, and country (DATA-10). Notes explain why Live Stats and Setlists totals differ (FUNC-10). Unplucked Gems totals add up (DATA-08).
- **Security and checks:** setlist.fm text and links are escaped everywhere (SEC-11). The security policy names each outside host exactly (SEC-10). Searches match "dont", "Don’t" and "fiddlers" (FUNC-02, FUNC-14). Song pages carry a plain summary and structured data for search engines (SEO-02, SEO-03). `audit-site.js` now checks the data for HTML, that the album facts match in both places, and the Node version (CODE-01, CODE-06).
- **For jD:** `docs/The Hip Handbook - Data Questions for jD.md` lists the data questions to check against setlist.fm, The Hip Archive and Hipbase.
- Cache bumped to `hh-v5.6`; footer label bumped to v5.6 (So Hard Done By)

## v5.5.1
**Fire in the Hole - Patch** - November 1, 2026
Fourteen more recordings and nine more shows, after a full check of the Handbook against The Hip Archive and setlist.fm. jD ruled on every one on 2026-11-01. Recordings go from 614 to 628 and shows from 1,355 to 1,364.
- **What the check found:** The Hip Archive lists 721 entries (704 with audio, 617 different dates), and the Handbook already had 613 of them. What's left there is 79 alternate versions of shows that already have audio (one recording per show for now), and 12 one-offs. jD ruled on all 12: seven added (below; two after jD posted them to setlist.fm), and five skipped. The skips are an undated 1985 mixed tape, a four-song 1991 tape the Archive itself isn't sure about, a 1992 CBC radio appearance by Gord and Paul, the 2006 Fort York soundboard mix (both nights already have audio), and a 1993 Roxy radio broadcast (the April 26, 1993 Roxy show already has its own recording).
- **Seven new Hip Archive recordings, on Backblaze with the rest:**
  - Mather Arch Park, Fort Erie, June 30, 1990 (16 tracks). The tape is dated June 29, but the setlist is the same and The Hip Archive links this show.
  - Tivoli, Utrecht, June 12, 1997 (19 tracks). The setlist is the same, song for song. The taper's notes date it May 12, 1997.
  - MTS Centre, Winnipeg, April 2, 2005 (3 tracks, the Juno Awards). The tape is dated April 3.
  - Butson's Valley Hotel, Renfrew, May 20, 1987 (one full tape). The tape covers the four nights of May 20-23, so the player and the map say so: "Tape dated May 20-23, 1987 - filed under the first night."
  - 4th & B, San Diego, October 20, 1998 (17 tracks; new show, below).
  - Cat's Cradle, Carrboro, August 29, 1996 (18 tracks; new show, below).
  - The 2 Meter Sessie, Hilversum, May 7, 1997 (7 tracks; a Dutch radio session, new show, below). The player says it's a radio broadcast with the talk edited out.
  The show dates stay as setlist.fm has them. Three of these shows are scheduled 'Bring It All Back' puzzles (No. 112, 345 and 354), and they stay put; the only change is that they now show they have a recording.
- **Seven new shows from setlist.fm** that came in after the March 2026 pull: 23 East Cabaret, Ardmore (Dec 1 and 2, 1989), Carnaval, Santa Barbara (May 21, 1990), Lansdowne Park, Ottawa (July 1, 1990), El Rey Theater, Albuquerque (April 21, 1993), Lakewood Amphitheatre, Atlanta (May 23, 1993), and 4th & B, San Diego (Oct 20, 1998). Only the Ottawa show has songs listed. None of them joins the game schedule.
- **Two more shows that jD posted to setlist.fm** from The Hip Archive's tape notes: Cat's Cradle, Carrboro (Aug 29, 1996) and the 2 Meter Sessie at NOB radiostudio, Hilversum (May 7, 1997). Both have setlists, and both join the end of the 'Bring It All Back' schedule (969 days now); no puzzle moved.
- **Seven recordings from YouTube full shows:** jD saved the audio of seven of the full-show videos below, and each now plays in the Handbook as one "Full show" track, with a player note saying it's from a YouTube upload (and a soundboard, where it is): Mather Arch Park, Fort Erie (June 30, 1989), Nighttown, Rotterdam (May 8, 1997), Moncton Coliseum (Jan 31, 1999), Lille Vega, Copenhagen (Nov 18, 2002), John Labatt Centre, London (Nov 27, 2004), The Fillmore, San Francisco (March 26, 2007), and Northlands Grounds, Edmonton (July 14, 2011). The other two videos, Maple Leaf Gardens (Feb 10, 1995) and the Air Canada Centre (Nov 26, 2004), are official releases ("Live From The Vaults" and "That Night In Toronto"), so their audio isn't hosted.
- **New `scripts/add-setlistfm-shows.js`:** adds the setlist.fm shows listed under `addShows` in `data/setlist-corrections.json`, and never touches a show that's already in. This is the safe way to bring in new shows (`fetch-setlist-data.js` would wipe every recording).
- **New `scripts/add-archive-recordings.js`:** downloads the Hip Archive zips listed under `addRecording`, puts the MP3s on Backblaze B2 (native API, no packages), and writes the tracks onto the show. It names the tracks from `trackNames`, skips shows that already have audio, never uploads a file twice, and has `--dry-run` and `--only`. It also takes an MP3 jD already has (`localFile` plus `sourceUrl`, read from the Desktop or `--from`). It needs a Backblaze key in `.env` (`B2_KEY_ID`, `B2_APP_KEY`).
- **New correction `markCover`:** setlist.fm lists 'Green-Eyed Lady' at Lansdowne Park (July 1, 1990) as a Sugarloaf cover in its notes but didn't tick the cover box. It's now marked as a cover, so it doesn't count as a song by The Hip (jD, 2026-11-01).
- **Nine more full-show videos** from YouTube (added in a parallel session): Fort Erie 1989, Maple Leaf Gardens 1995, Rotterdam 1997, Moncton 1999, Copenhagen 2002, Toronto and London 2004, San Francisco 2007, and Edmonton 2011. Videos go from 380 to 389.
- **Unplucked Gems fixes:** the early song filed as "Juilet" (also "Waltz For Juilte") is now 'Waltz For Juliette', with "Juliette" kept as its other title (jD, 2026-11-01). The January 12, 1995 'Daredevil' demo had a broken label ("Daredevil January 12th 1995 Version]") and now shows as 'Daredevil'.
- Cache bumped to `hh-v5.5.1`; footer label bumped to v5.5.1 (Fire in the Hole - Patch)

## v5.5
**Fire in the Hole** - November 1, 2026
The relaunch release: every fix from the October 2026 pre-relaunch audit that was saved as v5.4.8 to v5.4.18 goes live together in this one deploy. Details are in each entry below.
- **Member safety** (v5.4.8): guests keep their Passport shows when they sign in with a number, plain-words sign-in errors, and limits on guessing sign-ins.
- **Games protected** (v5.4.9): the puzzle builders only add to the end, so no scheduled puzzle can move.
- **Data and links** (v5.4.10): play counts agree across pages, the "never played live" list is fixed, and the Apple Music and Yer Letter links are corrected.
- **Fans get every new version** (v5.4.11): pages, styles and scripts check for a fresh copy first, and old installs move over with one reload.
- **Link previews** (v5.4.12): every song page, /lyrics, /setlists, /top-40 and /my-shows has its own preview card.
- **Search and everyday fixes** (v5.4.13), **accessibility and colour** (v5.4.14), **copy and brand pass** (v5.4.15).
- **Speed on phones** (v5.4.16): no more full-screen welcome gate, lighter homepage and tour map, and smaller images.
- **Security and privacy** (v5.4.17): stricter security rules, Poppins served from the Handbook, and a new /privacy page.
- **Safety net** (v5.4.18): a repo CLAUDE.md, homepage counts built from the data, and one pre-push check.
- Cache bumped to `hh-v5.5`; footer label bumped to v5.5 (Fire in the Hole)

## v5.4.18
**Yawning or Snarling - Patch** - November 1, 2026
A safety net so future Claude Code sessions can change the site without breaking it (pre-relaunch audit Batch 12: CODE-03, CODE-05, CODE-06, CODE-07, CODE-08, DATA-04, MAP-02, REL-03, REL-05). jD approved the plan and the CLAUDE.md wording on 2026-11-01. Nothing fans see changes, apart from two clearer error messages.
- **New `CLAUDE.md` at the repo root:** what the site is, how deploys work (every push to `main` goes live and costs Netlify credits, so commit locally and only push when jD says), the release steps, the brand rules, the data pipeline in order, the scripts never to run without jD, the append-only games, Supabase and where its setup lives in `docs/`, the iCloud warning, and which files stay out of Git. `/CLAUDE.md` returns 404 on the live site (it's public on GitHub anyway; no secrets in it).
- **The homepage counts come from the data now (DATA-04).** New `scripts/build-site-stats.js` works out 14 counts from `data/` (36 releases, 1,355 shows to 2022, 1,089 setlists, 614 recordings, 302 cities, 23 tours, 188 lyrics, 4,476 different words and 36,368 words of lyrics, 545 unreleased recordings, 380 concert videos, 36 official videos, rankings to No. 169) and rewrites them wherever the pages say them: `index.html`, `discography.html`, `live-stats.html`, `js/discography-app.js` and `js/song.js`, then rebuilds the generated pages. They stay plain text, so link previews and search engines still see them. If a page's wording changes so a count can't be found, the script stops and says which phrase. Every number already matched, so no page changed.
- **One command before every push:** `node scripts/audit-site.js --no-network` (about a second). On top of what it checked already, it now fails if:
  - a page count doesn't match the data
  - a song in a setlist matches nothing on the official song list (24 songs The Hip played but never released, and setlist.fm's "New Song" and "Past...", are known and allowed)
  - a scheduled puzzle moved, compared with the last commit and with the last push (what is live)
  - an em or en dash shows in a page or in text a script puts on screen, or an em dash in a data file (third-party text stays as written: the Unplucked Gems notes and setlist.fm venue names)
  - the footer, the cache name and the newest changelog entry name different releases
  - a data file doesn't parse, a script has a syntax error, or a script fetches a data file that doesn't exist
  - the recordings, setlists or lyrics drop below 614, 1,089 or 188 (a data refresh that loses them fails here)
  Tested by breaking four things on purpose (a broken JSON file, a misspelled 'Bobcaygeon' in a setlist, an em dash in a page and one in a script): each was caught.
- **`scripts/check-game-schedule.js` takes jD-approved puzzle changes:** an `APPROVED` list at the top. It holds the three (Un)Locked puzzles from v5.4.10 (No. 116, 249 and 343, where "chorus" was swapped for a real lyric word), which aren't pushed yet and would otherwise block every push. They're listed, not failed.
- **GitHub runs the quick check after every push to `main`** as well as the weekly full audit, and emails jD if it fails. Netlify has already published by then, so it's an alarm, not a gate. The YouTube check stays weekly only.
- **Supabase keepalive (REL-03):** tries three times, 20 seconds apart, before it reports a failure, and prints curl's own error so a failure shows whether the project is paused or GitHub's runner couldn't reach it. Its notes (and CLAUDE.md) explain that GitHub switches scheduled workflows off after 60 days with no commits: if the repo goes quiet that long, re-enable them under GitHub > Actions.
- **Clearer errors (REL-05):** if the map library from unpkg doesn't load, the tour map says "Couldn't load the map. Check yer connection and refresh." instead of a blank page. If the membersHIP database is asleep or out of reach, sign-in says "Member sign-in is down right now. Keep exploring as a guest and try again later." instead of "Failed to fetch".
- **`scripts/parse-sessions-csv.js` refuses to overwrite `data/unplucked-gems.json` without `--force`:** a rebuild from the tracker CSV would undo the hand edits since (the removed XXL link in v5.4.10, the WebP images in v5.4.16).
- **Cleanup:**
  - `netlify.toml` lost its 10 redirect rules (`_redirects` already had every one, and Netlify reads it first, so they never did anything); it only sets the publish folder now (MAP-02)
  - six old scripts moved to `scripts/archive/` with a note on each: the Backblaze upload and its runner, the track renamer, the missing-lyrics Word doc, and two old PDF builders (CODE-03)
  - `package-lock.json` deleted: left over from sign-in functions removed in v3.4.8
  - `.gitignore` drops three dead lines and now keeps `AUDIT_*.md` and `SYSTEM_MAP.md` out of Git
  - `.nvmrc` says Node 22, matching GitHub's checks (CODE-07)
  - 31 CSS rules for 17 classes nothing uses removed from the discography, home and video pages (CODE-08). Classes built while the page runs (share-card sizes, On This Day tags, the (Un)Locked play buttons) were checked and kept
  - the four em dashes left in code comments are hyphens now
- **Not changed, on purpose (CODE-04):** song-name matching is still written in six places that differ a little. Merging them could move Passport and Live Stats counts, so `CLAUDE.md` lists the six instead. Leaflet still loads from unpkg.
- `docs/The Hip Handbook - Overview.md` points to CLAUDE.md for the refresh order and no longer says the redirects are kept in two files; `docs/The Hip Handbook - v5 Handoff.md` is marked historical.
- No scheduled puzzle changed: `scripts/check-game-schedule.js` OK.
- Cache bumped to `hh-v5.4.18`; footer label bumped to v5.4.18

## v5.4.17
**Yawning or Snarling - Patch** - November 1, 2026
Security hardening and a privacy page (pre-relaunch audit Batch 11: SEC-03, CODE-02, SEC-09, SEC-10, SEC-11, PRIV-01, PRIV-02, PRIV-04, PRIV-06, PRIV-07). jD approved the plan and the privacy wording on 2026-11-01.
- **New privacy page** at `/privacy` (`privacy.html`), in jD's voice: what membersHIP keeps (first name, last name or initial, favourite song, number, Passport shows) and where (Supabase, United States, North Virginia), what stays on the fan's device, what Umami counts, which other services see an IP address (Netlify, CARTO, unpkg, Backblaze, YouTube thumbnails), that nothing is sold, and how to see, fix, or delete yer details (email tthpodcastseries@gmail.com). No legal claims, no reply-time promise. Linked from the footer on every page, the claim page and the sign-in pop-up; added to `sitemap.xml` and the offline shell.
- **Claim page privacy line is complete:** "All I keep is yer first name, yer last name or initial, yer favourite song if you share it, yer number, and the shows you mark in yer Passport. No email, no password, no spam. What I keep and why". The last-name field is unchanged (jD's call).
- **The security policy now blocks inline scripts** (`'unsafe-inline'` is gone from `script-src`). The 9 inline script blocks moved into files at the same spot on each page: `js/home.js`, `js/tour-map.js`, `js/tour-map-player.js`, `js/forum-invite.js`, `js/music-videos.js`, `js/unplucked-gems.js`, `js/video-for-new-recruits.js`, and `js/dialog-a11y.js` (the pop-up focus code the home page and tour map each had a copy of). The 8 `onclick=`/`onerror=` attributes became listeners: the tour-map popup buttons (Play this show, View setlist, I Was There), the claim button, the Unplucked Gems Listen link, and four "hide or replace a broken picture" handlers (now `data-onerror`, handled once in `js/shared-footer.js`). A broken music-video thumbnail keeps its play icon now.
- **Policy also tightened:** removed Spotify's three hosts, lyrics.ovh, Google Fonts and the two old Spotify image servers; added `frame-src 'none'` (nothing on the site embeds YouTube or anything else), `frame-ancestors 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `worker-src 'self'` and `upgrade-insecure-requests`. HSTS adds `includeSubDomains` (only covers subdomains of thehiphandbook.tthpods.com; no `preload`). Permissions-Policy adds `payment=()` and `usb=()`.
- **`scripts/audit-site.js` keeps it that way:** it fails on `'unsafe-inline'` in `script-src`, any inline `<script>` (JSON-LD data blocks are fine), any `on...=` attribute in a page or in HTML a script builds, an outside script host the policy doesn't allow, or a Google Fonts link. It also checks the site's own addresses (canonical, og:url, og:image) against the local files instead of the live site, so a new page no longer fails the audit before it's pushed.
- **Poppins is served from our own `/fonts/` folder** (weights 400 to 900, latin and latin-ext, 12 files, 80 KB, from Google Fonts under the SIL Open Font Licence). `@font-face` is at the top of `css/shared.css`; every page preloads 400 and 600. No visitor's IP goes to Google any more. Fonts keep for a week in browsers, like images.
- **Removed the dead Spotify sign-in and in-page player** from `js/discography-app.js` (about 160 lines; it had no button and its pinned script fingerprint was stale). Any `spotify_code_verifier` or `spotify_oauth_state` left on a device is cleared. The Spotify, Apple Music and other listen buttons are plain links, unchanged.
- **Removed the lyrics.ovh fallback.** If `data/lyrics.json` can't load, Lyrics search says "Lyrics couldn't load - check yer connection and try again." instead of fetching 189 songs from an outside service.
- **Umami honours Do Not Track** (`data-do-not-track="true"` on every page, jD's call). Visitors whose browser asks not to be tracked aren't counted, so totals may dip slightly.
- **The old Netlify address forwards:** `https://discography-web-app.netlify.app/*` now 301s to the same path on thehiphandbook.tthpods.com (`_redirects`), so there's one site, one sign-in and one set of game streaks.
- **Integrity checks (SEC-09):** Leaflet already has them, Supabase's library and the fonts are our own files now, and Umami's script can't have one (Umami changes it in place). Left as is, on purpose.
- Tested on a local server that sends the new headers: 19 pages, no console errors and no policy blocks. Checked: audio plays from Backblaze, map tiles and pins (tour map and Passport), YouTube thumbnails, every tour-map popup button, `#show=` links, home search, On This Day, the show pop-up's focus, Lyrics search, the Passport share card (Poppins from our server), sign-in with a fake database in the test tab (wrong number refused, right number signs in, Switch member), the claim page, both games played to the end with share cards, and the privacy page at phone width. The netlify.app forward can only be checked after the push.
- `docs/The Hip Handbook - Overview.md` updated (no inline scripts, fonts, privacy page, Supabase region).
- No scheduled puzzle changed: `scripts/check-game-schedule.js` OK.
- Cache bumped to `hh-v5.4.17`; footer label bumped to v5.4.17

## v5.4.16
**Yawning or Snarling - Patch** - November 1, 2026
Speed on phones over mobile data (pre-relaunch audit Batch 10: PERF-01, PERF-03 to PERF-08, SEO-03, A11Y-10). jD chose option A for the welcome gate on 2026-10-31: no wall.
- **No more full-screen gate.** Every page shows straight away. A first visit quietly gets the same guest pass "Start exploring" used to give, so there is no second download and no reload. Guests see a slim bar at the top: "Got a membersHIP number? Sign in to keep yer shows on any device." with a Sign in button and an X that closes it for good on that device (not shown on the claim page). Sign in opens the same name-and-number form as a pop-up (a native dialog: Esc, the X or a tap outside closes it). Signed-in members see nothing new. Search engines now see the real page instead of a cover, and the page has one heading again.
- **Members:** the Passport's "Sign in with a number" opens the pop-up; "Switch member" signs out to a guest and opens the pop-up after the reload. Guest shows merge into the member's list on unlock, including any left in `tth_guest_shows_pending` by the old flow; the claim page still signs new members straight in, and `?first=` from it opens the pop-up with the name filled in. The press login (TheHip / 1984) still works and keeps the guest's shows. The local preview now behaves like the live site (no "dev" stub session).
- **Umami:** "Gate - Shown" and "Gate - Start exploring" stop (there is no wall to count). New: "Sign-in bar - Shown" (once per device), "Sign-in bar - Open", "Sign-in bar - Closed", "Sign-in - Opened" (Passport or Switch member) and "Sign-in - Opened from invite". "Gate - Member unlock", "Gate - Unlock failed" and "Gate - Claim click" keep their names so the trend lines carry on.
- **Homepage On This Day and Show of the Day** read `data/on-this-day.json` (203 KB, 23 KB compressed; every show with a confirmed date, no setlists) instead of the 2 MB setlist file, show-index.json and show-videos.json. Same picks as before: checked for all 366 dates against the old code, 0 differences. Both boxes show from the first paint with "Checking the archive..." / "Picking today's show..." so the page below moves less. The home search box uses the light tour file; a show's track list loads when its card opens.
- **Tour map** draws from `data/tour-map.json` (572 KB, 51 KB compressed; was 2.6 MB / 149 KB). Track lists are in `data/tour-tracks.json`, fetched the first time a show is played ("Loading the recording..." in the player). Setlists and the video map download alongside, without holding up the map. Tested: Show of the Day's `#play=` link, `#play=random`, `#show=`, an unknown show, View setlist. The On This Day strip shows from the first paint, holds two lines (longer lists end in "..."; tapping still cycles through each show) and says "No shows by The Hip on record for this date." on the days with none.
- **New script `scripts/build-light-data.js`** writes those three files from setlists.min.json, show-index.json, show-videos.json and tth-tour-data.json. It never touches the game pools. Run it after any setlist or tour data change (added to the refresh order in `docs/The Hip Handbook - Overview.md`).
- **Images:** every picture on a page is now WebP (made by the new `scripts/build-webp.js` with ffmpeg): covers and era images at 600 px like the originals, band photos at most 1200 px. 70 images, 7.1 MB of JPEGs to 2.3 MB. The JPEGs stay for link previews (og:image). Band photos, cards and the album window have a set width and height; the homepage photo loads first. `build-youtube-videos.js` writes the WebP era images.
- **Song pages no longer jump** while the song loads (the footer waits below the screen).
- **Fonts:** the unused old Poppins file preload is gone (5 pages), and every page asks for the same weights (400 to 900, including the 500 the tour map uses), so moving between pages reuses the font files. Moving Poppins onto our own server is left for Batch 11.
- `scripts/audit-site.js` now fails if the light data files are out of date, an image has no WebP copy, or a page shows a JPEG from assets-optimized.
- **Lighthouse, phone settings, local copy, middle of 3 runs (before -> after):** home score 72 -> 92, main content 3.7 s -> 2.5 s, jump 0.29 -> 0.14, 546 KB -> 323 KB (and no second download after the gate). Tour map 67 -> 80, 5.1 s -> 4.4 s, jump 0.23 -> 0.07, 513 KB -> 368 KB. Discography 79 -> 82, 5.5 s -> 4.8 s, 1,697 KB -> 895 KB. Song page 83 -> 97, jump 0.31 -> 0.00. Local numbers use gzip, not Netlify's compression, so they only compare with each other. What jumps is left on home and the tour map is mostly Poppins swapping in once it loads, which self-hosting in Batch 11 addresses. No console errors on any of 18 pages.
- No scheduled puzzle changed: `scripts/check-game-schedule.js` OK.
- Cache bumped to `hh-v5.4.16`; footer label bumped to v5.4.16

## v5.4.15
**Yawning or Snarling - Patch** - October 31, 2026
Copy and brand pass on the words fans read (pre-relaunch audit Batch 9: BRAND-02, BRAND-04 to BRAND-14, BRAND-16, plus the adjectival "Hip" list). jD accepted every recommendation on 2026-10-31. Visible copy only; no data value and no scheduled puzzle changed.
- **No more "#" for "number"** (Brand & Style Guide p10-11: the number sign is for hashtags and hex colours only). Game share text and titles now read "Bring It All Back No. 12 - 60 points" and "(Un)Locked No. 12 - 100 points"; the puzzle label and the share-card picture say "Puzzle No. 12" / "PUZZLE NO. 12". membersHIP numbers read "No. 123" (claim page, Passport, the discography member heading). Chart peaks, rank chips and Top 40 badges read "No. 1", "Top 40 No. 6", "Road No. 45"; album text says "number one" for first place. `rankClass()` and the chart-flag test read the new strings. 'Toronto #4' keeps its song title.
- **Adjectival "Hip" recast** (jD's 2026-09-15 ruling: recast, never force "The Tragically Hip [noun]"). "Hip song", "Hip setlist", "Hip show", "Hip fan", "Hip event", "Hip album" and "Hip member" became "song by The Hip", "setlist from The Hip", and so on, or the word was dropped where the page makes it obvious ("Random Song", "Every Song", "Search for a song..."). Kept as feature names: Yer Hip Passport, Yer Hip Links, Yer Hip checklist, On This Day in Hip History.
- **"The Hip" has its capital T** everywhere it is shown (album notes, the Passport map label, the lyrics note). "Gord" replaces "Downie" alone in three album notes.
- **Full show name:** The Top 40 page, its card and the song and album badges say "The Tragically Hip Top Forty Countdown" (TTHTop40 stays the internal short form and the chips say "No. 5 Top 40"). The Links page says "Nine shows" (was six).
- **Sources named the way the guide names them:** "The Tragically Hip Archive", "HipMuseum", "Hipbase" (Links page, tour map credits, song page recordings heading, home page). Buttons say "the Archive" where space is tight.
- **Titles in quotes:** song titles in single quotes and album titles in double quotes in the album, box-set and solo-project descriptions, and the Music Videos intro (which had song titles in italics). Track lists, setlists and feature names are left plain.
- **Album casing:** the five albums show as "Up to Here", "Day for Night", "Trouble at the Henhouse", "We Are the Same" and "Now for Plan A" on Unplucked Gems (headings, covers and the image lookup), the Tour Map and Setlist Explorer tour lists, song pages, the Passport, the Bring It All Back reveal and the (Un)Locked hint. The data files are unchanged: one function, `window.tthAlbumCase` in `js/tth-member-gate.js`, fixes the casing as pages load. "Up to Here Box Set" is renamed in the album list and in both streaming-link lookups.
- **Dashes and commas:** the final-concert album note, the tour-map player's empty track line and "2024-25" lose their em and en dashes. Serial commas added ("70, 60, and 50"; "soundboards, rarities, and compilations"; "box-set rarities, and unreleased demos"; the World Container show list).
- **Wording:** "pilgrimed" is "made the pilgrimage to", "IMDB" is "IMDb", "Sign up for Yer Letter" (capital F gone), "Saskadelphia was originally the working title of "Road Apples"..." (the missing subject), "most-played" spelled one way, "Gig database and fan resource", "behind-the-scenes access". Errors read "Couldn't load the setlist data. Check yer connection and refresh." on Live Stats, the Setlist Explorer, the tour map, Music Videos and the video archive; "yer search" and "Yer personal concert history" replace "your".
- **Names and contact:** the home-screen label (`apple-mobile-web-app-title` on every page, `manifest.json` `short_name`) is "The Handbook". Phones that already installed the app keep their old label. The footer, the lyrics-fix email and the song-page lyrics link use tthpodcastseries@gmail.com (the guide's active public address); jd@tthpods.com is no longer linked.
- **Not changed, on purpose:** the Unplucked Gems notes (third-party text, jD's ruling: keep as the tracker wrote them), music-video notes, tour date notes and venue names in the data files, and "landmark"/"distinctly dreamy" wording. `scripts/build-seo-pages.js` and the 192 generated pages were rebuilt (`song.html` and `discography.html` copy changed).
- **jD's answers, same day:** the countdown is "the 2025 fan countdown" (was "2024-25"), and the live series is "From the Vault" (was "From The Vault"; "Live from the Vault" in the Halifax note). The titles changed in the album list, both streaming-link lookups, `data/discography.json` and `data/song-index.json` together, so song pages and the album window agree.
- **Also jD's call:** the Long Time Running note ends "Originally aired on CTV." (the "moved up after Gord's passing" half is gone; nobody could say what moved). "Pierre and Francois Lamoureux" stays as written.
- **Two "#" signs missed:** the claim page now says "You're membersHIP No. 123." after a fan claims a number, and the 'Introduce Yerself' note reads "First number one solo album." Tape names on Unplucked Gems ("Comp #5", "New Stuff #1") are third-party labels and stay as written, like 'Toronto #4'.
- Cache bumped to `hh-v5.4.15`; footer label bumped to v5.4.15

## v5.4.14
**Yawning or Snarling - Patch** - October 31, 2026
Accessibility and colour (pre-relaunch audit Batch 8: A11Y-01 to A11Y-06, A11Y-08, A11Y-09, A11Y-10, BRAND-03, BRAND-15). jD ruled on 2026-10-31: Red and Gold never set words, the Handbook included (option C).
- **No word on the site is Red or Gold any more.** About 180 places set words in Red or Gold; they are now White or Light Grey, and gold shows as a line instead: a gold underline under links and section headings, gold borders on buttons, gold outlines on focus. Tags and badges keep their dim Red or Gold fill with White words on it. The "THE HIP HANDBOOK" title, the map title and the gate title are all White. Pressed buttons (Passport, Bring It All Back card sizes) are a Gold field with Deep Black words (8.2:1). A page check of 18 pages finds 0 Red or Gold words. Red and Gold stay as fills, bars, borders and underlines (the song-page year bars, map pins, buttons).
- **Contrast.** Red text was 2.9 to 3.4:1 on the dark pages; it is gone. The Passport "Find yer shows" button is White on Red (5.9:1, was gold on red at 2.5:1). The footer version label and the unseen songs on the Passport are Mid Grey #929292 (6.2:1, were 3.4:1 and 4.1:1). The salmon-red error and wrong-guess text (#ff6b6b, not a brand colour) is White; the "Give up" confirm is White on Red.
- **Share cards** (Bring It All Back, (Un)Locked, Passport): the score, labels and totals are White; gold stays as the frame. Each card's picture now has alt text made from its own words, for example "Bring It All Back, puzzle 2: Stumped today. 0 points today. Total: 0 points. Streak 0. Win rate 0%."
- **Photos:** the five band photos describe what is in them (the stage and crowd, the dark red curtain, the highway overpass, the rocks by the lake, the tiled plaza); the photographer credit stays in the visible caption. Unplucked Gems album covers have empty alt text (the name is right beside them).
- **Tour map:** every pin is named "Venue, City, date" for screen readers and hover; pins are 24 x 34 px (were 20 x 28); clusters say "N shows in this spot. Press Enter to zoom in." Enter on a pin opens its popup and puts focus inside it, Esc closes it and returns to the pin. The seek bar is a real slider (arrow keys work), Play/Pause and the tracklist button say what they will do, tracks in the list can be played with Enter, and the player is a named region. The page has a main landmark. Two pins that sit under a cluster at the default zoom still measure under 24 px (axe `target-size`); they stay reachable by keyboard.
- **Discography:** the category tabs now only contain tabs (the heading and Random Hip Song button were inside the tab list); the details dialog is out of the Tab order while closed (it was invisible but focusable) and has a name; album, Top 40 and Unplucked Gems cards are named by their visible text, so "click Details" works by voice.
- **Song page:** the 32 year bars are no longer buttons (8 px wide); a "Pick a year" drop-down does the same job by keyboard, and the bars still work by mouse and touch. Links inside sentences are underlined.
- **Gate:** it is a named dialog, its title is no longer a second page heading, and focus starts on "Start exploring" (a button, so no phone keyboard pops).
- **(Un)Locked and Bring It All Back by keyboard:** both played to the end with Tab, arrows, Enter and Esc only. When the game ends focus lands on the result instead of vanishing with the form; the suggestion list items are marked as presentation so the listbox is valid and the highlighted suggestion has a visible outline. Search and text boxes that hid their focus ring (Bring It All Back, song page, lyrics, setlists, map search, panel searches, music videos, the invite page) show a 2px gold outline.
- **Reduced motion** now applies on every page (card flips, panel slides, smooth scrolling, map zoom and fade), not just home and discography.
- Main landmarks added on the tour map, the invite page, Music Videos and Unplucked Gems.
- **Scores** (Lighthouse accessibility, guest session so the gate is passed): home 95 to 100, discography 83 to 100, tour map 93 to 96, Passport 92 to 100, song page 91 to 100. axe problems on those five pages: 74 elements before, 2 after (the two covered pins above).
- Cache bumped to `hh-v5.4.14`; footer label bumped to v5.4.14

## v5.4.13
**Yawning or Snarling - Patch** - October 31, 2026
Search that forgives apostrophes and accents, and everyday fixes (pre-relaunch audit Batch 7: FUNC-05, FUNC-06, FUNC-07, FUNC-09, FUNC-10, FUNC-12, FUNC-13, GAME-02, GAME-03, GAME-10, GAME-13, DEV-02, DEV-03, DEV-04). jD approved the wording on 2026-10-31.
- **Fixed: searches missed results over apostrophe style and accents.** iPhones type curly apostrophes, most of the data has straight ones, and some has curly. Lyrics, Setlist Explorer, the home search box and the tour-map search now fold both the typed text and the data the same way: curly and straight apostrophes match, accents are ignored both ways ("Montreal" finds "Montréal", "Trois-Rivieres" finds "Trois-Rivières"), and the odd dash in a name like 'Sainte-Marie' matches a plain hyphen. One helper, `tthFold` in `js/shared-footer.js`, does it for all four. Checked: `it's` and `it’s` both give 299 matches in 110 songs, `ain't` and `ain’t` both give 26, `naivete` finds 'naiveté', `Didn't Love Me` and `Didn’t Love Me` both give 12 shows, `Burl's Creek`, `Montreal` and `Montréal` both give 28 shows. Lyric highlighting still lands on the right letters. The two curly-apostrophe song names in the setlist data are left as they are.
- **Setlist and tour-map search now find a show by date.** `1996-07-27`, `27-07-1996`, `27/07/1996`, `July 27, 1996` and `July 1996` all work (setlists: 1 show, 10 shows for July 1996). The home search finds shows by the same date forms.
- **Fixed: the lyrics box left old results up when emptied or down to one letter.** It now clears the results and shows the "type a word or phrase" hint straight away.
- **Audio player says what happened.** A shared `#play=` link, a bookmark or a home-screen launch is often blocked by the browser until the fan taps: the player now shows "Tap play to start" with the play button, instead of a pause button and silence. A missing or unreadable file shows "This recording couldn't be loaded - skipping to the next one." and moves on (on the last track: "This recording couldn't be loaded."). The button follows what the audio is really doing, and the failures no longer show up as "JS Error" events in Umami. Tested in Chrome with a blocked play and with missing files; a real iPhone is not tested.
- **Unknown tour-map links say so.** `#show=` or `#play=` with a show that isn't there shows "Couldn't find that show. Try the search box."; a show with no recording says "No recording for that show yet." An unknown `/song/` address that still reaches the song page (local testing) is marked noindex.
- **Phones.** Live Show Stats and the Lyrics search button no longer scroll sideways at 320 and 375 px (the song name now wraps and the count has its own column; 61 px and 19 px too wide before, none now). Every text box and drop-down is 16px on phones so iPhone Safari stops zooming in on tap (pinch-zoom still works). Tap targets under 24 px at 375 px (links and buttons, counted the way the audit did): Live Show Stats 65 to 1, Setlists 21 to 1, Music Videos 37 to 1, tour map 7 to 1, song page 48 to 33; the one left on each page is the "Designed by" link in the footer, which sits inside a sentence. The home-page pop-ups already had `-webkit-backdrop-filter` (DEV-03 was done before this batch).
- **Added the missing favicon on the Claim Yer membersHIP page** (same maple leaf as the other pages), plus a `/favicon.ico` (the red TTH app icon) so browsers that ask for it by name stop getting a 404.
- **Games.**
  - The "Next puzzle in" countdown now reloads when the puzzle number changes, not only if a tick lands on exactly zero (it missed about half the time). Tested by moving the clock past midnight in both game pages' logic. A fan who finishes a game after midnight sees "A new puzzle is out. Play it now" instead of a reload, so the score and copy button stay.
  - Share text: the link starts with `https://`. Bring It All Back adds the score in words: `(3 of 5)` or `(missed)`. A (Un)Locked straight guess shows `🔓 Straight guess - no words needed` instead of five black squares that read as a loss.
  - (Un)Locked keyboard play: after a guess on words 1 to 5, focus moves to the word box (to the first letter tile on a touch screen, so the keyboard doesn't pop up); tapping a letter keeps focus on the next free tile, then on Unlock; the song suggestions take Arrow Up/Down and Escape.
  - "How it works" on both games now starts: "A new puzzle drops every day at midnight yer time, wherever you are." (GAME-03; the rule itself is unchanged.)
- No scheduled puzzle changed: `scripts/check-game-schedule.js` reports both game files byte-identical to HEAD and to v5.4.10.
- Not done: the song page's 32 year bars (about 9 px wide on a phone) are still under 24 px; that belongs with Batch 8's A11Y-06. Footer links that sit inside a sentence are left alone.
- Cache bumped to `hh-v5.4.13`; footer label bumped to v5.4.13

## v5.4.12
**Yawning or Snarling - Patch** - October 31, 2026
Shared links show the right preview card, and search engines get clean signals (pre-relaunch audit Batch 6: SEO-01, SEO-02, SEO-04, SEO-05, SEO-06, SEO-07, BRAND-01, LINK-05).
- **Fixed: every shared song, /lyrics, /setlists and /top-40 link showed the same generic card.** Facebook and iMessage don't run scripts, so they only saw the tags in the file Netlify sent, and one file served every song. There is now a real file per address: `song/<slug>.html` for all 189 songs, plus `lyrics.html`, `setlists.html` and `top-40.html`. Each has its own title, description, canonical and og tags, and song pages carry the song's name and a one-line summary in the page itself, so search engines that skip scripts see content. `/my-shows` already had its own tags. Written by the new `scripts/build-seo-pages.js` (no packages, no build step on Netlify); it reads `song.html`, `discography.html`, `data/song-index.json` and `FEATURE_VIEWS` in `js/discography-app.js`. Never edit the generated files by hand.
- **Run `node scripts/build-seo-pages.js` after any song or page-template change** (it is step 5 in the data-refresh order in `docs/The Hip Handbook - Overview.md`). `scripts/audit-site.js` now fails if the files are out of date, if a page's canonical isn't in `sitemap.xml`, if a sitemap address isn't its page's canonical, if a preview tag is missing, or if preview text says "Tragically Hip" without "The".
- **Fixed: made-up song addresses (`/song/not-a-song`) showed a normal page.** They now get the 404 page with a real 404 status. `_redirects` and `netlify.toml`: `/song/*` points at `404.html` with status 404 and the three feature rewrites are gone (their files exist now). `/song` (the list) and the `/song/just-another-midnight` redirect are unchanged. Capital letters in a song address (`/song/Grace-Too`) now 404. A trailing slash (`/song/grace-too/`) may too; no redirect was added because it could loop and can't be tested before Netlify. Check after the push.
- **Fixed: "Home" and the tour-map links on song pages** were relative, so from `/song/<slug>` they pointed at `/song/index.html` and `/song/tour-map.html` and only worked because every `/song/` address showed the song page. They are now `/index.html` and `/tour-map.html`, and the audit checks for it.
- **Page titles lead with what the page is** (jD's call): "Live Show Stats (38 Years Old)", "Discography (Music @ Work)", "Live Show Tour Map (About This Map)", "Music Videos (They Shot A Movie Once)", "My Concert History (In View)", "Lyrics Search (Poets)", "Setlist Explorer (Family Band)", "Fan-Ranked Top 40 (TTHTop40 Countdown)", all ending "- The Hip Handbook".
- **Naming:** "Tragically Hip" without "The" is recast, never forced into "The Tragically Hip [noun]", in preview text, page text, `manifest.json`, the Spotify player name (now "The Hip Handbook"), `data/music-videos.json` and `data/youtube-videos.json` (with `scripts/build-youtube-videos.js`, which also lost an em dash). Also recast "Hip song" and "Hip concerts" in preview text. Left alone: `r/TragicallyHip`, the title of an outside article on the Links page, third-party file names, "Hip Handbook" short names. Not swept: "Hip" used as an adjective in page body text (for example "Search for a Hip song...").
- **Preview pictures:** every page has `og:image:width`, `og:image:height` and `og:image:alt` (the photo's alt text is the homepage's own). The Claim Yer membersHIP page gets a preview image and `twitter:card`. The discography pages use `band-photo-4.jpg` (credited to David Bastedo on the homepage) instead of the small `band-photo-2.jpg`. The 404 page's preview text no longer describes the discography.
- **Search:** `sitemap.xml` adds `/song`, and each address is its page's canonical. The homepage has WebSite and Organization structured data. Not done: redirecting `.html` addresses to pretty ones, because the service worker's saved copies use `.html` paths and a redirect would break offline pages. Needs its own decision.
- **Added the missing cover for "Live July 22 - August 20, 2016"** (`assets-optimized/live-albums/Live-2016.jpg`, 600x600, from jD's 1500px artwork).
- After the push, check previews in the Facebook Sharing Debugger (developers.facebook.com/tools/debug): a song, `/lyrics`, `/setlists`, `/top-40`, the home page. Click "Scrape Again" on each. Also open `/song/grace-too/` (trailing slash), `/song/not-a-song` (should say 404) and `/song/just-another-midnight` (should land on Another Midnight).
- Cache bumped to `hh-v5.4.12`; footer label bumped to v5.4.12

## v5.4.11
**Yawning or Snarling - Patch** - October 31, 2026
Make sure every deploy reaches returning fans, home-screen app included (pre-relaunch audit Batch 5: FUNC-03, PERF-02, FUNC-11, PERF-09, DEV-01, FUNC-15).
- **Fixed: fans could be stuck on old CSS and JS after a release.** The service worker used to serve CSS and JS from the phone's copy and only refreshed them when `CACHE_NAME` was bumped by hand (four past releases missed it). Pages, CSS, JS, data and the manifest are now all network-first: the phone asks the server every time (a quick "not modified" when nothing changed) and only uses its copy when offline. A release now arrives even if the bump is forgotten (tested: a changed footer with an unchanged `service-worker.js` showed on the first open). Images and other files show the saved copy and refresh it in the background.
- **Moving off the old worker:** the first page a fan opens after this deploy is still served by the old worker (new page, old CSS/JS). The new worker spots the old `thc-` caches, deletes them, and reloads the open page once, so the mix lasts a couple of seconds. This happens once per device; later releases never reload. Cache names are now `hh-v...`. Tested in Chrome: an installed v5.4.10 moved to v5.4.11 about 2.5 seconds after opening, with only the new cache left. Older iPhones may not support the automatic reload; if not, the next page they open is fully new.
- The service worker install no longer fails as a whole when one file can't be fetched (each file is cached on its own), so a missing file can't leave a phone on the old worker.
- **First visit downloads much less.** The precache is the small shell only (pages, CSS, page scripts, `discography.json`, `missing-lyrics.json`, manifest). Setlists, tour data, lyrics, the song index, Unplucked Gems, show videos and the Supabase library are cached the first time a page uses them. Trade-off: a data-heavy page never opened before won't work offline.
- Responses are only cached when complete (status 200); audio/video range requests are left alone.
- **Fixed: lyrics corrections never reached returning fans.** The saved lyrics copy now carries a fingerprint of the `lyrics.json` text it came from. Lyrics search starts on the saved copy, checks in the background and swaps in the new file when it differs; song pages fetch fresh and fall back to the copy offline. Hand edits count too (the file's `generated` date doesn't change on hand edits, so it isn't used). `tth_lyrics_cache_v4` no longer needs bumping.
- `_headers`: images (`/assets-optimized/*`) and icons (`/icons/*`) are kept by browsers for a week. Pages, CSS, JS and data stay "check every time". Replace an image under a new file name, never overwrite it.
- **Fixed: in the iPhone home-screen app the top of each page sat under the clock and notch.** The status bar style is now `black` instead of `black-translucent` on all 14 pages, so pages start below it. Not checked on a real iPhone yet; an icon added before this may need removing and re-adding.
- Added `<meta name="mobile-web-app-capable" content="yes">` next to the Apple tag on all 14 pages (clears the deprecation warning).
- `scripts/audit-site.js` now fails if a precached file is over 250 KB, if `CACHE_NAME` and the footer version differ, or if a page is missing the home-screen tags.
- Cache bumped to `hh-v5.4.11`; footer label bumped to v5.4.11

## v5.4.10
**Yawning or Snarling - Patch** - October 31, 2026
Data and link fixes fans will notice (pre-relaunch audit Batch 4: DATA-01, DATA-02, DATA-03, DATA-05, DATA-06, DATA-07, DATA-08, DATA-12, DATA-16, LINK-02, LINK-03, LINK-04, GAME-06, GAME-07, GAME-08). jD made the calls on 2026-10-31.
- **Fixed: one song, three "times played" numbers.** The official count is the song page's: setlist.fm after the October 2026 corrections, with each song in a medley counted ('New Orleans Is Sinking' 878 everywhere, was 836 / 878 / 830). The album flip cards now read `data/song-index.json` instead of the frozen March 2026 blend in `live-play-counts-merged.json` (no longer loaded or precached). "As Opener" and "As Encore" come from setlist.fm too; "Sources" is now "Source: setlist.fm". `scripts/build-song-index.js` adds `o` (times it opened a show) and `e` (times in an encore) to each song.
- **Fixed: Live Stats said 'Butts Wigglin'', 'Just as Well', 'Ouch' and 'We'll Go, Too' were never played live.** Live Stats now matches names, aliases and medleys exactly the way the song pages do, and takes "Never Played Live" from the official song list, so it says 19, the same as the Passport. Every Live Stats count now matches its song page. Medley strings are split into their songs, and setlist.fm's "New Song" and "Past..." placeholders are left out (they stay in the setlists). Unique songs played: 284 (was 293).
- **Fixed: (Un)Locked would have shown "chorus" as a lyric word** on puzzles #116 'At the Hundredth Meridian' (Feb 27, 2027), #249 'Radio Show' (Jul 10, 2027) and #343 'Last American Exit' (Oct 12, 2027). Only that word changed, picked with the builder's own rules: "huge", "connection" and "offer". No other puzzle changed. The [Chorus] / [Verse] marker lines are gone from those songs and 'Blow at High Dough' in `data/lyrics.json`, and `build-lyrics.js` and `build-trunk-pool.js` now skip lines like that. The saved lyrics key is now `tth_lyrics_cache_v4`, so fans' devices load the cleaned lyrics.
- **(Un)Locked album hint:** when the album is named after the song (#43, #86, #148, #299, #348, #358), the last hint is the year it came out instead. 'Forest Edge', 'Problem Bears' and 'Ultra Mundane' (#405-#407) now get "In Violet Light" (jD confirmed). The builder adds `ay` (the year) to each puzzle. "How it works" says so.
- **Bring It All Back:** the city hint and reveal show the state or province only for US and Canadian shows ("Brussels", not "Brussels, BE-BRU"). The reveal no longer says "World Container Tour tour". Broadcasts, festivals and Music Without Borders show as they are. Display only, no puzzle changed.
- **Apple Music buttons:** every link now goes to the Canadian store (`/ca/`), so 'That Night in Toronto' works outside Canada. From The Vault Vol. 6 and Road Apples Box Set (Apple's Road Apples (Deluxe)) point to the right albums. Vol. 1 to 5 aren't on Apple Music in Canada or the US, so they have no button (Vol. 2 used to open a Dierks Bentley album). Added "Live July 22 - August 20, 2016". All 25 IDs were checked against Apple's lookup service and load.
- `yerletter.tthpods.com` now forwards to https://subscribe.tthpods.com (the Cyberimpact page it used was gone).
- Unplucked Gems: removed the "Listen" link on the Now For Plan A "Unknown [Demos & Outtakes]" entry (it went to an unrelated XXL story).
- Wording: "1,355 live shows and appearances", and "1985 to 2022" where the full count is given (Massey Hall 2021 and the NAC 2022 are in the data). The tour map keeps "1985 to 2016" because its year slider stops at 2016. Live Stats says 1,089 setlists (what it counts), "1,089 with setlists" (was "full setlists"), "380 videos: concerts, soundboards, broadcasts, and rarities", and "Official videos for 36 songs" (the "We Are the Same" trilogy is one film).
- Lyrics tab stats: "4,476 Different Words" and "36,368 Words of Lyrics", counted from the lyrics when they load, replace "0 Cached Songs" and "API lyrics.ovh". The old count never updated because the Lyrics view has no tab button.
- Cache bumped to `thc-v5.4.10`; footer label bumped to v5.4.10

## v5.4.9
**Yawning or Snarling - Patch** - October 31, 2026
Protect the games and data before any data fix (pre-relaunch audit Batch 3: GAME-01, REL-06, GAME-12, GAME-05). Scripts only; nothing fans see changes, and no puzzle moved.
- **Fixed: re-running `scripts/build-game-pool.js` reshuffled every Bring It All Back puzzle, today's included.** It now keeps the existing order. Every puzzle up to and including tomorrow is copied exactly. Later days keep their show and only refresh its details (venue, city, tour, songs, recording flag), so data fixes still reach them. A later show that leaves the pool is replaced on its own day (by a new show, or else the last day's show), and the run lists each changed day. New shows go on the end. It checks itself and refuses to save if a puzzle up to tomorrow would change. Test run: removing one future show used to change 965 days; now it changes 2 (that day and the last day).
- `scripts/build-trunk-pool.js` ((Un)Locked) was already append-only. It now also checks every existing puzzle kept its song, words and scrambles before saving.
- Both game builders refuse to start a whole new schedule when their file is missing, unless given `--force`, and keep the old `built` date when nothing changed, so a re-run leaves the file byte-identical.
- New `scripts/check-game-schedule.js`: compares both game files with the last commit (or `--ref`, or `--before <folder>`) and fails if any scheduled puzzle moved, or if today's or tomorrow's changed at all. Run it after any builder run and right before a push. This run: both files byte-identical.
- **Fixed: `scripts/fetch-setlist-data.js` would wipe all 614 recordings** and `scripts/build-lyrics.js` would replace the hand-corrected lyrics. Both now stop before downloading anything while their data file exists, explain what would be lost, and only go ahead with `--force`.
- (Un)Locked builder: a scheduled puzzle whose song is gone from `song-index.json` (a changed slug) now stops the build with an error instead of a warning, because no guess could win it. `scripts/audit-site.js` checks the same thing.
- (Un)Locked builder: the macOS word list is fingerprinted. On a different word list (another Mac or macOS version) the schedule and play links still refresh, but no new songs are added unless given `--force`.
- Both builders print when their schedule runs out, and warn loudly when fewer than 60 days are left. Bring It All Back: last new puzzle #967 on June 22, 2029. (Un)Locked: last new puzzle #407 on December 15, 2027. After that both quietly repeat from puzzle #1 (unchanged for now). **jD to decide** before November 2027: (a) add a second round to the end with new scrambles, keeping the 90-day gap across the join (recommended for (Un)Locked); (b) show "no new puzzle today" after the last day; (c) let it repeat from #1 as it does now.
- Data-refresh notes updated in `docs/The Hip Handbook - Overview.md` and `scripts/apply-setlist-corrections.js`
- Cache bumped to `thc-v5.4.9`; footer label bumped to v5.4.9

## v5.4.8
**Yawning or Snarling - Patch** - October 31, 2026
Member safety from the pre-relaunch audit (Batch 2: FUNC-02, REL-02, DB-02, DB-04).
- **Fixed: a guest who tapped "Sign in with a number" on the Passport lost every show they'd marked.** Their shows now wait in `tth_guest_shows_pending` while the gate is up. Signing in with a number merges them into the member's list (no duplicates) and saves it; tapping "Start exploring" or using the press login hands them back; claiming a new number on the claim page picks them up too. New `TTHMember.signInWithNumber()` in `js/tth-member-gate.js`; "Switch member" for members still just signs out.
- Sign-in errors from the database show plain words: too many tries, no match, or a save that would remove too many shows (`TTHMember.friendlyError`).
- `docs/The Hip Handbook - Database Schema.sql`: the full membersHIP database setup (table, number generators, the three site functions, RLS helper, storage rule), code only, so it can be rebuilt.
- `docs/The Hip Handbook - Passport Guessing Stopgap.sql`: limits failed sign-ins per visitor and overall, stops one save from removing more than 10 shows, and makes the number generators internal only. Run by hand in the Supabase SQL Editor.
- Cache bumped to `thc-v5.4.8`; footer label bumped to v5.4.8

## v5.4.7
**Yawning or Snarling - Patch** - October 31, 2026
Security quick fixes from the pre-relaunch audit (Batch 1: SEC-02, SEC-12, SEC-07, MAP-10, LINK-01, MAP-06).
- **Fixed: a crafted `#song=` link could put its own HTML into the discography page.** Song titles, album names, descriptions, notes, and lyric snippets are now escaped before going into the page, on the discography page and in the home page's On This Day, search dropdown, and show card. `escapeHtml` in `js/discography-app.js` now also escapes apostrophes and accepts numbers; `index.html` gets a matching `esc()` helper.
- Lyrics search highlighting matches the escaped text, so searches with apostrophes ("don't") still highlight.
- **Footer credit link** now goes to https://home.tthpods.com. The old tragicallyhippodcast.com address was never registered.
- `/package-lock.json`, `/supabase/*`, and `/data/source/*` now return 404 on the live site (`_redirects` and `netlify.toml`).
- The `/scripts/*` 404 page shows as a normal page instead of raw code (dropped the forced `text/plain` in `_headers`).
- setlist.fm scripts read `SETLIST_FM_API_KEY` (the name in `.env`) as well as the old `SETLISTFM_API_KEY`; run them with `node --env-file=.env`.
- `scripts/check-spotify-urls.js` is no longer gitignored, so it's backed up with the repo (it has no keys).
- Cache bumped to `thc-v5.4.7`; footer label bumped to v5.4.7

## v5.4.6
**Yawning or Snarling - Patch** - October 31, 2026
Member details are private again.
- **Fixed: membersHIP details were readable with the site's public key.** The `forum_members` table is now closed to the public key. The site reaches it only through three database functions: `claim_member` (new - saves a new member and returns just the number), `unlock_member`, and `update_attended_shows` (both already ran with the owner's rights, unchanged).
- "Get my number" (`forum-invite.html`) calls `claim_member` instead of writing to the table. First and last name fields cap at 50 characters, favourite song at 200, matching the function.
- The database change is `docs/The Hip Handbook - Member Data Lockdown.sql`, run by hand in the Supabase SQL Editor: Part 1 before this deploy, Part 2 after.
- Cache bumped to `thc-v5.4.6`; footer label bumped to v5.4.6

## v5.4.5
**Yawning or Snarling - Patch** - October 31, 2026
The lyrics archive is complete: every song in the Handbook now has its words.
- **Three new lyrics**: 'Ultra Mundane', 'Problem Bears', and 'Forest Edge', the fan-club bonus tracks from "In Violet Light". Lyrics search now covers 188 songs, and the "Help Complete the Archive" call-out retires itself now that nothing is missing.
- **'Dare Devil (Reprise)'** shows the 'Daredevil' lyrics on its song page. It gets no (Un)Locked puzzle, since its words would point at 'Daredevil'.
- **'Day for Night' comes off the song list**: it's the album, not a track. The official list is now 189 songs, and its song page and sitemap entry are gone.
- (Un)Locked keeps all 404 puzzles in place and adds the three new songs at the end (puzzles 405 to 407).
- Returning visitors reload the lyrics (cache key v3), and the lyrics counts on the site read 188.

## v5.4.4
**Yawning or Snarling - Patch** - October 31, 2026
(Un)Locked moves to a points ladder, so guessing along the way always pays and holding back never does.
- **Score depends only on when you name the song**: 100 before any word (a free first shot - a miss there costs nothing), then 90, 80, 70, 60, 50 after words 1 to 5, and 30 with the album hint. Wrong guesses no longer cost extra; a miss just moves you down a rung.
- **A guess after every word**: each unlocked word must be followed by a guess or a Pass before the next word opens. That's at most seven guesses.
- **The album hint is the last rung**: it appears on its own after a miss on word 5, for one final guess. Missing that is a loss. Give up still works any time.
- **Revealing a word costs 10** (was 20). A win always scores at least 10, so the lowest wins are 30 (every word unscrambled, plus the album) and 10 (every word revealed, plus the album).
- Share squares drop the red wrong-guess marks (the ladder already says how far down you went). The stats chart gains an album-hint row; saved stats carry over.
- The pitch page's built-in practice puzzle plays by the same rules.

## v5.4.3
**Yawning or Snarling - Patch** - October 31, 2026
(Un)Locked players who unlock all five words and still don't know the song now have a way forward.
- **Album hint (-20)**: shows up once all five words are unlocked and names the album the song first came out on (its studio album or EP, else its first release, like a box set). It's greyed out when buying it would drop the score to 0. Adds 💿 to the share squares.
- **Give up**: available the whole game, with a second tap to confirm. Shows the song and counts as a loss (0 points, streak reset).
- The reveal now says which album the song is from.
- `scripts/build-trunk-pool.js` adds the album (`al`) to every puzzle; the schedule, versions, and words are unchanged.
- **Practice puzzle removed** from the site (`/unlocked?practice`), as planned. The pitch page keeps its own playable copy.

## v5.4.2
**Yawning or Snarling - Patch** - October 31, 2026
- **Practice puzzle for (Un)Locked** at `/unlocked?practice`, playable any time (including before the game opens November 4). It uses Morning Moon, one of the songs that sit out of the schedule, so it spoils no real day. It saves separately and doesn't touch stats, streaks, or sharing, and ends with "Play today's puzzle" and "Practise again".
- The "opens November 4" message now links to the practice puzzle.

## v5.4.1
**Yawning or Snarling - Patch** - October 31, 2026 (before the game opens November 4)
A bigger (Un)Locked schedule, so the game runs well past its first few months.
- **404 puzzles** (was 176), running to December 12, 2027. Songs come back: each song gives up to 3 versions with five different words each, and no word is used twice for the same song. 176 songs appear once, 140 twice, and 88 three times.
- **Repeats are spread through the year** instead of waiting until every song has been used. The same song never returns within 90 days (average gap 150), and the first 3+ months (to February 20, 2027) are all new songs. A song's best version (the one with its most telling word) goes out first.
- `scripts/build-trunk-pool.js` builds the versions and the schedule. After launch it stays append-only: songs that gain lyrics later join the end with their first version only.

## v5.4
**Yawning or Snarling** - October 31, 2026 (game opens Wednesday, November 4)
A second daily game. v5.2 and v5.3 stay reserved for listening paths and fan voting.
- **(Un)Locked in the Trunk of a Car** at `/unlocked`: one Hip song a day, locked behind five scrambled words from its lyrics. The words run from the vaguest (shared with a few other songs) at the top to the biggest giveaway at the bottom, and unlock in that order. Tap the letter tiles or type to unscramble; name the song at any time from a title list.
- **Points**: 100 for naming the song with no words unlocked. Each word unscrambled costs 10, a revealed word 20, and each wrong guess 10. Wrong unscrambles are free. At 0 the trunk stays locked. Streak, win rate, total points, and a words-unlocked chart, like Bring It All Back.
- **Play it** after the reveal: Spotify (a direct track link for 62 songs, search for the rest), Apple Music, YouTube Music, and the latest Hip Archive show with the song (158 of 176). Refreshed each build; the words and order aren't.
- **Sharing**: text squares (green unscrambled, yellow revealed, black never needed, red per wrong guess) and the same three score card sizes. Neither shows the song or its words.
- **`scripts/build-trunk-pool.js`** builds `data/trunk-pool.json`: 176 puzzles (about six months), shuffled once and locked - songs that gain lyrics later join the end, so no day's puzzle changes after launch. Each word appears in 6 or fewer songs, isn't a title word, and has no other anagram in the dictionary. Two spellings in `lyrics.json` are skipped until checked ('Northhumberland' in Silver Jet, 'Forksake' in New Orleans Is Sinking). Nine songs have too few usable words and sit out.
- Home page: a card in the Play group beside Bring It All Back.

## v5.1.7
**Grace, Too - Patch** - October 31, 2026
Lyrics on the song pages.
- **New Lyrics card** on every song page with lyrics (185 of 190), under "On record". It's closed by default and fetches `data/lyrics.json` only when opened, reusing the copy lyrics search saves (`tth_lyrics_cache_v2`) and saving one for it. The lyrics are marked `data-nosnippet`, so Google won't quote them in search results. A "Send jD a fix" link sits under them.
- **Songs without lyrics** (Day for Night, Dare Devil (Reprise), Ultra Mundane, Problem Bears, Forest Edge) show "No lyrics for this one yet" with an email link instead.
- **`scripts/build-song-index.js`** now matches each song to its `lyrics.json` key (`l` in `data/song-index.json`), so 'Montreal (Live)' lyrics land on Montreal. Re-run it whenever `lyrics.json` gains songs.

## v5.1.6
**Grace, Too - Patch** - October 30, 2026
Lyrics archive pass, cross-checked against the 214 options on the official song list (Google Form).
- **16 new lyrics** (169 -> 185 songs): the five Up to Here box set rarities, If You Lived Here, Radio Show, the five Phantom Power box set songs, No Threat, The New Maybe, Hush, and Skeleton Park. The "Help Complete the Archive" list is down to 5 (Day for Night, Dare Devil (Reprise), Ultra Mundane, Problem Bears, Forest Edge).
- **Lyrics search covers every song in `data/lyrics.json`**, not just studio album and EP tracks, so the box set and Yer Favourites songs are searchable. The browser lyrics cache key is now `tth_lyrics_cache_v2`, so returning visitors reload once. Counts read 185 songs and 20 albums.
- **We Are the Same**: Hush and Skeleton Park added as bonus tracks 13 and 14.
- **Just Another Midnight (1988 Demo)** is folded under Another Midnight (`scripts/build-canonical-songs.js`); canon is 190 songs. `/song/just-another-midnight` redirects to `/song/another-midnight`.
- **Song pages now list demos released under another name**: Another Midnight (Up To Here Box Set demo), Cordelia (Angst on the Planks demo), and Poets (Super Farmer Nano Baby Version) (`scripts/build-song-index.js`).

## v5.1.5
**Grace, Too - Patch** - October 29, 2026
Data fact check. Full findings and sources: `audits/The Hip Handbook - Data Fact Check - October 2026.md`.
- **Fully Completely track order fixed**: Fifty Mission Cap is track 9 and Wheat Kings is track 10 (album page and `data/discography.json`).
- **Box sets rebuilt from MusicBrainz.** The Road Apples, Phantom Power, and Up to Here track lists were mostly wrong (missing album tracks, songs from other albums, made-up live and demo discs). Fully Completely's live disc is now the real Live at the Horseshoe Tavern (Sept 13, 1992). Each box description now names its actual discs. Road Apples box date: November 12, 2021 (was October 15).
- **On This Day milestones**: removed the Rock and Roll Hall of Fame induction (no record of it), the placeholder Jan 1, 1984 formation date, and the Feb 5, 1986 "first gig" (the setlist data has 1985 gigs). Canadian Music Hall of Fame moved to April 3, 2005 (Junos, Winnipeg), and the Canadian Songwriters Hall of Fame to September 26, 2026 (Toronto).
- **Album facts**:
  - Live Between Us: May 20, 1997 and 4x Platinum (was November 18 and 6x).
  - Yer Favourites: #1 and Diamond (was #8).
  - Up to Here: peaked at #9 (was #13).
  - Saskadelphia: recorded at Kingsway Studio (was "Barris Studios"), and the #66 is now labelled as Billboard's Top Current Albums chart.
  - Trouble at the Henhouse: added Group of the Year (1997).
  - Hipeponymous: Junos are CD/DVD Artwork Design and Music DVD of the Year (2006).
  - Away Is Mine: dropped the unsourced producer credit.
  - Mercury Sea: "Bottrill" spelling fixed.
  - Vault Vol. 5 and A National Celebration: "My Music at Work" spelling fixed.
- **New release: Live July 22 - August 20, 2016** (August 21, 2026, #46 in Canada), with 29 tracks. Live category stats now read 9 albums, latest 2026. No cover art yet, so the card shows its gradient.
- **Top 40**:
  - Countdown year is 2025 (was 2024).
  - #155 The Drop-Off is now tagged World Container.
  - Nine singles marked "Unranked" now show their Road rank (On the Verge, 700 Ft. Ceiling, Something On, The Completists, It Can't Be Nashville Every Night, Family Band, Morning Moon, Speed River, What Blue).
- **Setlist corrections layer**: new `data/setlist-corrections.json` with `scripts/apply-setlist-corrections.js`. The script is safe to re-run; run it after any setlist.fm refresh. It:
  - removes 3 duplicate shows (Calgary 2013, Barrie 1989, and a "Jan 1, 2004" Sydney copy of Dec 4, 2004)
  - trims the 1991 Pinkpop set to the three songs on the recording (setlist.fm had added three 1995 songs)
  - flags 7 shows with guessed or impossible dates, which now show "Date unconfirmed" and are skipped by On This Day, Show of the Day, and the daily game
  - moves the Oct-Dec 1994 shows to the Day For Night tour (21 shows)
  - detaches 10 Hip Archive recordings that were matched to the wrong show on the same date
  - drops 46 blank or non-song entries (interviews, intros), including the blank one that made the final Kingston show read 31 songs
  - fixes 2 song-name typos
- Counts updated across pages and docs: 1,355 shows, 1,089 setlists, 614 playable recordings, 36 releases. Rebuilt the show index, canonical songs, song index and sitemap, show-video map, and game pool (967 puzzles, rebuilt before the October 30 launch).
- Cache bumped to `thc-v5.1.5`; footer label bumped to v5.1.5

---

## v5.1.4
**Grace, Too - Patch** - October 29, 2026
- **'Bring It All Back' score card.** After a game, players can make a share image in three sizes (Facebook 1200x630, Instagram post 1080x1350, Instagram story 1080x1920) with the puzzle number, score, one coloured tile per guess, streak, and win rate, then Share it (where the phone can share images) or Save it. A signed-in member's first name is used; guests get none. No spoilers: the card never shows the show, the date, or the years guessed.
- **Points.** Fewer guesses score higher: 100 for the first guess, then 80, 60, 40, 20; a miss is 0. Points replace the old "3/5" score (which read backwards: a 5-guess win showed as 5/5) on the result screen, the share text, and the card. Stats add a running points total, worked out from the guess distribution so earlier games count. The total also shows under the result ("Yer total: 120 points from 2 games") and on the card.
- **No more Earlier/Later clues.** Each guess now says only Right/Wrong year and Right/Wrong month; the country, tour, and city hints do the narrowing.
- Cache bumped to `thc-v5.1.4`; footer label bumped to v5.1.4

---

## v5.1.3
**Grace, Too - Patch** - October 29, 2026
- **'Bring It All Back' now needs the month and the year.** A guess is a month (dropdown) plus a year, and a game is only won when both match. Each guess says Earlier or Later for the year and for the month separately, so both can be worked out at once. Still five tries; hints unchanged (country, tour, city).
- New squares: 🟩 month and year, 🟨 right year but wrong month, 🟧 within 2 years, 🟥 farther. (The old "How it works" list showed a brown square for "within 5" while the game used orange; fixed with the new list.)
- Saved games moved to `tth_bia_v2` (a guess is now `{ y, m }`), so test stats from before launch reset.
- Home card, page header, and share descriptions now say "month and year".
- Cache bumped to `thc-v5.1.3`; footer label bumped to v5.1.3

---

## v5.1.2
**Grace, Too - Patch** - October 28, 2026
- **Fixed: 'Toronto #4' would not play in 10 recorded shows** (2000 tour: Montreal x2, Somerville, Tucson, Fort Collins, Portland, Brandon, Detroit, Buffalo, Toronto). The tour map player built audio URLs without encoding them, so the browser read `#4.mp3` as a page anchor and asked Backblaze for `.../09 Toronto ` (404). Each path part is now encoded.
- **Fixed: 'Bring It All Back' tour hint gave the answer away** in 75 of 971 puzzles, where the tour name ends in the year (Another Roadside Attraction 1993 / 1995 / 1997, Summer Tour 2011, Fully and Completely North American Tour 2015). The hint now drops a trailing year; the result screen still shows the full tour name.
- **Fixed: dead Spotify link for "That Night in Toronto".** Now points at "That Night In Toronto (Live)" (`2FI07Cg55A8xTuowS3uprb`, matched to the site's Apple Music ID through MusicBrainz).
- `scripts/check-spotify-urls.js` rewritten. The old version checked a v2-era placeholder list with no URLs in it (always "0 broken") and wrote its report into `data/`. It now finds every Spotify link in `js/`, the pages and `data/`, checks each through Spotify's oembed (a plain request returns 200 even for dead IDs), and only writes a file with `--json <path>`. `--titles` lists each label next to Spotify's title to catch wrong-release IDs. Note: the script is in `.gitignore`, so it is local only.
- Cache bumped to `thc-v5.1.2` (the game and discography scripts are cached cache-first); footer label bumped to v5.1.2

---

## v5.1.1
**Grace, Too - Patch** - October 28, 2026
- **Fixed: Passport share card preview was blocked on the live site.** The Content Security Policy did not allow `blob:` images, so the generated card never showed. `blob:` added to `img-src` in `_headers`. `audit-site.js` now fails if a script builds blob image URLs while the CSP blocks them (the local preview server ignores `_headers`, so this only ever showed live).
- **Fixed: home search results were cut off.** The header's `overflow: hidden` clipped the dropdown to its first line or two on a phone; it is now `overflow-x: clip`.
- **Home search songs open the song page**: a song result goes to `/song/<slug>` instead of the discography album view, and a song on several releases or versions shows once.
- **'Bring It All Back': removed the month hint.** Hints are now country, tour, then city and state (three hints; the 4th and 5th misses add none).
- Added `docs/The Hip Handbook - Overview.md`.
- Cache bumped to `thc-v5.1.1` (the CSS fix above shipped without a bump, so returning visitors could still hold the old `home.css`); footer label bumped to v5.1.1

---

## v5.1
**Grace, Too** - October 28, 2026
- **Song pages** (`/song/<slug>`, e.g. `/song/grace-too`): every song on the official list gets its own page, built from `data/song-index.json` so a phone never downloads the 2 MB setlist file.
  - Story strip: times played live, live debut and latest performance (each linking to the show on the tour map), and how many Hip Archive recordings include the song
  - Plays by year (tap a bar for a year), albums (first release, then "Also on" with the live albums, compilations, box sets and videos), fan ranking with its podcast episode link, and every recording with a Play link
  - All live performances grouped by year, each linking to the tour map
  - Copy-link button; page title, description and canonical address are set per song
  - Songs with no live plays on record say so rather than showing an empty page
  - `/song` with no slug (or an unknown one) lists all 191 songs with a filter box
  - Setlist numbers are setlist.fm's and can be incomplete; the page says so
- **Podcast links** come from the data already on the site: ranks 1-40 link their TTHTop40 Countdown episode, ranks 41-169 link their Road to the Top 40 episode. No other songs have an episode link yet - that needs a mapping from jD.
- **Links in**: Passport checklist songs link to their pages; old `discography.html#song=<title>` links forward to the song page; the discography song view gets a "Full song page" button
- **Fixed: 'Dare Devil (Reprise)' claimed every play of 'Daredevil'** in `build-canonical-songs.js` (it stripped the bracket, landing on 'Daredevil's setlist key). It now has no live plays, so the Passport checklist is 168 songs, not 169, and ticking a 'Daredevil' show no longer ticks both. `data/canonical-songs.json` patched to match.
- Routing: `/song` and `/song/*` rewrite to `song.html` in `_redirects` and `netlify.toml`. `audit-site.js` now understands `/*` rewrites. Locally (no rewrites) use `/song?s=<slug>`.
- `scripts/build-song-index.js` writes `data/song-index.json` and the song block in `sitemap.xml` (191 URLs, between `songs:start` and `songs:end` markers). It checks every song's play count against `canonical-songs.json`.
- Service worker cache bumped to `thc-v5.1`, precaches the song page and index, and serves `song.html` for an unvisited `/song/<slug>` when offline; footer version label bumped to v5.1

---

## v5.0
**Day for Night** - October 28, 2026 ('Bring It All Back' opens October 30)
- **Yer Hip Passport** (`/my-shows`, label "In View"): the old My Concert History is now its own page (`passport.html`). Totals, rarities (songs played live under 10 times), most-heard songs, a Leaflet map of venues, the show list with remove buttons, and a checklist against the official song list (191 songs, 168 played live per setlist.fm).
  - Old `#cat=myshows` links still forward to `/my-shows`
  - `getSession()` in `tth-member-gate.js` now returns a `guest` flag
- **Share card in three sizes**: Facebook 1200x630, Instagram post 1080x1350, Instagram story 1080x1920, with a size picker
- **Song checklist**: counts against jD's official song list. 'Apartment Song' added (`EXTRA_SONGS` in `scripts/build-canonical-songs.js`); versions fold into their parent song
- **Today band on home**: On This Day first after the header, then **Show of the Day** (one recorded show per day, the same for everyone; "Play this show" opens the archive player). New Play menu group. Hero photo cropped to a banner so On This Day starts on the first phone screen.
- **'Bring It All Back'** (`/bring-it-all-back`, the Daily Setlist Game): one real Hip setlist a day from a pool of 971 shows (1985-2016, 10+ songs). Guess the year in five tries.
  - Each miss says Earlier or Later and adds a coloured square (right year, within 2, within 5, farther)
  - Hints unlock one per miss: country, tour, then city and state
  - End screen reveals the show with "Play this show" (when recorded) and "View on map", plus played, win %, streak, best, guess distribution, and a countdown to the next puzzle
  - "Copy my score" (and Share where the phone supports it) with no spoilers
  - Saved on the device only (`tth_bia_v1`); anonymous Umami events `Game - Started`, `Game - Won`, `Game - Lost`, `Game - Shared`
  - Opens **October 30, 2026** (puzzle #1; `EPOCH` in `js/bring-it-all-back.js`). Until then the page says when it opens instead of showing a puzzle, and puzzle numbers count up from that day.
  - `?day=N` and `?reset=1` work on local addresses only
- **Data scripts**: `build-canonical-songs.js`, `build-show-index.js`, `build-game-pool.js`
- Service worker cache bumped to `thc-v5.0` and precaches the game; sitemap lists `/bring-it-all-back`; footer version label bumped to v5.0

---

## v4.8
**Fully Completely** - October 28, 2026
- **Friendlier member gate, ahead of the Oct 29 promo**: Umami showed 88% of visitors on home (where the gate sits) and a 58% bounce rate. The gate read like a paywall: "Members Only", a login form first, and Browse as Guest as a faint button below the fold on phones.
  - Now guest-first: "Free for every Hip fan" / Yer Handbook / "Every release, 1,358 live shows, lyrics, and rare recordings. No account needed." with a big **Start exploring** button at the top
  - membersHIP sign-in sits below as an option: first name and number side by side, an "Unlock yer shows" button, "No number yet? Get one free - takes 10 seconds.", and a one-line "Why grab one?"
  - "No email. No password. Nothing to buy." - all true: the claim form asks for name and favourite song only, and Umami is cookieless
  - Whole gate fits one phone screen (375x812); no more auto-focus popping the keyboard over the Start button (it still focuses the number field when arriving with a name pre-filled)
- **Claim page** (`forum-invite.html`):
  - Opens with "Hey, it's jD here." The "You've been invited" eyebrow and "early access" line are gone, since the promo is public.
  - Says plainly that the Handbook is free without a number
  - Last name is now "Last Name or Initial"
  - Button reads "Get my number"
  - New note on what's kept: "All I keep is yer name, yer favourite song if you share it, and yer number. No email, no password, no spam."
  - "Fully Completely" now in album quotes, not italics
- **Claiming a number signs you in**: the claim page writes the same session the gate does, so "Start exploring" opens the Handbook directly - no retyping the number. Shows collected while browsing as a guest carry over to the new number (saved via `update_attended_shows`).
- **Gate analytics** (anonymous Umami events, names only - never names or numbers): `Gate - Shown`, `Gate - Start exploring`, `Gate - Member unlock`, `Gate - Unlock failed`, `Gate - Claim click`, `Claim - Number claimed`. Redirect events wait up to 800ms for Umami so the reload never hangs.
- Service worker cache bumped to `thc-v4.8`; footer version label bumped to v4.8

---

## v4.7
**We'll Go, Too** - October 28, 2026
- **Four features get their own pages**: Lyrics Search, Setlist Explorer, the Fan-Ranked Top 40, and My Concert History each have a clean address and a standard page header, showing only that feature:

  | Address | Label | Title |
  |---|---|---|
  | `/lyrics` | Lyrics Search | Poets |
  | `/setlists` | Setlist Explorer | Family Band |
  | `/top-40` | Fan-Ranked Top 40 | TTHTop40 Countdown |
  | `/my-shows` | My Concert History | In View |

  - Built as Netlify 200 rewrites to `discography.html` (`_redirects` + `netlify.toml`). The script reads the path - or `?view=<key>` for local testing - and switches into that view: it swaps the header text, browser-tab title, and canonical URL, and hides the album chrome and repeated section titles (`body.view-mode`). This avoided splitting the 3,200-line discography script, whose features depend on shared modals, song views, and Random Hip Song.
  - Old links forward: `discography.html#cat=lyrics|setlists|top40|myshows` replaces itself with the new address, carrying a lyrics `q=` search along
  - My Concert History's "Setlist Explorer" button now links to `/setlists`
- **Discography is albums only**: Studio, EPs, Solo Projects, Live, Compilations, Box Sets, and Video. The Explore tabs are gone (home's menu covers them), and the description now covers the albums only.
- Home's Top 40, Setlist Explorer, My Concert History, and Lyrics Search cards, plus home-search lyrics results, point to the new addresses
- Sitemap lists the four new addresses; `audit-site.js` now reads 200 rewrites from `_redirects` and treats them as real pages when their destination exists
- Release names follow the "Fully Completely" track list in order. v4.6 shipped as "At the Hundredth Meridian" (track 3, out of sequence) and was renamed to the track after 'Lionized', 'Locked in the Trunk of a Car'; this release takes the next one, 'We'll Go, Too' (track 7). Footer label updated to match.
- Service worker cache bumped to `thc-v4.7`; footer version label bumped to v4.7

---

## v4.6
**Locked in the Trunk of a Car** - October 28, 2026
- **Home page rebuilt as the front door**: title, the Kingston 2016 photo, a short welcome note from jD, search, then the menu. The menu used to start two screens down on a phone; it now starts on the first.
  - New **Shuffle** row up top: Random Hip Song and Random Live Show side by side
  - Every menu card now reads: the Hip-song name as a small gold label, the plain name in bold, and one line on what's inside (all numbers pulled from the site's own data). One card per row on phones so the descriptions fit.
  - Stats row removed (two of its four "stats" were Kingston / Ontario and Canada's / Band)
  - On This Day stays on home, now below the menu
- **One page header for every subpage**: `.page-header` in `shared.css` - gold plain-name label, Hip-song title, one-line description, ← Home. Matches the header Unplucked Gems, Video For New Recruits, They Shot A Movie Once, and Live Show Stats already used.
- **Discography is its own page again**: header is now The Discography / Music @ Work. Removed the duplicate THE HIP HANDBOOK title, band photo, On This Day box, and the Tour Map / Fan Links buttons that made it look like a second home page. Album grid now starts about 1,000px from the top on a phone instead of about 2,500px.
  - Home's Lyrics Search, Setlist Explorer, Top 40, and My Concert History cards now land on that feature instead of the top of the page
  - **Fixed: My Concert History link from home opened Studio albums**: `myshows` was missing from `categoryData`, so `#cat=myshows` silently fell back to Studio
  - **Fixed: Random Hip Song threw a console error on every click**: it shares the `.category-btn` style, so the tab handler called `renderCategory(undefined)`. Tab handlers now bind to `.category-btn[data-category]` only.
  - Lyrics, Setlists, Top 40, and My Concert History stay as tabs here until they get their own pages
- **Fan Community Links**: standard header (Fan Community Links / Yer Hip Links) with a description; its copy of On This Day removed
- **Member gate explains why a membersHIP number beats Browse as Guest**: collect yer shows, saved to yer number across devices, versus guest shows that stay on one device and vanish if the browser is cleared. Heading kept in normal case so the membersHIP casing survives.
- Removed the now-unused header and On This Day styles from `discography.css` and `links.html`
- Service worker cache bumped to `thc-v4.6`; footer version label bumped to v4.6

---

## v4.5.2
**Lionized - Patch** - October 28, 2026
- **Tour map background restored**: CARTO began requiring an API key for its basemap tiles in September 2026, and without one every `dark_all` tile came back as a grey "API KEY REQUIRED" image - markers and clusters floated over an empty grid. Requested a free non-commercial CARTO Basemaps key (5M tiles/month, registered to jd@tthpods.com) and appended it to the tile URL as `?key=` in `tour-map.html`. Same Dark Matter style as before, no new dependencies, no CSP change.
  - The key is public by design (it rides on every tile request), like the Supabase anon key. It's unrestricted so localhost previews work; it can be locked to the production domain from dashboard.basemaps.carto.com.
  - Why CARTO over a keyless provider: OpenFreeMap's dark style is vector-only and would need MapLibre GL plus the maplibre-gl-leaflet bridge (about 1 MB more JS, worker CSP changes, slower interaction per the plugin's own docs) on a map carrying 1,358 markers.
- Service worker cache bumped to `thc-v4.5.2`; footer version label bumped to v4.5.2

---

## v4.5.1
**Lionized - Patch** - October 28, 2026
- **Tour map visible again on phones and short screens**: the page was locked to exactly one screen tall (`body { overflow: hidden; height: 100vh }`), so once the header, On This Day banner, filters, year slider, and footer took their space, `#map` got what was left - 0px on a 375x812 phone, 171px on a 1024x768 laptop. The page now scrolls, and the map holds at least 70% of the screen (60% on phones), with the footer below it.
- **YouTube thumbnails unblocked on the live site**: the CSP `img-src` in `_headers` never allowed `i.ytimg.com`, so every YouTube thumbnail (all 36 on They Shot A Movie Once, plus the concert video and show-video thumbnails) was blocked in production - 200+ console errors. Localhost ignores `_headers`, which is why it never showed up in testing. Added `https://i.ytimg.com` to `img-src`.
- **Audit catches CSP image gaps**: `scripts/audit-site.js` gains check 7 - every external image host found in pages, scripts, stylesheets, and data files must be allowed by `img-src` in `_headers`. Confirmed it fails against the v4.5 headers and passes now, so the weekly CI audit would have caught the thumbnail bug.
- **Internal files no longer public**: `/audits/*` and `/docs/*` (UI/UX audits, this changelog) now 404 on the live site, matching the existing `/scripts/*` rule in both `_redirects` and `netlify.toml`
- Service worker cache bumped to `thc-v4.5.1`; footer version label bumped to v4.5.1

---

## v4.5
**Lionized** - July 19, 2026
- **Lyrics crowdsourcing**: the Lyrics Search tab now has a "Help Complete the Archive" call-out. 21 songs from the deep catalogue (B-sides, Phantom Power box-set tracks, Yer Favourites bonus cuts, unreleased demos) have no lyrics on any lyrics site, so they can't be searched. The panel invites fans to submit them via an "Email jD the lyrics" button (`mailto:jd@tthpods.com`, subject "Lyrics for The Hip Handbook", with a fill-in body template). An expandable list shows every missing song, each linking to a submission email pre-filled with that song's title.
  - Individual song views (`#song=<title>`) also show an inline "know the words? email them" call-out when a crowdsourced song has no lyrics yet.
  - Driven by `data/missing-lyrics.json` - remove a song from that file once its lyrics land in `lyrics.json`; no code change needed.
- Context: audited the site's lyrics coverage against jD's 214-song canonical list. 169 already have lyrics, 21 are alternate versions/demos that reuse a covered song's words, and 24 are genuinely missing. Of those, 3 are demos of already-covered songs (reuse the parent's lyrics); the remaining 21 are the crowdsource targets. The lyrics.ovh API carries none of them (confirmed by test), which is why community submission is the path.
- Service worker cache bumped to `thc-v4.5`; footer version label bumped to v4.5

---

## v4.4
**Pigeon Camera** - July 19, 2026
- **YouTube archive rot-watch**: new `scripts/check-youtube-videos.js` verifies every YouTube video the site links to is still live - 440 unique targets across the fan concert archive (Video For New Recruits), tour-map show-video mappings, official music videos, and the 26 Road to the Top 40 episodes.
  - Keyless liveness via YouTube's oembed endpoint: a confirmed 404 (removed / channel deleted / copyright strike) fails the run; embedding-disabled (401) is treated as live because the site links out to youtube.com/watch and never embeds inline.
  - Chose oembed-only over scraping the watch page for `playabilityStatus`: YouTube serves consent-wall/degraded pages to concurrent CI requests, which produced bogus "unplayable" results that would flap the weekly job red. oembed is not bot-walled and gave identical results across repeated runs. Trade-off documented in the script: a video set to *private* (rare vs. outright removed) reads as live.
  - Runs as a second job in the weekly Monday audit workflow (`.github/workflows/site-audit.yml`); dead videos fail the run (→ email) and a `youtube-report.json` artifact lists them. Current state: all 440 live.
- Service worker cache bumped to `thc-v4.4`; footer version label bumped to v4.4

---

## v4.3.6
**Looking For A Place To Happen - Patch** - July 19, 2026
- **Road to the Top 40 episode links**: every song ranked #41-#169 now links to the YouTube episode where it was counted down (26 episodes, playlist `PLn39xJKACVcuypC-EBgd5H7OZXBxHeJNZ`)
  - Beyond-Top-40 list: each song's expandable panel leads with a gold "🎙 Road to the Top 40 - Episode N" link
  - Song permalink view: the Fan Rankings item adds a "Hear it on Road to the Top 40 - Ep N" link for ranks 41-169
  - Rank→episode mapping derived from the TTH Top 40.numbers episode markers (5 ranks per episode from #169; episode 26 covers #44-#41); boundaries verified in-browser
- Fixed "(undefined)" year showing in the song permalink Fan Rankings line for ranks 41-169 (no year field on beyond-40 entries)
- Service worker cache bumped to `thc-v4.3.6`; footer version label bumped to v4.3.6

---

## v4.3.5
**Looking For A Place To Happen - Patch** - July 19, 2026
- **Analytics migrated: Plausible → Umami Cloud** (free tier). Plausible's trial expired ~mid-June and events had been going nowhere since.
  - All 10 pages now load the Umami script (website ID `5a328248-...`, `data-domains` limited to the two production hostnames so localhost/preview traffic is ignored)
  - forum-invite.html's hostname-dynamic Plausible injector replaced with the same static tag - Umami records hostname per event, so forum-portal.tthpods.com traffic is filterable in the one dashboard (Umami free tier allows a single website)
  - JS error reporting rewired to `umami.track('JS Error', ...)` in shared-footer.js
  - New "Outbound Link" event tracking in shared-footer.js (Plausible's script did this automatically; Umami's doesn't)
  - CSP updated in `_headers`: plausible.io removed; `cloud.umami.is` (script-src) and `gateway.umami.is` (connect-src) allowed
- Service worker cache bumped to `thc-v4.3.5`; footer version label bumped to v4.3.5

---

## v4.3.4
**Looking For A Place To Happen - Patch** - July 18, 2026
- **Repo audit tooling**: new `scripts/audit-site.js` (no dependencies) checks internal links/assets on every page, service worker precache, manifest icons, sitemap, data cross-references (junk tracks, orphaned video mappings, empty lyrics, gem images), and all external links in page chrome. Run manually with `node scripts/audit-site.js` (`--no-network` to skip external checks).
- **Weekly CI audit**: GitHub Action (`.github/workflows/site-audit.yml`) runs the audit every Monday 9am Toronto and on demand; GitHub emails on failure, so dead links get caught within a week instead of whenever someone notices
- **B2 uploader hardened**: `upload-audio-to-b2.py` now skips macOS AppleDouble files (`._*`, `__MACOSX/`) inside zips - the source of the 740 phantom tracks removed in v4.3.3
- **JS error tracking**: `shared-footer.js` reports uncaught errors and unhandled promise rejections to Plausible as "JS Error" events (message, source, page; capped at 3 per page view) - real-visitor errors are now visible in the dashboard
- Deploys are now GitHub-linked (auto-publish from `main`); manual CLI deploys retired
- Service worker cache bumped to `thc-v4.3.4`; footer version label bumped to v4.3.4

---

## v4.3.3
**Looking For A Place To Happen - Patch** - July 18, 2026
- Full-site audit (all pages, internal links, assets, service worker precache, manifest, sitemap, redirects, external links, data cross-references):
- **Official site link fixed**: links.html pointed at `tragicallyhip.com`, whose DNS no longer resolves - now points to `thehip.com` (the band's live official site)
- **740 macOS junk audio tracks removed** from `tth-tour-data.json`: AppleDouble `._*` metadata files had been uploaded to Backblaze alongside the real recordings and indexed as playable tracks across 92 shows - they appeared as duplicate tracks that played nothing. Every removed entry had its real counterpart present; all 625 playable shows remain playable. File shrank 138 KB.
- Verified clean: internal links/assets on all 10 pages, SW precache list, manifest icons, sitemap, pretty-URL redirects, setlist.fm/Spotify/kite.link/YouTube link samples, show-video mappings (195, no orphans), lyrics (169/169 non-empty)
- Service worker cache bumped to `thc-v4.3.3`; footer version label bumped to v4.3.3

---

## v4.3.2
**Looking For A Place To Happen - Patch** - July 18, 2026
- **Unplucked Gems broken images fixed**: all 15 era cards showed broken album covers - `data/unplucked-gems.json` carried pre-v3.3 space-based filenames (`Up to Here.jpg`) from the TrackerHub import, while the actual files use hyphens (`Up-to-Here.jpg`). All 15 `imagePath` values corrected and verified against the files on disk.
- `unplucked-gems.html` now prefers its local `imageMap` over imported `imagePath` values, so future tracker reimports can't reintroduce stale filenames
- Service worker cache bumped to `thc-v4.3.2`; footer version label bumped to v4.3.2

---

## v4.3.1
**Looking For A Place To Happen** - July 16, 2026
- **Top 169 data repair**: corrected the `beyondTop40` list in `js/discography-app.js` against the TTHTop40 master tally (source: `TTH Top 40.numbers` in the podcast Documents folder)
  - 11 wrong songs fixed, including Everytime You Go (was #59, correctly #94) and Get Back Again restored at #59
  - Removed 5 songs that never received votes: Take Forever, Coconut Cream, Streets Ahead, Release, Wild Mountain Honey
  - Restored 6 missing voted songs: Are We Family (#50), Sherpa (#84), Goodnight Josephine (#110), Luv (sic) (#134), Train Overnight (#164), Poets (Super Farmer Nano Baby Version) (#169)
  - Fixed 7 point values (#44, #47, #48, #64, #76, #151, #162); removed duplicate entries for Vapour Trails and You're Everywhere
- **Universal search fix**: `data/discography.json` now includes full track lists for all 31 audio releases - the Songs category of home-page search returned nothing before because the data had no tracks
- **Lyrics deep link fix**: search results linking to `discography.html#cat=lyrics&q=...` now auto-run the query once the lyrics index is ready (previously the query was dropped)
- **Tour Map performance**: dragging the year slider was rebuilding all 1,358 markers (plus their popup HTML) on every tick and re-zooming the map each time (~3.4s of jank per drag, measured). Markers are now created once and reused, popups build lazily on first open, marker adds use chunked bulk loading, and slider re-renders are debounced (track/label still update instantly). Measured drag cost after: ~1ms
- Release note: this was briefly deployed as "v4.2.1" from a stale local checkout that predated the v4.x line; renumbered to v4.3.1 and rebuilt on top of v4.3
- Service worker cache bumped to `thc-v4.3.1`; footer version label bumped to v4.3.1

---

## v4.3
**Fully Completely — Update 3** - June 11, 2026
- **New page: Live Show Stats** (`live-stats.html`, H1 "38 Years Old") - trivia computed client-side from the 1,091 shows with setlists: Most Played Live (top 20 with bars - New Orleans Is Sinking leads at 831), most common openers and closers (Grace, Too opened 192 shows), 26 one-timers each linking to their show on the tour map, longest shelvings (top gap 16.9 years), top covers, and the catalogue songs never played live (per setlist.fm data), each linking to its song permalink
- Home page: "Live Show Stats" card added to the Live Shows group
- Sitemap updated: live-stats, video-for-new-recruits, and music-videos pages were missing
- Service worker precaches the new page, stylesheet, and script; cache bumped to `thc-v4.3`; footer version label bumped to v4.3

---

## v4.2
**Fully Completely — Update 2** - June 11, 2026
- **Code extraction for cacheability** (audit P2): inline `<style>` blocks moved to per-page stylesheets - `css/discography.css`, `css/home.css`, `css/tour-map.css`, `css/unplucked-gems.css`, `css/video-for-new-recruits.css`. Discography's 3,091-line application script moved to `js/discography-app.js`. discography.html shrank from 4,400+ lines to 320; repeat visitors now cache CSS/JS instead of re-downloading them inside every HTML page.
- **Brand hex codes tokenized** in the extracted stylesheets: `#C8102E` → `var(--red)`, `#CCA23C` → `var(--gold)`, `#0e0b16` → `var(--bg)` (153 replacements)
- **Service worker install fixed**: `CORE_ASSETS` still listed `/js/tth-launch-gate.js`, deleted in v3.7.5 - the resulting 404 made `cache.addAll` reject, so SW installs had been silently failing since May 21. Removed the dead entry; added the new CSS/JS files, the two missing pages (music-videos, video-for-new-recruits), and `show-videos.json` to the precache list.
- Inline `onclick=` attributes removed from discography markup (Switch member, Setlist Explorer empty-state link) - bound as listeners in `discography-app.js`
- Tour map em dashes replaced with single dashes per brand rule: stats pill, year display/range, popup city line, playback labels (audit P1)
- Service worker cache bumped to `thc-v4.2`; footer version label bumped to v4.2

---

## v4.1
**Fully Completely — Update 1** - June 11, 2026
- **Song permalinks**: every song now has a shareable URL - `discography.html#song=<title>`. Loading one opens the aggregated song view (album appearances, TTHTop40 rank, setlist history, lyrics) directly. Selecting a song from search updates the URL; a "🔗 Copy link" button sits next to Clear search; titles resolve case-insensitively to the canonical song name. Back/forward now work across song views and category tabs (hashchange listener - first slice of the audit's popstate finding).
- **Random Live Show**: new home page card (Listen group) linking to `tour-map.html#play=random`, which picks a random show from the 625 playable Hip Archive recordings and starts the in-app audio player.
- **Fixed broken deep link**: tour-map.html had no `#play=<id>` handler, so the "🎧 Play this show" buttons on index.html's show/setlist cards opened the map but never started playback. The new handler fixes those links too.
- Service worker cache bumped to `thc-v4.1`; footer version label bumped to v4.1

---

## v4.0.2
**Fully Completely — Patch** - June 11, 2026
- **On This Day shows are now clickable** (index, discography, links): show events link to `tour-map.html#show=<id>`, which opens that show's panel on the Interactive Tour Map (setlist, matched videos, audio playback where available). A gold "View show →" affordance appears on linkable rows, with a 🎬 marker when the show has matched YouTube video.
- Rows only become links when there is actually something to open: show id present, year within the tour data range (1985-2016), and a setlist or matched video on file. Releases and milestones stay non-clickable.
- `show-videos.json` is fetched lazily, and only on days that actually have show matches
- `.otd-event:first-of-type` corrected to `:first-child` so mixed link/non-link rows keep correct borders
- Service worker cache bumped to `thc-v4.0.2`; footer version label bumped to v4.0.2

---

## v4.0.1
**Fully Completely — Patch** - June 11, 2026
- **Cross-page UI consistency pass** (follow-up to the v4.0 overhaul):
  - Discography nav now grouped with gold uppercase headings ("Albums & Releases", "Explore") matching the home page pattern; Fan-Ranked Top 40 and My Concert History paired into one row instead of two mismatched full-width pills
  - `.back-link` in shared.css restyled to the gold page-link pill - one cross-page link style everywhere; tour-map's plain-text override removed
  - Back-link label standardized to "← Home" on all pages
  - Destination pages now confirm where you landed: subtitles show the descriptive nav name above the Hip-song H1 (Unplucked Gems → "Unreleased Recordings", Video For New Recruits → "Live Concert Videos", They Shot A Movie Once → "Official Music Videos", Yer Hip Links → "Fan Community Links - Yer Hip Links")
  - `.nav-group-title` promoted to shared.css (deduped from index.html)
- Service worker cache bumped to `thc-v4.0.1`; footer version label bumped to v4.0.1

---

## v4.0
**Fully Completely** - June 11, 2026
- **Home page overhaul**: the horizontal scrolling timeline is gone (markup, CSS, and ~140 lines of JS). The 11 identical stacked nav pills are replaced by grouped navigation cards under four headings - Listen, Live Shows, Watch, Dig Deeper - each card carrying a descriptive name with the Hip-song flavor name as a sub-label.
- **Descriptive navigation names site-wide**: Music @ Work → "Browse the Discography", Poets → "Lyrics Search", Family Band → "Setlist Explorer", In View → "My Concert History", About This Map → "Interactive Tour Map", Top Forty Countdown → "Fan-Ranked Top 40", Unplucked Gems → "Unreleased Recordings", Video For New Recruits → "Live Concert Videos", They Shot A Movie Once → "Official Music Videos", Yer Hip Links → "Fan Community Links". Page H1s keep their Hip-song titles; only navigation chrome is renamed. 404 quick links updated to match.
- **Search results fixed**: on discography.html, selecting a song now collapses the band photo, stats row, nav, and On This Day widget so results render directly beneath the search input instead of 2+ screens down. New "✕ Clear search" button restores the page. Hash deep links (`#cat=`) unchanged.
- **Discography nav restructured**: in-page category tabs and cross-page links are now visually distinct - cross-page links (Home, Interactive Tour Map, Fan Community Links) use a gold-bordered `page-link` style with arrow affordances.
- Tour map H1 em dash replaced with a single dash per brand rule
- Home page meta/og descriptions updated (no longer reference the timeline)
- Service worker cache bumped to `thc-v4.0`; footer version label bumped to v4.0

---

## v3.7.5
**Courage — Patch** - May 21, 2026
- **Singles data correction**: cross-checked every studio album's singles list against its Wikipedia album-page infobox and corrected 12 of 13 albums in `discography.html` (`studioAlbums`). We Are the Same fixed (Coffee Girl/Frozen in My Tracks → Morning Moon, Speed River); also Road Apples, Fully Completely, Day for Night, Trouble at the Henhouse, Phantom Power, Music @ Work, In Violet Light, In Between Evolution, World Container, Now for Plan A, Man Machine Poem. Up to Here was already correct. New non-TTHTop40 singles marked rank "Unranked".
- Removed stale/incorrect "Tiger the Lion is also a Phantom Power single" code comment
- **P0 accessibility pass**:
  - Flip-card grids on Unplucked Gems + Video For New Recruits converted from `<div>` to `<button>` (keyboard-operable, `aria-label`, focus-visible ring, iOS appearance reset)
  - Modal overlays (`show-detail`, `setlist`, era `expanded-panel`) now use `role="dialog"` + `aria-modal`, with Escape-to-close, Tab focus-trap, and focus return to the triggering element
  - Touch targets raised to ≥44px: "I Was There" attendance toggle, streaming-service links, "Switch member" button (removed inline overrides shrinking streaming links to 0.65rem)
- **Removed the pre-launch password gate** (`js/tth-launch-gate.js`) and its `<script>` tags from all 7 pages — launch date (May 11) has passed; the gate was already self-bypassing
- Service worker cache bumped to `thc-v3.7.5`; footer version label bumped to v3.7.5
- Added internal UI/UX audit report under `audits/`

---

## v3.7.4
**Courage — Patch** - May 12, 2026
- Restored forum-portal root rewrite: added a host-prefixed rule to `_redirects` so `/` on `forum-portal.tthpods.com` serves `forum-invite.html` (the membersHIP claim flow). The v3.7.3 forum-portal CLI deploy had clobbered a Netlify dashboard redirect; this puts the rule in the repo so it survives future deploys.
- Footer version label bumped to v3.7.4

---

## v3.7.3
**Courage — Patch** - May 12, 2026
- `forum-invite.html` now injects the Plausible script with a hostname-dynamic `data-domain` (`location.hostname`), so the same file attributes pageviews to the matching Plausible site whether served from `thehiphandbook.tthpods.com` or `forum-portal.tthpods.com`
- Footer version label bumped to v3.7.3

---

## v3.7.2
**Courage — Patch** - May 12, 2026
- **Plausible analytics integration**: added the Plausible script (outbound-links + tagged-events variant) to all 9 HTML pages with `data-domain=thehiphandbook.tthpods.com`
- Updated CSP in `_headers` to allow `https://plausible.io` in `script-src` and `connect-src`
- Footer version label bumped to v3.7.2

---

## v3.7.1
**Courage — Patch** - May 8, 2026
- **Domain migration follow-up**: replaced all hardcoded `compendium.tthpods.com` URLs with `thehiphandbook.tthpods.com` across canonical URLs, og:url, og:image, sitemap.xml, and robots.txt
- Updated `discography.html` Spotify OAuth redirect URI (requires matching update in the Spotify Developer dashboard)
- Footer version label bumped to v3.7.1
- 11 files touched: `404.html`, `discography.html`, `forum-invite.html`, `index.html`, `links.html`, `music-videos.html`, `robots.txt`, `sitemap.xml`, `tour-map.html`, `unplucked-gems.html`, `video-for-new-recruits.html`

---

## v3.7
**Courage** - May 8, 2026
- **Brand rename**: "The Hip Compendium" → **"The Hip Handbook"** site-wide
- Updated all page titles, og:title, og:site_name, apple-mobile-web-app-title meta tags across 9 HTML files
- Updated visible header wordmarks on index, discography, links, music-videos, video-for-new-recruits, unplucked-gems
- Updated launch-gate H1 ("THE HIP HANDBOOK") and member-gate footer label
- Updated forum-invite copy: "Hip Handbook" body text, "Unlock the Handbook" CTA
- Updated `manifest.json` PWA `name` and `short_name`
- Code comments and CSS header updated for consistency
- Footer version label bumped to v3.7 (Courage)
- Untouched: `package-lock.json` (internal Netlify Functions package id), the `compendium.tthpods.com` domain (DNS/canonical URL stays put — domain migration is a separate decision)

---

## v3.6.1
**Long Time Running — Patch** - April 28, 2026
- Removed "Leave A Tip" footer button site-wide (was linking to tthpods.kit.com/products/tipsforjd)
- "Connect with jD" footer button retained

---

## v3.6
**Long Time Running** - April 28, 2026
- **Cross-archive show ↔ video mapping**: built ISO-date join between Video For New Recruits' 380-video YouTube archive and About This Map's 1,358 shows
- New build script `scripts/build-show-video-map.js` produces `data/show-videos.json` (bidirectional `byShow` / `byVideo` lookups, deterministic, re-runnable)
- **226 of 232 ISO-dated videos matched** to **195 unique shows**; 30 of those shows have multiple recordings (SBD + FM simulcast + pro-shot, etc.)
- 5 ambiguous date matches (multi-show days) auto-resolved by city tiebreaker
- 148 videos skipped intentionally (101 undated rarities/compilations + 47 year-only) — Tier B fuzzy match deferred
- **About This Map**: show detail panel now displays a "N YouTube recordings" thumbnail strip when a show has matched video, with primary tag (SBD/FM Simulcast/Pro-Shot/etc.), track count, and partial-tracklist flag
- **Family Band setlist cards**: same thumbnail strip embedded inline, hidden silently for shows with no match
- **Video For New Recruits**: each video card now shows a "View on Map →" back-link to the matched show, with venue + city in the aria-label
- **Hash deep-link**: `tour-map.html#show=<id>` auto-opens that show's detail card and pans the map to its location

---

## v3.5.3
**Born in the Water — Patch** - April 28, 2026
- Pre-launch password gate countdown bumped from May 1 to **Monday May 11, 2026 at 8 PM ET** (matches new launch date)
- Password unchanged: `roadapples`

---

## v3.5.2
**Born in the Water** - April 16, 2026
- Random membersHIP number generator (server-side, Supabase): replaces sequential numbering with a uniformly random integer across 3 to 7 digits, equal odds per digit count, with collision retry
- Added "Unlock the Compendium →" CTA on the forum-invite reveal screen — fixes dead end where new members had no path back to the gate after claiming their number
- Member gate pre-fills first name from `?first=` query param (set by the unlock button) and jumps focus straight to the number field; param is stripped from the URL after read
- Bumped service worker cache to `thc-v3.5.2`

---

## v3.4
**The Luxury** - April 15, 2026
- Added new **Video For New Recruits** page: a curated YouTube archive of 380 Tragically Hip concerts, soundboards, radio simulcasts, rarities and compilations
- 7 flip-card era buckets: 1984–1988 (8), 1989–1994 (33), 1995–1999 (72), 2000–2006 (97), 2007–2010 (57), 2011–2016 (12), Rarities & Compilations (101)
- The Filters (pre-Hip, 1983) included in the Early Years bucket
- 96 soundboard recordings tagged and filterable; 99 entries flagged for tracklist recovery
- Per-era panel with search (title, location, track name) and filter pills: All / Soundboard / FM Simulcast / Pro-Shot / Compilations
- Video cards show YouTube thumbnail, date, location, source tags, tracklist, and a Watch on YouTube button
- Re-runnable CSV → JSON build script at `scripts/build-youtube-videos.js` (dedupes by URL, drops Gord solo / Sadies / Buck 65 / Country of Miracles content — Hip-only archive)
- Footer masthead now credits **Alonx** for Unplucked Gems (previously Darius, per his request)
- Updated `data/unplucked-gems.json` credit line from "Darius" to "Alonx"
- Nav: new "Video For New Recruits" button on index under Unplucked Gems
- Added new **They Shot A Movie Once** page (Blow At High Dough lyric): standalone archive of 35 official Tragically Hip music videos, chronological grid with decade filter pills, search, and YouTube thumbnails sourced from the band's official YouTube channel
- **Hip-lyric section rebrand**: Discography → **Music @ Work**, Lyrics Search → **Poets**, Setlists → **Family Band**, My Shows → **In View**, Tour Map → **About This Map**
- Promoted Poets, Family Band, and In View to top-level home-page nav (previously only reachable from inside Music @ Work)

---

## v2.9.9.6
**Countdown Update** - March 27, 2026
- Changed password gate countdown target from April 7 at 8 AM to May 1 at 8 PM ET across all 5 pages

---

## v2.9.9.5
**Song Search** - March 25, 2026
- Added Search feature to discography page - type any Hip song and see every place it appears
- Searches across all album tracklists (studio, live, compilations, box sets, EPs), alternate versions (Live/Demo/Alternate), TTHTop40 fan rankings (all 169 voted songs), 1,358 live setlists from setlist.fm, and cached lyrics
- Type-ahead autocomplete dropdown with keyboard navigation (arrow keys + Enter)
- Results grouped into Albums, Alternate Versions, Fan Rankings, Live Performances, and Lyrics sections
- Live performances sorted newest-first with paginated "Show all" button
- Search input embedded in header below title, replacing tagline - always visible, no button needed
- Selecting a song hides current category and shows results in main content area
- Autocomplete dropdown overlays from header for immediate access
- Deep-linkable via #cat=songsearch
- Stats row: 169 Songs, 26 Releases, 1,358 Live Shows, 1984-2016

---

## v2.9.9
**An Inch An Hour - Release Candidate** - March 21, 2026
- Added Stephen Dame credit for The Hip Museum on Yer Hip Links page
- Fixed password gate duplicate CSS display property across all 5 pages
- Standardized password gate background to #000000 (was inconsistent #0e0b16)
- Added aria-label to password gate input on all pages for screen reader accessibility
- Added aria-hidden="true" to decorative SVG icons on Yer Hip Links page
- Fixed double decodeURIComponent on album deep link in discography (URLSearchParams.get() already decodes)

---

## v2.9.8.4
**The Hip Compendium + Yer Hip Links** - March 21, 2026
- Renamed app from "The Hip Experience" to "The Hip Compendium" across all pages (titles, meta tags, headers, password gates)
- Added new Yer Hip Links page with curated community resources in 4 categories: Community & Fan Sites, Official, Podcasts & Media, Articles & Guides
- Links include TTH Community, r/TragicallyHip, Hipbase, The Hip Archive, The Hip Museum, tragicallyhip.com, setlist.fm, TTH Podcast Series, Yer Letter, Hip Quiz, and Shaun Robertson's Ultimate TTH Bucket List
- Added Yer Hip Links nav button on index page and 404 page

---

## v2.9.8.3
**Pre-Launch Password Gate** - March 21, 2026
- Added password gate to all pages (index, discography, tour-map, 404) for pre-launch access control
- Gate uses session storage so password persists across page navigation within a session

---

## v2.9.8.2
**Security Hardening** - March 19, 2026
- Escaped user input in lyrics search empty state to prevent self-XSS via `innerHTML`
- Added `state` parameter to Spotify OAuth flow for CSRF protection (validates on callback, rejects mismatches)
- Added SRI integrity hash to dynamically loaded Spotify Web Playback SDK with `onerror` fallback

---

## v2.9.8.1
**Yer Letter Link Update** - March 19, 2026
- Updated Yer Letter newsletter signup links on both index and discography pages to `subscribe.tthpods.com`
- Replaced old Mailchimp (index) and Cyberimpact (discography) URLs

---

## v2.9.8
**Yawning Or Snarling - Pre-Deployment Audit Fixes** - March 19, 2026

### Security
- Removed hardcoded setlist.fm API key from `fetch-setlist-data.js`, moved to env var pattern
- Added `node_modules/` and `.env*` to `.gitignore`
- Created Netlify `_headers` file with Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy
- Added SRI (Subresource Integrity) hashes to all CDN-loaded resources on tour-map (Leaflet JS/CSS, MarkerCluster JS/CSS)

### SEO
- Created `robots.txt` with sitemap reference
- Created `sitemap.xml` covering all three pages
- Fixed `og:image` to use absolute URLs on index and discography pages
- Added `og:image` and upgraded `twitter:card` to `summary_large_image` on tour-map
- Fixed canonical URL on index to use `/` instead of `/index.html`

### Accessibility
- Added `aria-label` attributes to 9 unlabeled form inputs (5 on discography, 4 on tour-map)
- Added skip-to-content links on index and tour-map pages
- Wrapped navigation sections in `<nav>` landmark elements on all three pages
- Associated `<label>` elements with `for` attributes on tour-map filter dropdowns

### UI
- Fixed tour map year slider range from 1985-2022 to 1985-2016 (actual last show year)
- Created branded 404 page with navigation links

---

## v2.9.2.2
**Emergency - Patch 2 (Spotify/Security + Performance Cleanup)** — March 22, 2026

### Spotify & Security
- Update Spotify redirect URI to thehipexperience.tthpods.com
- Switch Spotify token storage from localStorage to sessionStorage (XSS mitigation)
- Remove console.log from tour map production code

### Performance & Cleanup
- Defer Spotify SDK load - now injected dynamically only when user clicks Connect
- Add preconnect hints to tour-map.html (fonts.googleapis.com, fonts.gstatic.com, unpkg.com)
- Add touch event handlers for timeline drag-to-scroll on mobile
- Update .gitignore to exclude unused dev data files (setlists.json, hip-archive-index.json, tth-tour-stats.json)

---

## v2.9.2.1
**Emergency - Patch 1 (Accessibility + Visual Consistency)** — March 22, 2026

### Accessibility
- Fix Random Song button and Hip Quiz link roles inside tablist (role="none")
- Add Escape key handler + focus management + inert background to Random Song overlay
- Add focus-visible styles to 8 missing interactive elements
- Fix tour map: remove outline:none, add proper focus-visible indicators
- Fix all rel="noopener" to include noreferrer (index.html setlist links, tour-map.html popup/attribution links)
- Bump --muted2 color from #aaa to #b0b0b0 for better small-text contrast

### Visual Consistency
- Unify color palette across both pages: --red: #C8102E, --gold: #CCA23C, --text: #ffffff
- Document purple hover colors as CSS variables (--accent: #2a1065, --accent-scroll: #3a1080)
- Remove !important from .yer-letter-btn color rules

---

## v2.9.2
**Emergency (QA Audit: SEO/Meta + Error Handling)** — March 22, 2026

### SEO & Meta
- Add Open Graph tags (og:title, og:description, og:image, og:type) to both pages
- Add Twitter Card meta tag to both pages
- Add SVG maple leaf favicon to both pages
- Remove version number from page title ("Complete Discography" instead of "Discography v2.8.5")
- Add meta description to tour-map.html
- Add JSON-LD MusicGroup structured data to index.html

### Error Handling
- Tour map: wrap data fetch in try/catch with user-facing error message on failure
- Setlist fetch: add resp.ok check before parsing JSON
- Lyrics fetch: add 10-second AbortController timeout
- Fix XSS risk in lyrics search results with escapeHtml helper
- Fix On This Day date parsing to handle incomplete dates (e.g. "December 1987")
- Wrap initial renderCategory call in error boundary

---

## v2.9.1.3
**Fire In The Hole - Patch 3 (QA Audit: Data Integrity + Image Optimization)** — March 21, 2026

### Data Integrity
- Fix "As I Wind Down the Pines" (#50) album attribution from In Between Evolution to Music @ Work
- Fix duplicate Spotify URL: That Night in Toronto was sharing Live Between Us URL
- Fix timeline stat: "26 Official Releases" corrected to "35"
- Flag missing rank #151 in beyondTop40 array with TODO comment
- Add Tiger the Lion cross-album attribution note (Phantom Power single, M@W track)

### Image Optimization
- Create assets-optimized/ folder with all 56 images resized to 600px max dimension
- Convert 7 PNG album covers to JPG format
- Total image payload reduced from 30MB to 5MB (83% reduction)
- Update all image paths in index.html to reference optimized versions
- Add loading="lazy" to band photos and all dynamically created album art images

---

## v2.9.1.2
**Fire In The Hole - Patch 2 (Universal Black Backgrounds)** — March 22, 2026

---

## v2.9.1.1
**Fire In The Hole - Patch 1 (Attribution: Lance Robinson, Darrin Cappe)** — March 22, 2026

---

## v2.9.1
**Fire In The Hole (Hip Archive Integration - 625 live recordings linked)** — March 21, 2026

---

## v2.9
**Daredevil (Interactive Tour Map - 1,358 gigs, Leaflet.js, On This Day, Animated Playback)** — March 21, 2026

---

## v2.8.6
**Thugs - Patch 5 (On This Day Align + Footer Button)** — March 18, 2026

---

## v2.8.5.4
**Thugs - Patch 4 (Footer Credit Update)** — March 20, 2026

---

## v2.8.5.3
**Thugs - Patch 3 (On This Day + Footer Buttons)** — March 20, 2026

---

## v2.8.5.2
**Thugs - Patch 2 (Art Overflow + Footer)** — March 19, 2026

---

## v2.8.5.1
**Thugs - Patch 1 (Album Art Border Fix)** — March 19, 2026

---

## v2.8.5
**Thugs (Band Photo + On This Day + Nav)** — March 19, 2026

---

## v2.8.4
**Setlist Explorer**

### Setlist Explorer
- New "Setlists" tab - browse 1,358 live shows from 1985 to 2016
- Data sourced from setlist.fm API (static JSON, fetched via Node script)
- Filter by year, tour name, or city using dropdown selectors
- Free-text search across venue names, cities, and songs played
- Summary stats update live: show count, unique songs, total songs played
- "Most Played Songs" pills show the top 15 songs for any filtered view - click to search
- Each setlist card shows date, venue, city, tour badge, full song list with encore labels
- "View on setlist.fm" links on every card
- Paginated results with "Load More" button (20 per page)
- 1,091 shows with full setlist data, 299 unique songs, 20,312 total performances

---

## v2.8.3
**Lyrics Search**

### Lyrics Search
- New "Lyrics Search" tab - search across every Hip song by keyword or phrase
- Powered by lyrics.ovh API with full localStorage caching - fetch once, search forever
- One-click "Build Lyrics Index" fetches lyrics for all 169 songs (13 studio albums + 2 EPs)
- Search results show matching lines with context, keywords highlighted in gold
- Album breakdown pills show which albums contain the most matches, sorted by frequency
- Click any album pill to filter results to just that album
- Rebuild Index and Clear Cache controls for managing the local lyrics database
- Progress bar with real-time status during index building

---

## v2.8.2
**Album Timeline View**

### Timeline
- New horizontal scrolling timeline as the default home screen
- All 35 official releases plotted chronologically from 1984 to 2024
- Colour-coded by release type: Studio (red), Live (green), Compilation (purple), Box Set (gold), EP (orange), Video (blue)
- Album art thumbnails with connector lines to a year axis
- Click any album to open its full detail modal
- Three milestones marked on the axis: Band Formed (1984), The Final Show (Aug 20, 2016), Gord's Passing (Oct 17, 2017)
- Drag-to-scroll on desktop, swipe on mobile
- Legend and scroll hint below the timeline
- Timeline tab is now the first and default tab on load

---

## v2.8.1
**TTHTop40 Podcast Links, Streaming Panels & Buy Links**

### TTHTop40 Countdown
- Replaced Spotify links on all Top 40 songs (#1-40) with TTHTop40 Countdown podcast episode links via kitelink
- Red headphone icon replaces the Spotify icon on each song row
- Hover colour changed from Spotify green to TTH red
- Songs #41-169 now expand on click to reveal a streaming service panel (Apple Music, Spotify, Tidal, YouTube Music, Amazon Music)
- Removed point totals from #41-169 song entries (just album name now)
- Moved Album Vote Breakdown section below the #41-169 list

### Solo Project Buy Links
- Gord Downie solo modals now include a "Buy at Gordieland.com" gold pill button
- All other solo/side project modals include a "Buy at TheHip.com" gold pill button

### Footer
- Updated credit line: "Designed by The Tragically Hip Podcast Series - Coded with Claude"

---

## v2.8.0
**Solo Modals, Tracklists & Streaming Links**

### Solo & Side Projects
- Added complete tracklists for all 19 solo and side project albums (213 total tracks)
- Solo album cards now open a full detail modal (matching the main album modal style)
- Each solo modal includes description, tracklist, and streaming links
- Posthumous releases display a gold "Posthumous" tag in the modal
- Removed inline notes from solo cards in favour of the cleaner "Details" hover hint

### Streaming Links
- Added brand-coloured pill buttons for all streaming services across the app:
  - Tidal (cyan), YouTube Music (red), Amazon Music (teal), Buy at TheHip.com (gold)
  - Previously only Apple Music and Spotify had colour; the rest were grey
- Solo project modals include Apple Music, Spotify, Tidal, YouTube Music, and Amazon Music search links using the artist name

### Data Fixes
- Fixed TTHTop40 rank #115: corrected "Shy" to "Fly" (World Container)

---

## v2.7.0
**Solo Records & Side Projects - New Sections + Full Cover Art**

### New Content
- Added **Solo Records** section featuring 15 releases spanning all five members of The Tragically Hip:
  - **Gord Downie** (9 albums): Coke Machine Glow (2001), Battle of the Nudes (2003), The Grand Bounce (2010), And the Conquering Sun (2014), Secret Path (2016), Introduce Yerself (2017), Away Is Mine (2020), Lustre Parfait (2023), Live at 6 O'Clock (2026)
  - **Paul Langlois** (3 albums): Fix This Head (2010), Not Guilty (2013), Smooth Rock Falls (2026)
  - **Gord Sinclair** (2 albums): Taxi Dancers (2020), In Continental Drift (2023)
  - **Johnny Fay** (1 EP): Mercury Sea (2025)
- Added **Side Projects** section featuring 4 releases:
  - **Stripper's Union / Rob Baker** (3 albums): Stripper's Union Local 518 (2006), The Deuce (2011), The Undertaking (2021)
  - **Paul Langlois Band** (1 album): Guess What (2023)
- Each entry includes year, label, producer (where known), artist credit, and a custom description
- Solo and Side Project sections accessible via new nav tabs alongside existing categories

### Cover Art
- Added actual album cover art for 18 of 19 solo and side project entries, replacing gradient placeholders:
  - Coke Machine Glow, Battle of the Nudes, The Grand Bounce, And the Conquering Sun, Secret Path, Introduce Yerself, Away Is Mine, Lustre Parfait, Live at 6 O'Clock, Fix This Head, Not Guilty, Taxi Dancers, Smooth Rock Falls, Mercury Sea, Local 518, The Deuce, The Undertaking, Guess What
- In Continental Drift retains gradient fallback (cover art pending)
- All images stored in `assets/solo-projects/`

### Data Source
- Discography dataset updated to match TTH Podcast Series Complete Discography v6.0 (appendix: Solo Records & Side Projects)

### File Structure
- New folder: `assets/solo-projects/` containing 18 cover art images
- Reorganized existing cover art into subfolders: `assets/studio-albums/`, `assets/live-albums/`, `assets/compilations/`, `assets/box-sets/`, `assets/eps/`, `assets/video-albums/`

---

## v2.6.3
**UI Polish**
- Album vote breakdown now alternates gold and red text for voted songs, improving readability across cards
- Progress bars in the breakdown section restored to solid gold

## v2.6.2
**Data Accuracy & Badge Colors**
- Fixed "Buy at TheHip.com" button to link to thehip.com/pages/listen
- Track ranking badges now use two colors: gold for the Top 40 (#1-40) and red for #41-169
- Fixed Music @ Work chart position to #1 (was incorrectly unmarked)
- Fixed In Violet Light chart position to #2 (was incorrectly marked #1)
- Updated Canadian #1 albums count from 8 to 9
- Corrected Up to Here tracklist — removed EP tracks (Highway Girl, I'm a Werewolf Baby), added missing album tracks (Another Midnight, Opiated)
- Fixed #47 from "Dusk" to "Thugs"
- Fixed "Honey Please" spelling to "Honey, Please"
- Fixed Live at the Roxy track name to "I'll Believe in You"

## v2.6.1
**TTH Top 40 Expansion & TheHip.com**
- Added all 169 voted songs from the fan countdown (previously only Top 40)
- Ranking badges now appear on every voted track across all album pages
- Added collapsible "The Full 169" section showing songs #41-169 with point totals
- Added Album Vote Breakdown — visual cards showing which albums had the most voted songs, with voted/unvoted track lists and percentage bars
- Added "Buy at TheHip.com" pill button on every album modal, linking out in a new tab
- Apple Music "Open in Apple Music" buttons added to album modals and Random Hip Song results

## v2.6.0
**Apple Music, Spotify Fixes & Deployment**
- Deployed app to GitHub Pages at tthpodcastseries.github.io for permanent HTTPS hosting
- Added GitHub Actions workflow for automatic deployment on push
- Added Apple Music link buttons on album modals (pink pill, opens Apple Music)
- Added Apple Music link on Random Hip Song results
- Fixed Spotify OAuth — redirect URI updated from localhost to GitHub Pages URL
- Fixed Spotify auth persistence — switched from sessionStorage to localStorage so login survives page reloads
- Added "Requires Spotify Premium" note under the Connect Spotify button
- Removed red single indicator dots from track listings (cleaner look)
- Updated version to v5.6 in footer
