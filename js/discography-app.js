// discography.html application logic (extracted v4.2)
// Global delegated image error handler (replaces inline onerror attributes)
document.addEventListener('error', function(e) {
  if (e.target.tagName === 'IMG' && e.target.closest('.album-art, .modal-art')) {
    e.target.style.display = 'none';
    // A cover that won't load shows flat Dark Purple: no gradients (brand guide, audit BRAND-06)
    e.target.parentElement.style.background = '#140038';
  }
}, true);

// Read a short status line to screen readers (audit A11Y-07), e.g. "12 shows" after a filter.
// Uses the page's hidden live region; waits a beat so fast typing gives one announcement.
let announceTimer = null;
function announce(msg) {
  const el = document.getElementById('categoryAnnounce');
  if (!el) return;
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => { el.textContent = msg; }, 400);
}

// Scroll that honours the reduce-motion setting (audit A11Y-19)
function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

const studioAlbums = [
  {
    num: '01', title: 'Up to Here', year: '1989', releaseDate: 'September 5, 1989', type: 'Studio', img: 'assets-optimized/studio-albums/Up-to-Here.webp',
    label: 'MCA Records', producer: 'Don Smith',
    chart: 'No. 13', units: '1M+ (Diamond, Canada)',
    junoAwards: ['Most Promising Group (1990)'],
    desc: 'Debut full-length, recorded in Memphis. Certified Diamond in Canada. Introduced the band to a national audience and launched four consecutive Canadian radio singles.',
    gradient: 'linear-gradient(145deg, #002040 0%, #003D7A 50%, #001529 100%)',
    bestRank: 3,
    singles: [
      { title: 'Blow at High Dough', rank: 'Top 40 No. 6' },
      { title: 'New Orleans Is Sinking', rank: 'Top 40 No. 11' },
      { title: 'Boots or Hearts', rank: 'Top 40 No. 25' },
      { title: '38 Years Old', rank: 'Top 40 No. 3' },
    ],
    tracks: ['Blow at High Dough', 'I\'ll Believe in You (Or I\'ll Be Leaving You Tonight)', 'New Orleans Is Sinking', '38 Years Old', 'She Didn\'t Know', 'Boots or Hearts', 'Everytime You Go', 'When the Weight Comes Down', 'Trickle Down', 'Another Midnight', 'Opiated'],
  },
  {
    num: '02', title: 'Road Apples', year: '1991', releaseDate: 'February 19, 1991', type: 'Studio', img: 'assets-optimized/studio-albums/Road-Apples.webp',
    label: 'MCA Records', producer: 'Don Smith',
    chart: 'No. 1', units: '1M+ (Diamond, Canada)',
    desc: 'First number one album in Canada. Certified Diamond. First album with all lyrics by Gord Downie. Recorded in New Orleans at Kingsway Studio.',
    gradient: 'linear-gradient(145deg, #0D2200 0%, #235E00 50%, #091500 100%)',
    bestRank: 5,
    singles: [
      { title: 'Little Bones', rank: 'Top 40 No. 5' },
      { title: 'Three Pistols', rank: 'Top 40 No. 21' },
      { title: 'Twist My Arm', rank: 'Road No. 45' },
      { title: 'Long Time Running', rank: 'Top 40 No. 22' },
      { title: 'On the Verge', rank: 'Road No. 91' },
      { title: 'Cordelia', rank: 'Top 40 No. 19' },
    ],
    tracks: ['Little Bones', 'Twist My Arm', 'Cordelia', 'The Luxury', 'Born in the Water', 'Long Time Running', 'Bring It All Back', 'Three Pistols', 'Fight', 'On the Verge', 'Fiddler\'s Green', 'The Last of the Unplucked Gems'],
  },
  {
    num: '03', title: 'Fully Completely', year: '1992', releaseDate: 'October 6, 1992', type: 'Studio', img: 'assets-optimized/studio-albums/Fully-Completely.webp',
    label: 'MCA Records', producer: 'Chris Tsangarides',
    chart: 'No. 1', units: '1M+ (Diamond, Canada)',
    desc: 'Certified Diamond in Canada. Six Canadian singles. Widely considered a landmark Canadian rock record. 300,000 copies sold in its first year.',
    gradient: 'linear-gradient(145deg, #2A1A00 0%, #5C3A00 50%, #1A0E00 100%)',
    bestRank: 8,
    singles: [
      { title: 'Locked in the Trunk of a Car', rank: 'Top 40 No. 8' },
      { title: 'Fifty-Mission Cap', rank: 'Top 40 No. 20' },
      { title: 'Courage (for Hugh MacLennan)', rank: 'Top 40 No. 10' },
      { title: 'At the Hundredth Meridian', rank: 'Top 40 No. 16' },
      { title: 'Looking for a Place to Happen', rank: 'Top 40 No. 35' },
      { title: 'Fully Completely', rank: 'Top 40 No. 13' },
    ],
    tracks: ['Courage (for Hugh MacLennan)', 'Looking for a Place to Happen', 'At the Hundredth Meridian', 'Pigeon Camera', 'Lionized', 'Locked in the Trunk of a Car', 'We\'ll Go, Too', 'Fully Completely', 'Fifty-Mission Cap', 'Wheat Kings', 'The Wherewithal', 'Eldorado'],
  },
  {
    num: '04', title: 'Day for Night', year: '1994', releaseDate: 'September 19, 1994', type: 'Studio', img: 'assets-optimized/studio-albums/Day-for-Night.webp',
    label: 'MCA Records', producer: 'Mark Howard & The Tragically Hip',
    chart: 'No. 1', units: '300,000 in first 4 days',
    desc: 'Murky, experimental record. Recorded in New Orleans. Debuted at number one with 300,000 copies sold in the first four days - still a Canadian record at the time. Features \'Grace, Too\', the top-ranked song in The Tragically Hip Top Forty Countdown.',
    gradient: 'linear-gradient(145deg, #060612 0%, #10104A 50%, #030308 100%)',
    bestRank: 1,
    singles: [
      { title: 'Grace, Too', rank: 'Top 40 No. 1' },
      { title: 'Greasy Jungle', rank: 'Top 40 No. 36' },
      { title: 'Nautical Disaster', rank: 'Top 40 No. 7' },
      { title: 'So Hard Done By', rank: 'Road No. 43' },
      { title: 'Scared', rank: 'Top 40 No. 28' },
      { title: 'Thugs', rank: 'Road No. 47' },
    ],
    tracks: ['Grace, Too', 'Daredevil', 'Greasy Jungle', 'Yawning or Snarling', 'Fire in the Hole', 'So Hard Done By', 'Nautical Disaster', 'Thugs', 'Inevitability of Death', 'Scared', 'An Inch an Hour', 'Emergency', 'Titanic Terrarium', 'Impossibilium'],
  },
  {
    num: '05', title: 'Trouble at the Henhouse', year: '1996', releaseDate: 'May 7, 1996', type: 'Studio', img: 'assets-optimized/studio-albums/Trouble-at-the-Henhouse.webp',
    label: 'MCA Records', producer: 'The Tragically Hip & Mark Vreeken',
    chart: 'No. 1 (4 consecutive weeks)', units: '',
    desc: 'First simultaneous Canada/US release. Won the 1997 Juno Award for Album of the Year. Features \'Ahead by a Century\', No. 2 in The Tragically Hip Top Forty Countdown.',
    gradient: 'linear-gradient(145deg, #2E0A00 0%, #6B2500 50%, #1C0500 100%)',
    junoAwards: ['Album of the Year (1997)', 'Rock Album of the Year (1997)', 'Group of the Year (1997)'],
    bestRank: 2,
    singles: [
      { title: 'Ahead by a Century', rank: 'Top 40 No. 2' },
      { title: 'Gift Shop', rank: 'Top 40 No. 12' },
      { title: '700 Ft. Ceiling', rank: 'Road No. 76' },
      { title: 'Flamenco', rank: 'Top 40 No. 27' },
      { title: 'Springtime in Vienna', rank: 'Top 40 No. 38' },
    ],
    tracks: ['Gift Shop', 'Springtime in Vienna', 'Ahead by a Century', 'Don\'t Wake Daddy', 'Flamenco', '700 Ft. Ceiling', 'Butts Wigglin\'', 'Apartment Song', 'Coconut Cream', 'Let\'s Stay Engaged', 'Sherpa', 'Put It Off'],
  },
  {
    num: '06', title: 'Phantom Power', year: '1998', releaseDate: 'July 14, 1998', type: 'Studio', img: 'assets-optimized/studio-albums/Phantom-Power.webp',
    label: 'Universal Music Canada / Sire Records (US)', producer: 'Steve Berlin, Mark Vreeken & The Tragically Hip',
    chart: 'No. 1', units: '108,000 (first week)',
    desc: 'Produced with Steve Berlin of Los Lobos. \'Bobcaygeon\' (No. 4 in The Tragically Hip Top Forty Countdown) became one of the band\'s most enduring songs. Recorded at The Bathouse in Bath, Ontario.',
    gradient: 'linear-gradient(145deg, #1A001A 0%, #4A0050 50%, #0E000E 100%)',
    junoAwards: ['Best Rock Album (1999)', 'Best Album Design (1999)', 'Single of the Year (2000)'],
    bestRank: 4,
    singles: [
      { title: 'Poets', rank: 'Top 40 No. 23' },
      { title: 'Something On', rank: 'Road No. 61' },
      { title: 'Fireworks', rank: 'Top 40 No. 15' },
      { title: 'Bobcaygeon', rank: 'Top 40 No. 4' },
      { title: 'Escape Is at Hand for the Travellin\' Man', rank: 'Top 40 No. 14' },
    ],
    tracks: ['Poets', 'Something On', 'Save the Planet', 'Bobcaygeon', 'Thompson Girl', 'Membership', 'Fireworks', 'Vapour Trails', 'The Rules', 'Chagrin Falls', 'Escape Is at Hand for the Travellin\' Man', 'Emperor Penguin'],
  },
  {
    num: '07', title: 'Music @ Work', year: '2000', releaseDate: 'June 6, 2000', type: 'Studio', img: 'assets-optimized/studio-albums/Music-at-Work.webp',
    label: 'Universal Music Canada', producer: 'Steve Berlin, Mark Vreeken & The Tragically Hip',
    chart: 'No. 1', units: '2x Platinum (Canada)',
    desc: 'Won the 2001 Juno Award for Best Rock Album. Nominated for Album of the Year. Produced with the same team as "Phantom Power" at The Bathouse.',
    gradient: 'linear-gradient(145deg, #001A1A 0%, #003D3D 50%, #000F0F 100%)',
    junoAwards: ['Best Rock Album (2001)'],
    bestRank: 24,
    singles: [
      { title: 'My Music at Work', rank: 'Top 40 No. 26' },
      { title: 'Lake Fever', rank: 'Top 40 No. 24' },
      { title: 'The Completists', rank: 'Road No. 116' },
      { title: 'Freak Turbulence', rank: 'Road No. 124' },
    ],
    tracks: ['My Music at Work', 'Tiger the Lion', 'Lake Fever', 'Putting Down', 'Stay', 'The Bastard', 'The Completists', 'Freak Turbulence', 'Sharks', 'Toronto #4', 'Wild Mountain Honey', 'Train Overnight', 'The Bear', 'As I Wind Down the Pines'],
  },
  {
    num: '08', title: 'In Violet Light', year: '2002', releaseDate: 'June 11, 2002', type: 'Studio', img: 'assets-optimized/studio-albums/In-Violet-Light.webp',
    label: 'Universal Music Canada', producer: 'Hugh Padgham & Terry Manning',
    chart: 'No. 2', units: 'Platinum (Canada)',
    desc: 'Recorded at Compass Point Studios, Bahamas - same studio as AC/DC, Grace Jones, and the Rolling Stones. Hugh Padgham\'s atmospheric production gives the album a distinctly dreamy quality.',
    gradient: 'linear-gradient(145deg, #100028 0%, #2E006B 50%, #090014 100%)',
    bestRank: 18,
    singles: [
      { title: 'It\'s a Good Life If You Don\'t Weaken', rank: 'Top 40 No. 18' },
      { title: 'Silver Jet', rank: 'Road No. 83' },
      { title: 'The Darkest One', rank: 'Top 40 No. 30' },
    ],
    tracks: ['Are You Ready', 'Use It Up', 'The Darkest One', 'It\'s a Good Life If You Don\'t Weaken', 'Silver Jet', 'Throwing Off Glass', 'All Tore Up', 'Leave', 'A Beautiful Thing', 'The Dire Wolf', 'The Dark Canuck'],
    // Bonus tracks (jD, 2026-11-20): on a release of the album, not among its eleven tracks.
    // Kept out of `tracks` so track counts, the Top Forty breakdown and Random Hip Song don't move.
    bonusTracks: ['Ultra Mundane', 'Problem Bears', 'Forest Edge'],
  },
  {
    num: '09', title: 'In Between Evolution', year: '2004', releaseDate: 'June 29, 2004', type: 'Studio', img: 'assets-optimized/studio-albums/In-Between-Evolution.webp',
    label: 'Universal Music Canada', producer: 'Adam Kasper',
    chart: 'No. 1', units: '22,500 (first week)',
    desc: 'Produced by Adam Kasper (Foo Fighters, Queens of the Stone Age, Pearl Jam). A harder-edged return. Recorded in Seattle, at Studio X (Heart\'s old Bad Animals studio).',
    gradient: 'linear-gradient(145deg, #1A0800 0%, #4A2200 50%, #0F0400 100%)',
    bestRank: 31,
    singles: [
      { title: 'Vaccination Scar', rank: 'Road No. 66' },
      { title: 'It Can\'t Be Nashville Every Night', rank: 'Road No. 52' },
      { title: 'Gus: The Polar Bear from Central Park', rank: 'Top 40 No. 31' },
    ],
    tracks: ['Heaven Is a Better Place Today', 'Summer\'s Killing Us', 'Gus: The Polar Bear from Central Park', 'Vaccination Scar', 'It Can\'t Be Nashville Every Night', 'If New Orleans Is Beat', 'You\'re Everywhere', 'As Makeshift As We Are', 'Mean Streak', 'The Heart of the Melt', 'One Night in Copenhagen', 'Are We Family', 'Goodnight Josephine'],
  },
  {
    num: '10', title: 'World Container', year: '2006', releaseDate: 'October 17, 2006', type: 'Studio', img: 'assets-optimized/studio-albums/World-Container.webp',
    label: 'Universal Music Canada', producer: 'Bob Rock',
    chart: 'No. 2', units: 'Platinum (Canada)',
    desc: 'Produced by Bob Rock (Metallica, Aerosmith). Recorded in Toronto, Vancouver, and Maui. First album of a two-record partnership with Rock.',
    gradient: 'linear-gradient(145deg, #001530 0%, #003580 50%, #000C1A 100%)',
    bestRank: 39,
    singles: [
      { title: 'In View', rank: 'Road No. 46' },
      { title: 'The Lonely End of the Rink', rank: 'Road No. 75' },
      { title: 'Yer Not the Ocean', rank: 'Top 40 No. 39' },
      { title: 'Family Band', rank: 'Road No. 103' },
    ],
    tracks: ['Yer Not the Ocean', 'The Lonely End of the Rink', 'In View', 'Fly', 'Luv (sic)', 'The Kids Don\'t Get It', 'Pretend', 'Last Night I Dreamed You Didn\'t Love Me', 'The Drop-Off', 'Family Band', 'World Container'],
  },
  {
    num: '11', title: 'We Are the Same', year: '2009', releaseDate: 'April 7, 2009', type: 'Studio', img: 'assets-optimized/studio-albums/We-Are-the-Same.webp',
    label: 'Universal Music Canada / Zoë Records (US)', producer: 'Bob Rock',
    chart: 'No. 1 (8th Canadian number one)', units: '',
    desc: 'Their eighth Canadian number one album - more than any other Canadian rock band at the time. Second collaboration with Bob Rock. A warmer, more reflective record.',
    gradient: 'linear-gradient(145deg, #0A1A0A 0%, #1D4D1D 50%, #050F05 100%)',
    bestRank: 34,
    singles: [
      { title: 'Love Is a First', rank: 'Road No. 145' },
      { title: 'Morning Moon', rank: 'Road No. 73' },
      { title: 'Speed River', rank: 'Road No. 161' },
    ],
    tracks: ['Morning Moon', 'Honey, Please', 'The Last Recluse', 'Coffee Girl', 'Now the Struggle Has a Name', 'The Depression Suite', 'The Exact Feeling', 'Queen of the Furrows', 'Speed River', 'Frozen in My Tracks', 'Love Is a First', 'Country Day', 'Hush', 'Skeleton Park'],
  },
  {
    num: '12', title: 'Now for Plan A', year: '2012', releaseDate: 'October 2, 2012', type: 'Studio', img: 'assets-optimized/studio-albums/Now-for-Plan-A.webp',
    label: 'Universal Music Canada / Concord Records (US)', producer: 'Gavin Brown',
    chart: 'No. 3', units: '',
    desc: 'Produced by Gavin Brown. Features a duet with Sarah Harmer on \'The Lookahead\'. Highest US chart position of any album by The Hip: No. 129 on the Billboard 200.',
    gradient: 'linear-gradient(145deg, #1A1A00 0%, #404000 50%, #0D0D00 100%)',
    bestRank: 33,
    singles: [
      { title: 'At Transformation', rank: 'Top 40 No. 33' },
      { title: 'Streets Ahead', rank: 'Unranked' },
    ],
    tracks: ['At Transformation', 'Man Machine Poem', 'The Lookahead', 'We Want to Be It', 'Streets Ahead', 'Now for Plan A', 'The Modern Spirit', 'About This Map', 'Take Forever', 'Done and Done', 'Goodnight Attawapiskat'],
  },
  {
    num: '13', title: 'Man Machine Poem', year: '2016', releaseDate: 'June 17, 2016', type: 'Studio', img: 'assets-optimized/studio-albums/Man-Machine-Poem.webp',
    label: 'Universal Music Canada', producer: 'Kevin Drew & Dave Hamelin',
    chart: 'No. 1', units: '20,000 (first week)',
    desc: 'Final studio album. Recorded, mixed, and mastered before Gord Downie\'s terminal brain cancer diagnosis. The final concert took place August 20, 2016 at K-Rock Centre in Kingston, Ontario - broadcast live on CBC to 11.7 million Canadians.',
    gradient: 'linear-gradient(145deg, #08001F 0%, #1A0055 50%, #040010 100%)',
    junoAwards: ['Group of the Year (2017)', 'Rock Album of the Year (2017)'],
    bestRank: 37,
    singles: [
      { title: 'In a World Possessed by the Human Mind', rank: 'Top 40 No. 37' },
      { title: 'Tired as Fuck', rank: 'Road No. 58' },
      { title: 'What Blue', rank: 'Road No. 135' },
    ],
    tracks: ['Man', 'In a World Possessed by the Human Mind', 'What Blue', 'In Sarnia', 'Here, in the Dark', 'Great Soul', 'Tired as Fuck', 'Hot Mic', 'Ocean Next', 'Machine'],
  },
];

// Songs confirmed in TTHTop40 countdown (sourced from PDF)
const top40Songs = [
  { rank: 1,  title: 'Grace, Too',                              album: 'Day for Night',              year: 1994 },
  { rank: 2,  title: 'Ahead by a Century',                      album: 'Trouble at the Henhouse',    year: 1996 },
  { rank: 3,  title: '38 Years Old',                            album: 'Up to Here',                 year: 1989 },
  { rank: 4,  title: 'Bobcaygeon',                              album: 'Phantom Power',              year: 1998 },
  { rank: 5,  title: 'Little Bones',                            album: 'Road Apples',                year: 1991 },
  { rank: 6,  title: 'Blow at High Dough',                      album: 'Up to Here',                 year: 1989 },
  { rank: 7,  title: 'Nautical Disaster',                       album: 'Day for Night',              year: 1994 },
  { rank: 8,  title: 'Locked in the Trunk of a Car',            album: 'Fully Completely',           year: 1992 },
  { rank: 9,  title: 'Fiddler\'s Green',                        album: 'Road Apples',                year: 1991 },
  { rank: 10, title: 'Courage (for Hugh MacLennan)',            album: 'Fully Completely',           year: 1992 },
  { rank: 11, title: 'New Orleans Is Sinking',                  album: 'Up to Here',                 year: 1989 },
  { rank: 12, title: 'Gift Shop',                               album: 'Trouble at the Henhouse',    year: 1996 },
  { rank: 13, title: 'Fully Completely',                        album: 'Fully Completely',           year: 1992 },
  { rank: 14, title: 'Escape Is at Hand for the Travellin\' Man', album: 'Phantom Power',            year: 1998 },
  { rank: 15, title: 'Fireworks',                               album: 'Phantom Power',              year: 1998 },
  { rank: 16, title: 'At the Hundredth Meridian',               album: 'Fully Completely',           year: 1992 },
  { rank: 17, title: 'Wheat Kings',                             album: 'Fully Completely',           year: 1992 },
  { rank: 18, title: 'It\'s a Good Life If You Don\'t Weaken',  album: 'In Violet Light',            year: 2002 },
  { rank: 19, title: 'Cordelia',                                album: 'Road Apples',                year: 1991 },
  { rank: 20, title: 'Fifty-Mission Cap',                       album: 'Fully Completely',           year: 1992 },
  { rank: 21, title: 'Three Pistols',                           album: 'Road Apples',                year: 1991 },
  { rank: 22, title: 'Long Time Running',                       album: 'Road Apples',                year: 1991 },
  { rank: 23, title: 'Poets',                                   album: 'Phantom Power',              year: 1998 },
  { rank: 24, title: 'Lake Fever',                              album: 'Music @ Work',               year: 2000 },
  { rank: 25, title: 'Boots or Hearts',                         album: 'Up to Here',                 year: 1989 },
  { rank: 26, title: 'My Music at Work',                        album: 'Music @ Work',               year: 2000 },
  { rank: 27, title: 'Flamenco',                                album: 'Trouble at the Henhouse',    year: 1996 },
  { rank: 28, title: 'Scared',                                  album: 'Day for Night',              year: 1994 },
  { rank: 29, title: 'Pigeon Camera',                           album: 'Fully Completely',           year: 1992 },
  { rank: 30, title: 'The Darkest One',                         album: 'In Violet Light',            year: 2002 },
  { rank: 31, title: 'Gus: The Polar Bear from Central Park',   album: 'In Between Evolution',       year: 2004 },
  { rank: 32, title: 'Emperor Penguin',                         album: 'Phantom Power',              year: 1998 },
  { rank: 33, title: 'At Transformation',                       album: 'Now for Plan A',             year: 2012 },
  { rank: 34, title: 'The Depression Suite',                    album: 'We Are the Same',            year: 2009 },
  { rank: 35, title: 'Looking for a Place to Happen',           album: 'Fully Completely',           year: 1992 },
  { rank: 36, title: 'Greasy Jungle',                           album: 'Day for Night',              year: 1994 },
  { rank: 37, title: 'In a World Possessed by the Human Mind',  album: 'Man Machine Poem',           year: 2016 },
  { rank: 38, title: 'Springtime in Vienna',                    album: 'Trouble at the Henhouse',    year: 1996 },
  { rank: 39, title: 'Yer Not the Ocean',                       album: 'World Container',            year: 2006 },
  { rank: 40, title: 'We Want to Be It',                        album: 'Now for Plan A',             year: 2012 },
];

const liveAlbums = [
  { num: '01', title: 'Live Between Us', year: '1997', releaseDate: 'May 20, 1997', type: 'Live', img: 'assets-optimized/live-albums/Live-Between-Us.webp',
    gradient: 'linear-gradient(145deg, #1A0A00 0%, #4A2800 50%, #0F0500 100%)',
    desc: 'Recorded live at Cobo Arena in Detroit, Michigan on November 23, 1996 during the Trouble at the Henhouse tour. Debuted at number one in Canada, selling 35,000 copies in its first two days. Certified 4x Platinum.',
    label: 'Universal Music Canada', producer: '', chart: 'No. 1', units: '4x Platinum (Canada)', bestRank: null, singles: [],
    tracks: ['Grace, Too', 'Fully Completely', 'Springtime in Vienna', 'Twist My Arm', 'Gift Shop', 'Ahead by a Century', 'The Luxury', 'Courage', 'New Orleans Is Sinking', 'Don\'t Wake Daddy', 'Scared', 'Blow at High Dough', 'Nautical Disaster', 'The Wherewithal'] },
  { num: '02', title: 'Live at the Roxy', year: '2022', releaseDate: 'June 24, 2022', type: 'Live', img: 'assets-optimized/live-albums/Live-at-the-Roxy.webp',
    gradient: 'linear-gradient(145deg, #200A0A 0%, #501A1A 50%, #100505 100%)',
    desc: 'Recorded May 3, 1991 at the Roxy Theatre in Hollywood, California. Originally a radio broadcast, remastered by Ted Jensen at Sterling Sound.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Little Bones', 'She Didn\'t Know', 'Twist My Arm', 'Highway Girl', 'Cordelia', 'Trickle Down', 'The Luxury', 'Three Pistols', 'Fight', 'I\'ll Believe in You (Or I\'ll Be Leaving You Tonight)', 'New Orleans Is Sinking', 'On the Verge', 'Long Time Running', 'Blow at High Dough', 'All Canadian Surf Club'] },
  { num: '03', title: 'From the Vault: Vol. 1 - Halifax 1995', year: '2008', releaseDate: 'June 17, 2008', type: 'Live', img: 'assets-optimized/live-albums/Live-From-the-Vault-Volume-1.webp',
    gradient: 'linear-gradient(145deg, #0D1A0D 0%, #1A3D1A 50%, #060F06 100%)',
    desc: 'Metro Centre, Halifax, Nova Scotia - February 2, 1995. Day for Night tour. First instalment in the Live from the Vault archival series featuring full soundboard recordings.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Grace, Too', 'Fully Completely', 'Inevitability of Death', 'Courage (for Hugh MacLennan)', 'Greasy Jungle', 'The Last of the Unplucked Gems', 'Thugs', 'New Orleans Is Sinking', 'Lionized', 'Scared', 'Opiated', 'Nautical Disaster', 'Fifty-Mission Cap', 'Titanic Terrarium', 'At the Hundredth Meridian', 'Locked in the Trunk of a Car', 'Fire in the Hole', 'We\'ll Go Too', 'Daredevil', 'Little Bones'] },
  { num: '04', title: 'From the Vault: Vol. 2 - Austin 2002', year: '2008', releaseDate: 'October 7, 2008', type: 'Live', img: 'assets-optimized/live-albums/Live-From-the-Vault-Volume-2.webp',
    gradient: 'linear-gradient(145deg, #0D1A1A 0%, #1A3D3D 50%, #060F0F 100%)',
    desc: 'Stubb\'s BBQ, Austin, Texas - October 26, 2002. In Violet Light tour. Features at least one song from every full-length album released to that date.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Use It Up', 'My Music at Work', 'New Orleans Is Sinking', 'Grace, Too', 'Fireworks', 'Bobcaygeon', 'Silver Jet', 'Courage (for Hugh MacLennan)', 'Inevitability of Death', 'It\'s a Good Life If You Don\'t Weaken', 'At the Hundredth Meridian', 'Springtime in Vienna', 'So Hard Done By', 'Poets', 'Ahead by a Century', 'Little Bones', 'Chagrin Falls', 'All Tore Up', 'Blow at High Dough'] },
  { num: '05', title: 'From the Vault: Vol. 3 - Hamilton 2007', year: '2009', releaseDate: 'March 3, 2009', type: 'Live', img: 'assets-optimized/live-albums/From-the-Vault-Volume-3.webp',
    gradient: 'linear-gradient(145deg, #1A0D1A 0%, #3D1A3D 50%, #0F060F 100%)',
    desc: 'Copps Coliseum, Hamilton, Ontario - February 6, 2007. World Container tour. Features six "World Container" tracks alongside classics like \'Boots or Hearts\', \'Three Pistols\', \'Fiddler\'s Green\', and \'Wheat Kings\'.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['The Lonely End of the Rink', 'New Orleans Is Sinking', 'Fully Completely', 'Boots or Hearts', 'Yer Not the Ocean', 'Ahead by a Century', 'In View', 'Courage (for Hugh MacLennan)', 'Fiddler\'s Green', 'World Container', 'Springtime in Vienna', 'At the Hundredth Meridian', 'It\'s a Good Life If You Don\'t Weaken', 'The Kids Don\'t Get It', 'Three Pistols', 'Wheat Kings', 'Family Band', 'My Music at Work', 'Blow at High Dough', 'Picture My Face', 'Grace, Too', 'Fire in the Hole'] },
  { num: '06', title: 'From the Vault: Vol. 4 - Brussels 1994', year: '2009', releaseDate: 'June 2, 2009', type: 'Live', img: 'assets-optimized/live-albums/From-the-Vault-Volume-4.webp',
    gradient: 'linear-gradient(145deg, #1A1A0D 0%, #3D3D1A 50%, #0F0F06 100%)',
    desc: 'La Luna, Brussels, Belgium - December 5, 1994. Day for Night world tour. The oldest show in the Vault series - a tight, well-played set from the European leg of the tour.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Grace, Too', 'Fully Completely', 'Courage', 'Greasy Jungle', 'The Last of the Unplucked Gems', 'New Orleans Is Sinking', 'Inevitability of Death', 'Locked in the Trunk of a Car', 'Fire in the Hole', 'Titanic Terrarium', 'At the Hundredth Meridian', 'Nautical Disaster', 'The Wherewithal', 'Yawning or Snarling', 'Little Bones'] },
  { num: '07', title: 'From the Vault: Vol. 5 - Los Angeles 2004', year: '2009', releaseDate: 'September 1, 2009', type: 'Live', img: 'assets-optimized/live-albums/From-the-Vault-Volume-5.webp',
    gradient: 'linear-gradient(145deg, #0D0D1A 0%, #1A1A3D 50%, #06060F 100%)',
    desc: 'Avalon, Los Angeles, California - October 6, 2004. In Between Evolution world tour. Features rarities like \'Mean Streak\' and \'You\'re Everywhere\' that have rarely surfaced since.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Vaccination Scar', 'Grace, Too', 'Twist My Arm', 'It\'s a Good Life If You Don\'t Weaken', 'Summer\'s Killing Us', 'Fully Completely', 'You\'re Everywhere', 'Courage (for Hugh MacLennan)', 'Bobcaygeon', 'Poets', 'Gus: The Polar Bear from Central Park', 'At the Hundredth Meridian', 'As Makeshift as We Are', 'My Music at Work', 'Mean Streak', 'New Orleans Is Sinking', 'It Can\'t Be Nashville Every Night', 'Little Bones', 'Heaven Is a Better Place Today', 'Ahead by a Century', 'Fire in the Hole', 'Wheat Kings', 'Blow at High Dough'] },
  { num: '08', title: 'From the Vault: Vol. 6 - Cleveland 1996', year: '2009', releaseDate: 'December 1, 2009', type: 'Live', img: 'assets-optimized/live-albums/From-the-Vault-Volume-6.webp',
    gradient: 'linear-gradient(145deg, #1A0D0D 0%, #3D1A1A 50%, #0F0606 100%)',
    desc: 'Odeon, Cleveland, Ohio - August 17, 1996. Trouble at the Henhouse tour. The first Vault release from the Henhouse era, with all five albums released to date represented in the setlist.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Springtime in Vienna', 'Fully Completely', 'Gift Shop', 'Grace, Too', 'Butts Wigglin\'', 'Opiated', '700 Ft. Ceiling', 'Flamenco', 'At the Hundredth Meridian', 'Don\'t Wake Daddy', 'Courage (for Hugh MacLennan)', 'Ahead by a Century', 'New Orleans Is Sinking', 'Locked in the Trunk of a Car', 'The Wherewithal', 'Put It Off', 'Nautical Disaster', 'Little Bones'] },
  { num: '09', title: 'Live July 22 - August 20, 2016', year: '2026', releaseDate: 'August 21, 2026', type: 'Live', img: 'assets-optimized/live-albums/Live-2016.webp',
    gradient: 'linear-gradient(145deg, #08001F 0%, #1A0055 50%, #040010 100%)',
    desc: 'Twenty-nine songs from the 2016 Man Machine Poem Tour, from the July 22 opener in Victoria to the August 20 finale in Kingston. Released ten years and a day after the final show. Debuted at No. 46 in Canada.',
    label: 'Universal Music Canada', producer: '', chart: 'No. 46', units: '', bestRank: null, singles: [],
    tracks: ['At Transformation', 'In View', 'In a World Possessed by the Human Mind', 'Family Band', 'The Lonely End of the Rink', 'Something On', 'Locked in the Trunk of a Car', 'Opiated', 'Nautical Disaster', 'New Orleans Is Sinking', 'Yer Not the Ocean', 'Gus: The Polar Bear from Central Park', 'At the Hundredth Meridian', 'Daredevil', 'Bobcaygeon', 'Lake Fever', 'Escape Is at Hand for the Travellin\' Man', 'Flamenco', 'Putting Down', 'We Want to Be It', 'Fifty-Mission Cap', 'Little Bones', 'Greasy Jungle', 'The Last of the Unplucked Gems', 'Fiddler\'s Green', 'Machine', 'What Blue', 'It\'s a Good Life If You Don\'t Weaken', 'Ahead by a Century'] },
];

const compilationAlbums = [
  { num: '01', title: 'Yer Favourites', year: '2005', releaseDate: 'November 1, 2005', type: 'Compilation', img: 'assets-optimized/compilations/Yer-Favourites.webp',
    gradient: 'linear-gradient(145deg, #200010 0%, #500028 50%, #100008 100%)',
    desc: 'Fan-voted greatest hits collection. 35 remastered classics plus 2 new songs, selected by over 150,000 fans through the band\'s website. Debuted at number one on the Canadian Albums Chart. Certified Diamond in Canada.',
    label: 'Universal Music Canada', producer: '', chart: 'No. 1', units: 'Diamond (Canada)', bestRank: null, singles: [],
    tracks: ['No Threat', 'Grace, Too', 'My Music at Work', '38 Years Old', 'Gift Shop', 'Ahead by a Century', 'Vaccination Scar', 'Three Pistols', 'So Hard Done By', 'Fiddler\'s Green', 'Looking for a Place to Happen', 'Cordelia', 'It\'s a Good Life If You Don\'t Weaken', 'Blow at High Dough', 'Wheat Kings', 'Fifty-Mission Cap', 'New Orleans Is Sinking', 'Escape Is at Hand for the Travellin\' Man', 'Fully Completely', 'Twist My Arm', 'Courage (for Hugh MacLennan)', 'Lake Fever', 'Poets', 'Fireworks', 'Boots or Hearts', 'Bobcaygeon', 'Nautical Disaster', 'Highway Girl', 'Gus: The Polar Bear from Central Park', 'Scared', 'Something On', 'At the Hundredth Meridian', 'Long Time Running', 'The Darkest One', 'Locked in the Trunk of a Car', 'Little Bones', 'The New Maybe'] },
];

const boxSetAlbums = [
  { num: '01', title: 'Hipeponymous', year: '2005', releaseDate: 'November 1, 2005', type: 'Box Set', img: 'assets-optimized/box-sets/Hipeponymous.webp',
    gradient: 'linear-gradient(145deg, #1A0020 0%, #3D0048 50%, #0F0012 100%)',
    desc: 'Limited-edition box set featuring the "Yer Favourites" 2-CD compilation, a live concert DVD from the Air Canada Centre (Nov 26, 2004), a complete music video collection, and the "Macroscopic" backstage documentary. Certified Platinum in Canada.',
    junoAwards: ['CD/DVD Artwork Design of the Year (2006)', 'Music DVD of the Year (2006)'],
    label: 'Universal Music Canada', producer: '', chart: '', units: 'Platinum (Canada)', bestRank: null, singles: [],
    tracks: ['No Threat', 'Grace, Too', 'My Music at Work', '38 Years Old', 'Gift Shop', 'Ahead by a Century', 'Vaccination Scar', 'Three Pistols', 'So Hard Done By', 'Fiddler\'s Green', 'Looking for a Place to Happen', 'Cordelia', 'It\'s a Good Life If You Don\'t Weaken', 'Blow at High Dough', 'Wheat Kings', 'Fifty-Mission Cap', 'New Orleans Is Sinking', 'Escape Is at Hand for the Travellin\' Man', 'Fully Completely', 'Twist My Arm', 'Courage (for Hugh MacLennan)', 'Lake Fever', 'Poets', 'Fireworks', 'Boots or Hearts', 'Bobcaygeon', 'Nautical Disaster', 'Highway Girl', 'Gus: The Polar Bear from Central Park', 'Scared', 'Something On', 'At the Hundredth Meridian', 'Long Time Running', 'The Darkest One', 'Locked in the Trunk of a Car', 'Little Bones', 'The New Maybe'] },
  { num: '02', title: 'Fully Completely Box Set', year: '2014', releaseDate: 'November 17, 2014', type: 'Box Set', img: 'assets-optimized/box-sets/Fully-Completely-Box-Set.webp',
    gradient: 'linear-gradient(145deg, #2A1A00 0%, #5C3A00 50%, #1A0E00 100%)',
    desc: 'Deluxe 2014 reissue of "Fully Completely". Disc 1 is the remastered album plus two unreleased songs from the sessions, \'Radio Show\' and \'So Hard Done By\'. Disc 2 is "Live at the Horseshoe Tavern", Toronto, September 13, 1992. The Super Deluxe edition adds the "Heksenketel" documentary on DVD/Blu-ray.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Courage (for Hugh MacLennan)', 'Looking for a Place to Happen', 'At the Hundredth Meridian', 'Pigeon Camera', 'Lionized', 'Locked in the Trunk of a Car', 'We\'ll Go Too', 'Fully Completely', 'Fifty-Mission Cap', 'Wheat Kings', 'The Wherewithal', 'Eldorado', 'Radio Show', 'So Hard Done By', 'At the Hundredth Meridian (Live)', 'Fifty-Mission Cap (Live)', 'We\'ll Go Too (Live)', 'Fully Completely (Live)', 'Pigeon Camera (Live)', 'Twist My Arm (Live)', 'Lionized (Live)', 'Wheat Kings (Live)', 'Eldorado (Live)', 'Looking for a Place to Happen (Live)', 'Courage (for Hugh MacLennan) (Live)', 'Locked in the Trunk of a Car (Live)', 'The Wherewithal (Live)'] },
  { num: '03', title: 'Road Apples Box Set', year: '2021', releaseDate: 'November 12, 2021', type: 'Box Set', img: 'assets-optimized/box-sets/Road-Apples-Box-Set.webp',
    gradient: 'linear-gradient(145deg, #0D2200 0%, #235E00 50%, #091500 100%)',
    desc: '30th anniversary deluxe edition of "Road Apples". Disc 1 is the remastered album. Disc 2 is "Saskadelphia". Disc 3 is "Live at the Roxy", Los Angeles, May 3, 1991. Disc 4 is "Hoof Hearted", nine unreleased demos, outtakes, and alternate versions, including \'If You Lived Here\' and \'Angst on the Planks\' (the demo of \'Cordelia\'). A Blu-ray carries Dolby Atmos, 5.1, and binaural mixes.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Little Bones', 'Twist My Arm', 'Cordelia', 'The Luxury', 'Born in the Water', 'Long Time Running', 'Bring It All Back', 'Three Pistols', 'Fight', 'On the Verge', 'Fiddler\'s Green', 'The Last of the Unplucked Gems', 'Ouch', 'Not Necessary', 'Montreal (Live)', 'Crack My Spine Like a Whip', 'Just as Well', 'Reformed Baptist Blues', 'Little Bones (Live)', 'She Didn\'t Know (Live)', 'Twist My Arm (Live)', 'Highway Girl (Live)', 'Cordelia (Live)', 'Trickle Down (Live)', 'The Luxury (Live)', 'Three Pistols (Live)', 'Fight (Live)', 'I\'ll Believe in You (Or I\'ll Be Leaving You Tonight) (Live)', 'New Orleans Is Sinking (Live)', 'On the Verge (Live)', 'Long Time Running (Live)', 'Blow at High Dough (Live)', 'All Canadian Surf Club (Live)', 'Cordelia (Alternate Version)', 'Bring It All Back (Demo)', 'Fiddler\'s Green (Alternate Version)', 'Fight (Alternate Version)', 'Born in the Water (Alternate Version)', 'Little Bones (Alternate Version)', 'If You Lived Here (Demo)', 'Angst on the Planks (Demo)', 'The Last of the Unplucked Gems (Alternate Version)'] },
  { num: '04', title: 'Phantom Power Box Set', year: '2023', releaseDate: 'November 3, 2023', type: 'Box Set', img: 'assets-optimized/box-sets/Phantom-Power-Box-Set.webp',
    gradient: 'linear-gradient(145deg, #1A001A 0%, #4A0050 50%, #0E000E 100%)',
    desc: '25th anniversary deluxe edition of "Phantom Power". Disc 1 is the remastered album plus five unreleased songs from the sessions: \'Bumblebee\', \'Insomniacs\', \'Songwriters Cabal\', \'Vegas Strip\', and \'Mystery\'. Disc 2 is Live at the Metropol, Pittsburgh, October 2, 1998. Disc 3 has \'Poets (Super Farmer Nano Baby Version)\' and six alternate mixes.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Poets', 'Something On', 'Save the Planet', 'Bobcaygeon', 'Thompson Girl', 'Membership', 'Fireworks', 'Vapour Trails', 'The Rules', 'Chagrin Falls', 'Escape Is at Hand for the Travellin\' Man', 'Emperor Penguin', 'Bumblebee', 'Insomniacs', 'Songwriters Cabal', 'Vegas Strip', 'Mystery', 'Save the Planet (Live)', 'Twist My Arm (Live)', 'Poets (Live)', 'Gift Shop (Live)', 'Bobcaygeon (Live)', 'Nautical Disaster (Live)', 'Ahead by a Century (Live)', 'The Luxury (Live)', 'Fireworks (Live)', 'Springtime in Vienna (Live)', 'Chagrin Falls (Live)', 'New Orleans Is Sinking (Live)', 'Grace, Too (Live)', 'Escape Is at Hand for the Travellin\' Man (Live)', 'At the Hundredth Meridian (Live)', 'Poets (Super Farmer Nano Baby Version)', 'Something On (Alternate Version)', 'Chagrin Falls (Alternate Version)', 'Fireworks (Alternate Version)', 'Thompson Girl (Alternate Version)', 'Escape Is at Hand for the Travellin\' Man (Alternate Version)', 'Bobcaygeon (Alternate Version)'] },
  { num: '05', title: 'Up to Here Box Set', year: '2024', releaseDate: 'November 8, 2024', type: 'Box Set', img: 'assets-optimized/box-sets/Up-to-Here-Box-Set.webp',
    gradient: 'linear-gradient(145deg, #002040 0%, #003D7A 50%, #001529 100%)',
    desc: '35th anniversary deluxe edition of "Up to Here". Disc 1 is the remastered album. Disc 2 is Live From the Misty Moon, Halifax, April 26, 1990, plus four unreleased studio tracks: \'She\'s Got What It Takes\', \'Get Back Again\', \'Rain, Hearts and Fire\', and \'Wait So Long\'. Disc 3 is "How We Got Here - The 1988 Demos". A Blu-ray has a Dolby Atmos mix and the Misty Moon concert film.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '', bestRank: null, singles: [],
    tracks: ['Blow at High Dough', 'I\'ll Believe in You (Or I\'ll Be Leaving You Tonight)', 'New Orleans Is Sinking', '38 Years Old', 'She Didn\'t Know', 'Boots or Hearts', 'Everytime You Go', 'When the Weight Comes Down', 'Trickle Down', 'Another Midnight', 'Opiated', 'Crack My Spine Like a Whip (Live)', 'She Didn\'t Know (Live)', 'Highway Girl (Live)', 'Just as Well (Live)', 'Boots or Hearts (Live)', 'Trickle Down (Live)', 'Get Back Again (Live)', 'Three Pistols (Live)', 'Fight (Live)', '38 Years Old (Live)', 'Blow at High Dough (Live)', 'I\'ll Believe in You (Or I\'ll Be Leaving You Tonight) (Live)', 'New Orleans Is Sinking (Live)', 'On the Verge (Live)', 'She\'s Got What It Takes', 'Get Back Again', 'Rain, Hearts and Fire', 'Wait So Long', 'Hailstone Hands of God (Demo)', 'When the Weight Comes Down (Demo)', 'I\'ll Believe in You (Or I\'ll Be Leaving You Tonight) (Demo)', 'New Orleans Is Sinking (Demo)', 'Rain, Hearts and Fire (Demo)', 'She Didn\'t Know (Demo)', 'Blow at High Dough (Demo)', 'Boots or Hearts (Demo)', 'Everytime You Go (Demo)', 'Just Another Midnight (Demo)'] },
];

const epAlbums = [
  { num: '01', title: 'The Tragically Hip', year: '1987', releaseDate: 'December 1987', type: 'EP', img: 'assets-optimized/eps/The-EP.webp',
    gradient: 'linear-gradient(145deg, #3D0000 0%, #720000 50%, #2A0000 100%)',
    desc: 'Self-titled debut EP - seven tracks on cassette, eight on CD. First national release January 1988. Produced by Red Rider guitarist Ken Greer for $5,000.',
    label: 'MCA Records', producer: 'Ken Greer (Red Rider)', chart: '', units: '', bestRank: null,
    singles: [
      { title: 'Small Town Bringdown', rank: 'Road No. 90' },
      { title: 'Highway Girl', rank: 'Road No. 60' },
      { title: 'Last American Exit', rank: 'Road No. 74' },
    ],
    tracks: ['Small Town Bringdown', 'Last American Exit', 'Killing Time', 'Evelyn', 'Cemetery Sideroad', 'I\'m a Werewolf, Baby', 'Highway Girl', 'All Canadian Surf Club'] },
  { num: '02', title: 'Saskadelphia', year: '2021', releaseDate: 'May 21, 2021', type: 'EP', img: 'assets-optimized/eps/Saskadelphia.webp',
    gradient: 'linear-gradient(145deg, #2A1500 0%, #5C3200 50%, #1A0D00 100%)',
    desc: 'Six previously unreleased tracks from the 1990 "Road Apples" recording sessions at Daniel Lanois\'s Kingsway Studio in New Orleans. First release since Gord Downie\'s passing in 2017. "Saskadelphia" was originally the working title of "Road Apples" before the label rejected it. Debuted at No. 2 in Canada and No. 66 on Billboard\'s US Top Current Albums chart.',
    label: 'Universal Music Canada', producer: 'Don Smith', chart: 'No. 2', units: '', bestRank: null, singles: [],
    tracks: ['Ouch', 'Not Necessary', 'Montreal (Live)', 'Crack My Spine Like a Whip', 'Just as Well', 'Reformed Baptist Blues'] },
];

const videoAlbums = [
  { num: '01', title: 'Heksenketel', year: '1993', releaseDate: '1993', type: 'Video', img: 'assets-optimized/video-albums/Heksenketel.webp',
    gradient: 'linear-gradient(145deg, #1A1A0A 0%, #3D3D1A 50%, #0F0F05 100%)',
    desc: 'Tour documentary following the band across Canada during the 1993 Another Roadside Attraction tour. The name is Dutch for "witch\'s cauldron" - the original working title for the tour. Primarily backstage and tour bus footage. Reissued on DVD/Blu-ray in the 2014 "Fully Completely" Super Deluxe Box Set.',
    label: 'MCA Records', producer: '', chart: '', units: 'Gold (Canada)', bestRank: null, singles: [], tracks: [] },
  { num: '02', title: 'That Night in Toronto', year: '2005', releaseDate: 'November 8, 2005', type: 'Video', img: 'assets-optimized/video-albums/That-Night-in-Toronto.webp',
    gradient: 'linear-gradient(145deg, #0A0A2A 0%, #1A1A5A 50%, #050518 100%)',
    desc: 'Full unedited concert film from the Air Canada Centre on November 26, 2004 during the In Between Evolution tour. Directed by Pierre and Francois Lamoureux. Filmed in HD with 5.1 surround. 18,000 in attendance, three encores. Also released as part of the "Hipeponymous" box set.',
    label: 'Universal Music Canada', producer: '', chart: '', units: '5x Platinum (Canada)', bestRank: null, singles: [],
    tracks: ['Vaccination Scar', 'Fully Completely', 'Grace, Too', 'Summer\'s Killing Us', 'Ahead by a Century', 'Silver Jet', 'As Makeshift as We Are', 'Courage (for Hugh MacLennan)', 'Bobcaygeon', 'Nautical Disaster', 'Gus: The Polar Bear from Central Park', 'Poets', 'At the Hundredth Meridian', 'It Can\'t Be Nashville Every Night', 'My Music at Work', 'New Orleans Is Sinking', 'Heaven Is a Better Place Today', 'It\'s a Good Life If You Don\'t Weaken', 'Little Bones', 'Gift Shop', 'Springtime in Vienna', 'Three Pistols', 'Boots or Hearts', 'Blow at High Dough'] },
  { num: '03', title: 'Bobcaygeon', year: '2012', releaseDate: 'November 19, 2012', type: 'Video', img: 'assets-optimized/video-albums/Bobcaygeon.webp',
    gradient: 'linear-gradient(145deg, #0A1A0A 0%, #1A3D1A 50%, #050F05 100%)',
    desc: 'Documentary film directed by Andy Keen chronicling the band\'s headline set at Big Music Fest in Bobcaygeon, Ontario on June 25, 2011 - 25,000 fans made the pilgrimage to the small town (pop. 2,500) that inspired one of their most beloved songs. The band doesn\'t take the stage until 49 minutes in.',
    junoAwards: ['Music DVD of the Year (2013)'],
    label: 'Universal Music Canada', producer: '', chart: '', units: 'Gold (Canada)', bestRank: null, singles: [], tracks: [] },
  { num: '04', title: 'Long Time Running', year: '2017', releaseDate: 'September 14, 2017', type: 'Video', img: 'assets-optimized/video-albums/Long-Time-Running.webp',
    gradient: 'linear-gradient(145deg, #1A0D00 0%, #3D2200 50%, #0F0700 100%)',
    desc: 'Feature documentary by Jennifer Baichwal and Nicholas de Pencier following the band during their final 2016 Man Machine Poem Tour after Gord Downie\'s terminal brain cancer diagnosis. Premiered at TIFF 2017, named First Runner-Up for the People\'s Choice Documentary Award. Originally aired on CTV.',
    label: 'Universal Music Canada', producer: '', chart: '', units: 'Platinum (Canada)', bestRank: null, singles: [], tracks: [] },
  { num: '05', title: 'A National Celebration', year: '2017', releaseDate: 'December 8, 2017', type: 'Video', img: 'assets-optimized/video-albums/A-National-Celebration.webp',
    gradient: 'linear-gradient(145deg, #2A0000 0%, #5A0A0A 50%, #1A0000 100%)',
    desc: 'The complete final concert - August 20, 2016, Rogers K-Rock Centre, Kingston, Ontario. Originally broadcast live by CBC to an estimated 11.7 million Canadians, roughly one-third of the country. All 30 songs presented with no overdubs or corrections. Directed by Dave Russell. Audio mixed by Rich Chycki, mastered by Bob Ludwig.',
    label: 'Universal Music Canada', producer: '', chart: '', units: 'Platinum (Canada)', bestRank: null, singles: [],
    tracks: ['Fifty-Mission Cap', 'Courage (for Hugh MacLennan)', 'Wheat Kings', 'At the Hundredth Meridian', 'In a World Possessed by the Human Mind', 'What Blue', 'Tired as Fuck', 'Machine', 'My Music at Work', 'Lake Fever', 'Toronto #4', 'Putting Down', 'Twist My Arm', 'Three Pistols', 'Fiddler\'s Green', 'Little Bones', 'Last of the Unplucked Gems', 'Something On', 'Poets', 'Bobcaygeon', 'Fireworks', 'New Orleans Is Sinking', 'Boots or Hearts', 'Blow at High Dough', 'Nautical Disaster', 'Scared', 'Grace, Too', 'Locked in the Trunk of a Car', 'Gift Shop', 'Ahead by a Century'] },
  { num: '06', title: 'No Dress Rehearsal', year: '2024', releaseDate: 'September 20, 2024', type: 'Video', img: 'assets-optimized/video-albums/No-Dress-Rehearsal.webp',
    gradient: 'linear-gradient(145deg, #0A0A1A 0%, #1A1A3D 50%, #05050F 100%)',
    desc: 'Four-part documentary series directed by Mike Downie, Gord\'s brother. Premiered at TIFF 2024 and streamed on Prime Video, becoming the most-watched Canadian documentary series on the platform. Features never-before-seen performances, unreleased music, and behind-the-scenes access spanning 40 years of the band. IMDb rating: 9.3/10.',
    label: 'Amazon MGM Studios / Banger Films', producer: 'Mike Downie, Sam Coyle, Scot McFadyen', chart: '', units: '', bestRank: null, singles: [], tracks: [] },
];

// Solo project discographies (from Complete Discography v6.0)
const soloProjects = {
  downie: {
    name: 'Gord Downie',
    role: 'Vocals / Lyrics - The Tragically Hip (1984-2017)',
    bio: 'Gord Downie pursued a solo career alongside The Hip beginning in 2001, releasing a series of records that drew on indie rock, Americana, folk, and spoken word. He released five solo albums during his lifetime, with four posthumous releases following his death from glioblastoma on October 17, 2017. His final completed project, "Secret Path" (2016), was a multimedia concept album about Chanie Wenjack and became a landmark in Canadian reconciliation.',
    albums: [
      { title: 'Coke Machine Glow', year: '2001', credit: 'Gordon Downie w/ The Goddamned Band', img: 'assets-optimized/solo-projects/Gord Downie/Coke-Machine-Glow.webp', notes: 'Solo debut. Folk/indie rock. Accompanied by poetry book of same name.', gradient: 'linear-gradient(145deg, #1A0A00 0%, #3D2200 50%, #0F0500 100%)',
        tracks: ['Starpainters','Vancouver Divorce','SF Song','Trick Rider','Canada Geese','Chancellor','The Never-Ending Present','Nothing But Heartache in Your Social Life','Blackflies','Lofty Pines','Boy Bruised By Butterfly Chase','Mystery','Elaborate','Yer Possessed','Every Irrelevance','Insomniacs of the World, Good Night'] },
      { title: 'Battle of the Nudes', year: '2003', credit: 'Gordon Downie w/ Country of Miracles', img: 'assets-optimized/solo-projects/Gord Downie/Battle-of-the-Nudes.webp', notes: 'Harder-edged follow-up. Features \'Christmastime in Toronto\'.', gradient: 'linear-gradient(145deg, #0D1A0D 0%, #1A3D1A 50%, #060F06 100%)',
        tracks: ['Into the Night','Figment','Christmastime in Toronto','Willow Logic','Pascal\'s Submarine','11th Fret','Who by Rote','Steeplechase','More Me Less You','We\'re Hardcore','Pillform No. 2','Pillform No. 1'] },
      { title: 'The Grand Bounce', year: '2010', credit: 'Gord Downie & the Country of Miracles', img: 'assets-optimized/solo-projects/Gord Downie/The-Grand-Bounce.webp', notes: 'Third solo effort. Backing band includes The Dinner Is Ruined.', gradient: 'linear-gradient(145deg, #1A1A0D 0%, #3D3D1A 50%, #0F0F06 100%)',
        tracks: ['The East Wind','Moon over Glenora','As a Mover','The Dance and Its Disappearance','The Hard Canadian','Gone','The Drowning Machine','Yellow Days','Night Is for Getting','Moonslow Yer Lashes','Retrace','Broadcast','Pinned'] },
      { title: 'And the Conquering Sun', year: '2014', credit: 'Gord Downie, The Sadies & The Conquering Sun', img: 'assets-optimized/solo-projects/Gord Downie/And-the-Conquering-Sun.webp', notes: 'Americana-tinged collaboration with The Sadies. 10 originals.', gradient: 'linear-gradient(145deg, #0D0D1A 0%, #1A1A3D 50%, #06060F 100%)',
        tracks: ['Crater','The Conquering Sun','Los Angeles Times','One Good Fast Job','It Didn\'t Start to Break My Heart Until This Afternoon','Budget Shoes','Demand Destruction','Devil Enough','I\'m Free, Disarray Me','Saved'] },
      { title: 'Secret Path', year: '2016', credit: 'Gord Downie', img: 'assets-optimized/solo-projects/Gord Downie/Secret-Path.webp', notes: 'Concept album about Chanie Wenjack. Graphic novel + animated CBC film.', gradient: 'linear-gradient(145deg, #1A0D0D 0%, #3D1A1A 50%, #0F0606 100%)',
        tracks: ['The Stranger','Swing Set','Seven Matches','I Will Not Be Struck','Son','Secret Path','Don\'t Let This Touch You','Haunt Them, Haunt Them, Haunt Them','The Only Place to Be','Here, Here and Here'] },
      { title: 'Introduce Yerself', year: '2017', credit: 'Gord Downie', img: 'assets-optimized/solo-projects/Gord Downie/Introduce-Yerself.webp', notes: 'Posthumous. First number one solo album. Double album released 10 days after his death.', gradient: 'linear-gradient(145deg, #0A1A0A 0%, #1A3D1A 50%, #050F05 100%)', posthumous: true,
        tracks: ['First Person','Wolf\'s Home','Bedtime','Introduce Yerself','Coco Chanel No.5','Ricky Please','Safe Is Dead','Spoon','A Natural','Faith Faith','My First Girlfriend','Yer Ashore','Love over Money','You Me and the B\'s','Snowflake','A Better End','Nancy','Thinking About Us','The Road','You Are the Bird','The Lake','Far Away and Blurred','The North'] },
      { title: 'Away Is Mine', year: '2020', credit: 'Gord Downie', img: 'assets-optimized/solo-projects/Gord Downie/Away-Is-Mine.webp', notes: 'Posthumous. Co-written with longtime collaborator Josh Finlayson.', gradient: 'linear-gradient(145deg, #0D1A1A 0%, #1A3D3D 50%, #060F0F 100%)', posthumous: true,
        tracks: ['Hotel Worth','Useless Nights','I Am Lost','About Blank','River Don\'t Care','The Least Impossible','Traffic Is Magic','Away Is Mine','No Solace','Untitled','Hotel Worth (Acoustic)','Useless Nights (Acoustic)','I Am Lost (Acoustic)','About Blank (Acoustic)','River Don\'t Care (Acoustic)','The Least Impossible (Acoustic)','Traffic Is Magic (Acoustic)','Away Is Mine (Acoustic)','No Solace (Acoustic)','Untitled (Acoustic)'] },
      { title: 'Lustre Parfait', year: '2023', credit: 'Gord Downie & Bob Rock', img: 'assets-optimized/solo-projects/Gord Downie/Lustre-Parfait.webp', notes: 'Posthumous. Sessions begun during Gord\'s lifetime with producer Bob Rock.', gradient: 'linear-gradient(145deg, #1A0D1A 0%, #3D1A3D 50%, #0F060F 100%)', posthumous: true,
        tracks: ['Greyboy Says','The Raven and the Red-Tailed Hawk','Lustre Parfait','The Moment Is a Wild Place','Something More','Camaro','The North Shore','Is There Nowhere','To Catch the Truth','Let Me Howl','HellBreaksLoose','The Safest Day of the Year','In the Field','There Goes the Sun'] },
      { title: 'Live at 6 O\'Clock', year: '2026', credit: 'Gord Downie, The Sadies & The Conquering Sun', img: 'assets-optimized/solo-projects/Gord Downie/Live-at-Six.webp', notes: 'Posthumous. 8 live tracks from 4 festival sets, 2014 summer tour. Arts & Crafts.', gradient: 'linear-gradient(145deg, #1A1A0D 0%, #3D3D1A 50%, #0F0F06 100%)', posthumous: true,
        tracks: ['If You Have Ghosts','So Sad About Us','It Didn\'t Start to Break My Heart Until This Afternoon','Grey Riders','Generation','Goodbye Johnny','Demand Destruction','I Got a Right'] },
    ]
  },
  baker: {
    name: 'Rob Baker',
    role: 'Lead Guitar - The Tragically Hip (1984-2017)',
    bio: 'Rob Baker formed Stripper\'s Union with Craig Northey (The Odds) after decades of accumulated instrumental ideas that needed a lyricist and vocalist. The partnership has produced three albums, all recorded at The Bathouse Recording Studio in Bath, Ontario.',
    albums: [
      { title: 'Stripper\'s Union Local 518', year: '2006', credit: 'Stripper\'s Union', img: 'assets-optimized/solo-projects/Robby Baker/Local-518.webp', notes: 'Debut. Recorded at The Bathouse. Top 10 rock radio hit \'Give Up and Go Away\'.', gradient: 'linear-gradient(145deg, #1A0A00 0%, #3D2200 50%, #0F0500 100%)',
        tracks: ['Shake It Off (Walkin\' with the King o\' Funk)','Full Flow Angry Boy','No Ones Watching','Bullet-Proof White Limo','Lost Lost Highway','Everybody Knows the Words','Give Up and Go Away','Local Bear','Horses and Trains (Harmonica Miner)','Nothing Can Bring You Back','Sweet and Low (2nd Last Temptation)','The Radio (Foggy Hill)','Wave After Wave'] },
      { title: 'The Deuce', year: '2011', credit: 'Stripper\'s Union', img: 'assets-optimized/solo-projects/Robby Baker/The-Deuce.webp', notes: 'Blend of blues, jazz, and country rock. Deluxe edition available.', gradient: 'linear-gradient(145deg, #0D1A0D 0%, #1A3D1A 50%, #060F06 100%)',
        tracks: ['Making Strange','When Your Beauty Fades','Only Lows (You\'ll Be Lonely)','High','I Give You Away','Nala','Burn the Bridge Down','Fade to Black','Whiteout','The Circle Is Small'] },
      { title: 'The Undertaking', year: '2021', credit: 'Stripper\'s Union', img: 'assets-optimized/solo-projects/Robby Baker/The-Undertaking.webp', notes: 'Double LP. Disc 1: Feb 5, Disc 2: Mar 12. Baker illustrated each song.', gradient: 'linear-gradient(145deg, #0D0D1A 0%, #1A1A3D 50%, #06060F 100%)',
        tracks: ['We Are the Underworld','Take the Edge Off','Traveller Traveller','The Enforcer','Dogstar','Invitation','Too Close to the Truth','I\'ll Find You in the Mountains','When I Come Back as a Dog','Into Your Arms (The End)','No Fear','Take It Back','No Rain Tonight','Permanent Damage','Damn Hallelujah','Way Down','Identity Thief','All Clear'] },
    ]
  },
  langlois: {
    name: 'Paul Langlois',
    role: 'Rhythm Guitar - The Tragically Hip (1986-2017)',
    bio: 'Paul Langlois released two solo albums before forming the Paul Langlois Band. His fourth and most recent album, "Smooth Rock Falls", was a surprise digital release in February 2026. All releases are on his own Ching Music label.',
    albums: [
      { title: 'Fix This Head', year: '2010', credit: 'Paul Langlois', img: 'assets-optimized/solo-projects/Paul Langlois/Fix-This-Head.webp', notes: 'Solo debut. Released on Ching Music, the label Langlois founded in 2005.', gradient: 'linear-gradient(145deg, #1A0A00 0%, #3D2200 50%, #0F0500 100%)',
        tracks: ['Broken Road','Fix This Head','Can\'t Wait Anymore','Confidences','Shattered Down','If I Were You','Cards','House I Fix','Homeless in Aspen','Things I Should Have Said'] },
      { title: 'Not Guilty', year: '2013', credit: 'Paul Langlois', img: 'assets-optimized/solo-projects/Paul Langlois/Not-Guilty.webp', notes: 'Second solo record. Ching Music.', gradient: 'linear-gradient(145deg, #0D1A0D 0%, #1A3D1A 50%, #060F06 100%)',
        tracks: ['Capital Punishment','Not Guilty','Everything We Were','Table\'s Been Set','Waiting on My Train','Retirement','Watching You','It\'s Dark','Leading Me Down','Common Ground'] },
      { title: 'Guess What', year: '2023', credit: 'Paul Langlois Band', img: 'assets-optimized/solo-projects/Paul Langlois/Guess-What.webp', notes: 'Thoughtful straight-up rock. Band: Greg Ball, Joe Carscallen, Matt Mulvihill, Billy Anglin.', gradient: 'linear-gradient(145deg, #0D0D1A 0%, #1A1A3D 50%, #06060F 100%)',
        tracks: ['It Matters to Me','Desperation Calling','Will to Fight','Been Waiting','The Face of Time','Don\'t Leave Me Brother','638 Main','I Feel Real Yo','Peels Is Sleep Backwards','Guess What'] },
      { title: 'Smooth Rock Falls', year: '2026', credit: 'Paul Langlois', img: 'assets-optimized/solo-projects/Paul Langlois/Smooth-Rock-Falls.webp', notes: 'Surprise release Feb 20, 2026. 10 tracks. Ching Music / Fontana North. Vinyl Apr 27.', gradient: 'linear-gradient(145deg, #1A1A0D 0%, #3D3D1A 50%, #0F0F06 100%)',
        tracks: ['Hardly Holding On','Wrapped in a Bow','Is This What You Want','How You Are?','Into the Night','No Problem in the Daylight','When the Fish Are Gone','Construin\'','There\'s Nothing Wrong','MorningGuyNightGuy'] },
    ]
  },
  sinclair: {
    name: 'Gord Sinclair',
    role: 'Bass Guitar / Backing Vocals - The Tragically Hip (1984-2017)',
    bio: 'The first surviving member of The Hip to release new music after Gord Downie\'s death, Gord Sinclair described himself as a "reluctant solo artist." "Taxi Dancers" (2020) was created while processing the loss of his lifelong friend and bandmate.',
    albums: [
      { title: 'Taxi Dancers', year: '2020', credit: 'Gord Sinclair', img: 'assets-optimized/solo-projects/Gord Sinclair/Taxi-Dancers.webp', notes: 'Solo debut. First new music from any member of The Hip since Gord\'s passing. Pheromone Recordings.', gradient: 'linear-gradient(145deg, #1A0A00 0%, #3D2200 50%, #0F0500 100%)',
        tracks: ['It\'s Already Too Late','Wonderful Way','In the Next Life','Forward March Fight','Your Comet Drowns Out the Star Filled Sky','Up and Over','Change of Heart','No Words','Never Coming Back','Take Me to the Moon'] },
      { title: 'In Continental Drift', year: '2023', credit: 'Gord Sinclair', img: 'assets-optimized/solo-projects/Gord Sinclair/In-Continental-Drift.webp', notes: 'Sophomore album. More confident vocal range. Pheromone / Cadence Music Group.', gradient: 'linear-gradient(145deg, #0D1A0D 0%, #1A3D1A 50%, #060F06 100%)',
        tracks: ['Gool Guy','Sometimes','It\'s Hard to Believe','Now That\'s Gone Too','Carole\'en','Change Your Mind','Over and Over Again','I\'m Getting By','All the Way'] },
    ]
  },
  fay: {
    name: 'Johnny Fay',
    role: 'Drums - The Tragically Hip (1984-2017)',
    bio: 'Johnny Fay\'s "Mercury Sea" EP is a significant departure from his three decades behind the kit with The Hip. A 6-track ambient and atmospheric work inspired by explorer Aleksander Doba\'s solo kayak crossings of the Atlantic Ocean. Mixed by Grammy-winning producer David Bottrill.',
    albums: [
      { title: 'Mercury Sea', year: '2025', credit: 'Johnny Fay', img: 'assets-optimized/solo-projects/Johnny Fay/Mercury-Sea.webp', notes: '6-track ambient EP. Released Jan 22, 2025. Mixed by David Bottrill.', gradient: 'linear-gradient(145deg, #0D0D1A 0%, #1A1A3D 50%, #06060F 100%)',
        tracks: ['Endurance (Aleksander Doba)','Twin Crossings','Glowstate','Nassau Cloud','Time Shift','Glittering'] },
    ]
  },
};

// Category configuration
const categoryData = {
  studio: studioAlbums,
  live: liveAlbums,
  compilations: compilationAlbums,
  boxsets: boxSetAlbums,
  eps: epAlbums,
  video: videoAlbums,
  top40: [],
  solo: [],
  lyrics: [],
  setlists: [],
  // Without this, home's #cat=myshows link fell back to Studio (fixed v4.6)
  myshows: [],
};

const categoryStats = {
  studio: [
    { num: '13', lbl: 'Studio Albums' },
    { num: '9', lbl: 'Canadian number ones' },
    { num: '1989', lbl: 'First Release' },
    { num: '2016', lbl: 'Final Album' },
  ],
  live: [
    { num: '9', lbl: 'Live Albums' },
    { num: '1997', lbl: 'First Release' },
    { num: '2026', lbl: 'Latest Release' },
    { num: '6', lbl: 'Vault Series' },
  ],
  compilations: [
    { num: '1', lbl: 'Compilation' },
    { num: '37', lbl: 'Tracks' },
    { num: '2005', lbl: 'Released' },
    { num: '150K', lbl: 'Fan Votes' },
  ],
  boxsets: [
    { num: '5', lbl: 'Box Sets' },
    { num: '2005', lbl: 'First Release' },
    { num: '2024', lbl: 'Latest Release' },
    { num: '4', lbl: 'Albums Revisited' },
  ],
  eps: [
    { num: '2', lbl: 'EPs' },
    { num: '1987', lbl: 'First Release' },
    { num: '2021', lbl: 'Latest Release' },
    { num: '14', lbl: 'Total Tracks' },
  ],
  video: [
    { num: '6', lbl: 'Video Releases' },
    { num: '1993', lbl: 'First Release' },
    { num: '2024', lbl: 'Latest Release' },
    { num: '11.7M', lbl: 'Final Broadcast' },
  ],
  top40: [
    { num: '40', lbl: 'Songs Ranked' },
    { num: '2025', lbl: 'Countdown Year' },
    { num: '13', lbl: 'Albums Featured' },
    { num: 'No. 1', lbl: 'Grace, Too' },
  ],
  solo: [
    { num: '5', lbl: 'Members' },
    { num: '19', lbl: 'Solo Releases' },
    { num: '2001', lbl: 'First Solo Album' },
    { num: '2026', lbl: 'Latest Release' },
  ],
  lyrics: [
    { num: '20', lbl: 'Albums Indexed' },
    { num: '188', lbl: 'Songs Searchable' },
    // Counted again from the lyrics once they load (updateLyricsCacheStatus)
    { num: '4,473', lbl: 'Different Words' },
    { num: '36,364', lbl: 'Words of Lyrics' },
  ],
  setlists: [
    { num: '1,364', lbl: 'Shows & Appearances' },
    { num: '307', lbl: 'Cities' },
    { num: '23', lbl: 'Tours & Events' },
    { num: '1985-2016', lbl: 'Years Active' },
  ],
  myshows: [
    { num: '-', lbl: 'Shows Attended' },
    { num: '-', lbl: 'Cities' },
    { num: '-', lbl: 'Venues' },
    { num: '-', lbl: 'Unique Songs' },
  ],
};

// Counts and years that can be worked out from the album lists above, so they stay right
// when a release is added (audit DATA-09). Rows from outside the lists (chart number ones,
// fan votes, viewers, the Vault series) are still typed by hand.
(function syncCategoryStats() {
  const set = (cat, lbl, val) => {
    const row = categoryStats[cat].find(r => r.lbl === lbl);
    if (row && isFinite(val)) row.num = String(val);
  };
  const years = list => list.map(a => +a.year).filter(Boolean);
  const first = list => Math.min(...years(list));
  const last = list => Math.max(...years(list));
  const trackCount = list => list.reduce((n, a) => n + (a.tracks || []).length, 0);
  const solo = Object.values(soloProjects).flatMap(m => m.albums || []);

  set('studio', 'Studio Albums', studioAlbums.length);
  set('studio', 'First Release', first(studioAlbums));
  set('studio', 'Final Album', last(studioAlbums));
  set('live', 'Live Albums', liveAlbums.length);
  set('live', 'First Release', first(liveAlbums));
  set('live', 'Latest Release', last(liveAlbums));
  set('compilations', 'Tracks', trackCount(compilationAlbums));
  set('compilations', 'Released', first(compilationAlbums));
  set('boxsets', 'Box Sets', boxSetAlbums.length);
  set('boxsets', 'First Release', first(boxSetAlbums));
  set('boxsets', 'Latest Release', last(boxSetAlbums));
  set('eps', 'EPs', epAlbums.length);
  set('eps', 'First Release', first(epAlbums));
  set('eps', 'Latest Release', last(epAlbums));
  set('eps', 'Total Tracks', trackCount(epAlbums));
  set('video', 'Video Releases', videoAlbums.length);
  set('video', 'First Release', first(videoAlbums));
  set('video', 'Latest Release', last(videoAlbums));
  set('top40', 'Songs Ranked', top40Songs.length);
  set('top40', 'Albums Featured', new Set(top40Songs.map(s => s.album)).size);
  set('solo', 'Members', Object.keys(soloProjects).length);
  set('solo', 'Solo Releases', solo.length);
  set('solo', 'First Solo Album', first(solo));
  set('solo', 'Latest Release', last(solo));
})();

// ─── Spotify URL Mapping ───
const spotifyAlbumURLs = {
  'Up to Here': 'https://open.spotify.com/album/4gmKiB0dtmPWjzbDM5N7Jv',
  'Road Apples': 'https://open.spotify.com/album/2QNTZHxK2b7QAHiKbZZHzz',
  'Fully Completely': 'https://open.spotify.com/album/60peDyBYVk0DWanN2GPxhO',
  'Day for Night': 'https://open.spotify.com/album/3qtWDY2yl7NGrpCYqxrUt6',
  'Trouble at the Henhouse': 'https://open.spotify.com/album/5mMBYPBUI6jHW40ASk1ekn',
  'Phantom Power': 'https://open.spotify.com/album/3HWQXn3dGZPSnIhVkvHIOz',
  'Music @ Work': 'https://open.spotify.com/album/33aItQcQU8wZdqj25tfnwP',
  'In Violet Light': 'https://open.spotify.com/album/6ELgeslYai1AYmzrehK2vn',
  'In Between Evolution': 'https://open.spotify.com/album/4gasnW501ssEcS9bX3UVel',
  'World Container': 'https://open.spotify.com/album/4EMDD5Pi0mPIHQB3sGPUW0',
  'We Are the Same': 'https://open.spotify.com/album/7mMiw4UfyLUXO500JB31ye',
  'Now for Plan A': 'https://open.spotify.com/album/58DjhjESh15Ms8pJu2yjUB',
  'Man Machine Poem': 'https://open.spotify.com/album/7n8zDZnmmoo7OZv3OkdR7u',
  'Live Between Us': 'https://open.spotify.com/album/4TDw74VAtcfQgE7Db59sqt',
  'Live at the Roxy': 'https://open.spotify.com/album/3FSeD7FOkS9u8tgy1xk8tB',
  'From the Vault: Vol. 1 - Halifax 1995': 'https://open.spotify.com/album/5W2ractcP5gBYBFF4XjUuu',
  'From the Vault: Vol. 2 - Austin 2002': 'https://open.spotify.com/album/1cuAGadCZ7eiygNMbOAUdl',
  'From the Vault: Vol. 3 - Hamilton 2007': 'https://open.spotify.com/album/1OvgkveMKDrtitpJLscIxs',
  'From the Vault: Vol. 4 - Brussels 1994': 'https://open.spotify.com/album/2Ckj5o0evvJE0oimf3Tvj4',
  'From the Vault: Vol. 5 - Los Angeles 2004': 'https://open.spotify.com/album/0Ef5LyxsEYepSROsnutNLz',
  'From the Vault: Vol. 6 - Cleveland 1996': 'https://open.spotify.com/album/2jfMAO4b28AFjEQJaRMvYy',
  'That Night in Toronto': 'https://open.spotify.com/album/2FI07Cg55A8xTuowS3uprb',
  'Yer Favourites': 'https://open.spotify.com/album/6tcv9H1TNubc9o0gy2eIAG',
  'Fully Completely Box Set': 'https://open.spotify.com/album/6dWzo61hYvRtiKDblfwU4C',
  'Road Apples Box Set': 'https://open.spotify.com/album/6DZzcs4OnSsyUWIWb3TnSA',
  'Phantom Power Box Set': 'https://open.spotify.com/album/1HSX49MRRoXiT8DCN2xTet',
  'Up to Here Box Set': 'https://open.spotify.com/album/5548ROx9ZxjJ2iXCq9DLI6',
  'The Tragically Hip': 'https://open.spotify.com/album/40agYF5r1Q9nra0qu8qPSs',
  'Saskadelphia': 'https://open.spotify.com/album/4K4TmKxqAJLQfsIuwb7per',
};

const spotifyTrackURLs = {
  'Blow at High Dough': 'https://open.spotify.com/track/08zO0p5o1AGXMk5E8cvzyS',
  'New Orleans Is Sinking': 'https://open.spotify.com/track/6v4pemwpkW7msCbBtSJf15',
  'Boots or Hearts': 'https://open.spotify.com/track/2vqyUC74BKI9gmA4NjQRa8',
  '38 Years Old': 'https://open.spotify.com/track/3LCJpRE769W1sWmrk2Ou5r',
  'Little Bones': 'https://open.spotify.com/track/2qK6fxHA2V8mCK9pHry3wa',
  'Three Pistols': 'https://open.spotify.com/track/41zSUQDwEsTjOvOChgVccy',
  'Twist My Arm': 'https://open.spotify.com/track/3D0uFvzbcAfSIjNvFPSfdN',
  'Locked in the Trunk of a Car': 'https://open.spotify.com/track/1Ptd8aU3TI2L3PY7HZR2i8',
  'Fifty-Mission Cap': 'https://open.spotify.com/track/4mYQqRAN5xTubTvZybrWFm',
  'Courage (for Hugh MacLennan)': 'https://open.spotify.com/track/1ffzAzDFSOvEbWTbC7aPLw',
  'At the Hundredth Meridian': 'https://open.spotify.com/track/7EZnlIl6ZqxX99VnryKo49',
  'Wheat Kings': 'https://open.spotify.com/track/53o05J0uSWOedPwN4Z0oyo',
  'The Wherewithal': 'https://open.spotify.com/track/41F5feawvwrQOcShqgcstl',
  'Grace, Too': 'https://open.spotify.com/track/0qC02cAOQmm4eJR4Kn9pcY',
  'Nautical Disaster': 'https://open.spotify.com/track/58Gi98Nvrjo7qVI1dHOqFD',
  'So Hard Done By': 'https://open.spotify.com/track/1sGaMnUDYtJ9NMeN7NGfoY',
  'Thugs': 'https://open.spotify.com/track/4QYenKdpsnMVJmngTPDptz',
  'Inevitability of Death': 'https://open.spotify.com/track/6AQ1Ym0wbcHrGjKAmTbTCJ',
  'Titanic Terrarium': 'https://open.spotify.com/track/5AdbdK5R4xHslewUMsnErS',
  'Ahead by a Century': 'https://open.spotify.com/track/2SVEOxPGB8Z8WikO4DppNA',
  'Springtime in Vienna': 'https://open.spotify.com/track/64A5u1BRzSGrw989vca6jQ',
  "Don't Wake Daddy": 'https://open.spotify.com/track/63FF86qMyWRqkXKoo5Amxy',
  'Poets': 'https://open.spotify.com/track/5NiRlNvtVHook7khw6QVDc',
  'Bobcaygeon': 'https://open.spotify.com/track/2oPzisApHGH3hbcu4C9UJS',
  'Fireworks': 'https://open.spotify.com/track/678vd8gSx8P7SCpV5cdnYq',
  'Tiger the Lion': 'https://open.spotify.com/track/2R8akKYXfsU21dpVXAv1Cl',
  'Membership': 'https://open.spotify.com/track/63W7SFkwGC1Y087M7dGCbt',
  'My Music at Work': 'https://open.spotify.com/track/1KId06mi7KWFeUkkfqXQ2N',
  'Lake Fever': 'https://open.spotify.com/track/5Isrc180mEzqfEGaank2zb',
  'Freak Turbulence': 'https://open.spotify.com/track/1o6iR0kF0dZ64DLQXwLGuZ',
  "It's a Good Life If You Don't Weaken": 'https://open.spotify.com/track/2rq1xsGCFXjdwJ85jdrfCW',
  'The Dark Canuck': 'https://open.spotify.com/track/0BgHJ2Ii2p0qeWsT9dxXa6',
  'Silver Jet': 'https://open.spotify.com/track/06vZUnfggFbZSVGJABrulr',
  'Vaccination Scar': 'https://open.spotify.com/track/0P3Slenp8BboMM0HjY5LiR',
  "Summer's Killing Us": 'https://open.spotify.com/track/2HVRcMwybV1VfTIbZj6g1K',
  'Gus: The Polar Bear from Central Park': 'https://open.spotify.com/track/5c3EnUqMBsMrDdTL6hlokU',
  'Yer Not the Ocean': 'https://open.spotify.com/track/3bwvCWEy9kalCrfrjrNJ7R',
  'In View': 'https://open.spotify.com/track/4CHDATvlEJBVLpbSVzdL7s',
  'The Lonely End of the Rink': 'https://open.spotify.com/track/6PMvUUYuE3rqOwx5RAB71x',
  'Love Is a First': 'https://open.spotify.com/track/0Vm9DRvfh0noVDbCm00AV4',
  'Coffee Girl': 'https://open.spotify.com/track/6kNbu9wrCEL3GEmlvG0nrs',
  'Frozen in My Tracks': 'https://open.spotify.com/track/38ucP6ALP5SUZwtahwm2c3',
  'At Transformation': 'https://open.spotify.com/track/1jd5VHZVF28bSW2zQ22teW',
  'Streets Ahead': 'https://open.spotify.com/track/6WaLpgvWv8Yt9PUmo7Schz',
  'The Lookahead': 'https://open.spotify.com/track/0MPRsNEJZtFLLiWJGCNuIP',
  'In a World Possessed by the Human Mind': 'https://open.spotify.com/track/45erEOdEX0ks9c1sNccFz1',
  'Tired as Fuck': 'https://open.spotify.com/track/4bdP1dEFVaxTnA07I5B7Os',
  'Small Town Bringdown': 'https://open.spotify.com/track/6WqlIL63V8PWihyfOhvZm1',
  'Highway Girl': 'https://open.spotify.com/track/5C3NwXV0A9O7xbyfjoPgA6',
  'Trickle Down': 'https://open.spotify.com/track/1heYgSEea12fGeXNFYuWXc',
  'Fiddler\'s Green': 'https://open.spotify.com/track/42HlPwjfrQxkmOGVkLDac9',
  'Gift Shop': 'https://open.spotify.com/track/4HoLiH7QU0jL1CkXaVwk5v',
  'Fully Completely': 'https://open.spotify.com/track/2BAz0bJiIG7iD6TngwtvbI',
  'Escape Is at Hand for the Travellin\' Man': 'https://open.spotify.com/track/69z3gqoQPKRuqQ7WiLtC3p',
  'Cordelia': 'https://open.spotify.com/track/4NdrEZXts7Nq4onexSarPD',
  'Long Time Running': 'https://open.spotify.com/track/7C6QeMxWgaPK68MFmlgO0X',
  'Flamenco': 'https://open.spotify.com/track/2au58er4qd6wO42lZVdRov',
  'Scared': 'https://open.spotify.com/track/3GuGAaOn1SQbggjKDtF7C4',
  'Pigeon Camera': 'https://open.spotify.com/track/1ctwf9EMDUseU7pyYcgDaR',
  'The Darkest One': 'https://open.spotify.com/track/5OCUz5Jsq27nGnj3rZAhIs',
  'Emperor Penguin': 'https://open.spotify.com/track/52PyLDWZmgeP1H06ltxgdK',
  'The Depression Suite': 'https://open.spotify.com/track/4pGgSf7Ym2UNN3dwlJYz3Q',
  'Looking for a Place to Happen': 'https://open.spotify.com/track/3Ff2LvxsYjB9Iga0FlU1Qs',
  'Greasy Jungle': 'https://open.spotify.com/track/09uQgQGFxvlBH0P2qKIYNp',
  'We Want to Be It': 'https://open.spotify.com/track/2zvv6IlyHsNNYpaDRWEaZU',
};

// Album IDs checked against Apple's catalogue (itunes.apple.com/lookup, Canadian store)
// on 2026-10-31 (v5.4.10, audit LINK-02). From the Vault Vol. 1 to 5 aren't on Apple
// Music in Canada or the US, so they have no button. Road Apples Box Set links to
// Apple's Road Apples (Deluxe), the closest digital edition (jD confirmed).
const appleMusicAlbumURLs = {
  'Up to Here': 'https://music.apple.com/ca/album/up-to-here/1440842642',
  'Road Apples': 'https://music.apple.com/ca/album/road-apples/1440845275',
  'Fully Completely': 'https://music.apple.com/ca/album/fully-completely/1469548485',
  'Day for Night': 'https://music.apple.com/ca/album/day-for-night/1440826552',
  'Trouble at the Henhouse': 'https://music.apple.com/ca/album/trouble-at-the-henhouse/1440855998',
  'Phantom Power': 'https://music.apple.com/ca/album/phantom-power/1440826990',
  'Music @ Work': 'https://music.apple.com/ca/album/music-work/1440829579',
  'In Violet Light': 'https://music.apple.com/ca/album/in-violet-light/1469546313',
  'In Between Evolution': 'https://music.apple.com/ca/album/in-between-evolution/1440828991',
  'World Container': 'https://music.apple.com/ca/album/world-container/1443560147',
  'We Are the Same': 'https://music.apple.com/ca/album/we-are-the-same/1440831279',
  'Now for Plan A': 'https://music.apple.com/ca/album/now-for-plan-a/1442445847',
  'Man Machine Poem': 'https://music.apple.com/ca/album/man-machine-poem/1444160103',
  'Live Between Us': 'https://music.apple.com/ca/album/live-between-us/1440844264',
  'Live at the Roxy': 'https://music.apple.com/ca/album/live-at-the-roxy/1621335855',
  'That Night in Toronto': 'https://music.apple.com/ca/album/that-night-in-toronto-live/1440776402',
  'Yer Favourites': 'https://music.apple.com/ca/album/yer-favourites/1440817057',
  'Fully Completely Box Set': 'https://music.apple.com/ca/album/fully-completely-deluxe-version/1422703267',
  'Up to Here Box Set': 'https://music.apple.com/ca/album/up-to-here-deluxe/1750989687',
  'Phantom Power Box Set': 'https://music.apple.com/ca/album/phantom-power-deluxe/1704043571',
  'The Tragically Hip': 'https://music.apple.com/ca/album/the-tragically-hip-ep/1440827504',
  'Saskadelphia': 'https://music.apple.com/ca/album/saskadelphia-ep/1566475818',
  'From the Vault: Vol. 6 - Cleveland 1996': 'https://music.apple.com/ca/album/live-from-the-vault-volume-6-the-odeon-cleveland/6766691195',
  'Road Apples Box Set': 'https://music.apple.com/ca/album/road-apples-deluxe/1585698841',
  'Live July 22 - August 20, 2016': 'https://music.apple.com/ca/album/live-july-22-august-20-2016/6766353779',
};

// Inject Spotify and Apple Music URLs into all album and single objects
Object.values(categoryData).flat().forEach(album => {
  album.spotifyAlbumURL = spotifyAlbumURLs[album.title] || null;
  album.appleMusicURL = appleMusicAlbumURLs[album.title] || null;
  if (album.singles) {
    album.singles.forEach(single => {
      single.spotifyTrackURL = spotifyTrackURLs[single.title] || null;
    });
  }
});

// ─── Live Play Count Data ───
// v5.4.10 (audit DATA-02): the flip cards show the same numbers as the song pages and
// Live Stats - setlist.fm after the October 2026 corrections, each song in a medley
// counted - read from data/song-index.json (the song pages' file, already precached).
const songIndexData = fetch('data/song-index.json').then(r => r.ok ? r.json() : null).catch(() => null);
let livePlayCountMap = null; // 'Album|||trackNo' and title key -> song stats
let livePlayMax = 1;
const livePlayTitleKey = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const livePlayCountsReady = songIndexData.then(idx => {
  livePlayCountMap = {};
  if (!idx) return;
  idx.songs.forEach(so => {
    const stats = {
      plays: so.p.length, opener: so.o || 0, encore: so.e || 0,
      first: so.p.length ? idx.shows[so.p[0]][1] : null,
      last: so.p.length ? idx.shows[so.p[so.p.length - 1]][1] : null,
    };
    livePlayMax = Math.max(livePlayMax, stats.plays);
    so.a.forEach(a => { livePlayCountMap[a[0] + '|||' + a[3]] = stats; });
    if (!livePlayCountMap[livePlayTitleKey(so.t)]) livePlayCountMap[livePlayTitleKey(so.t)] = stats;
  });
});

let currentCategory = 'studio';
let currentAlbums = studioAlbums;

// Build hipTracks array from all studio album tracks
const hipTracks = [];
studioAlbums.forEach(album => {
  if (!album.tracks) return;
  album.tracks.forEach(trackTitle => {
    hipTracks.push({
      title: trackTitle,
      album: album.title,
      spotifyTrackURL: spotifyTrackURLs[trackTitle] || null
    });
  });
});

// The old Spotify sign-in and in-page player were removed in v5.4.17 (audit CODE-02);
// clear what they could have left on a fan's device
try { localStorage.removeItem('spotify_code_verifier'); localStorage.removeItem('spotify_oauth_state'); } catch (e) { /* storage blocked */ }

// ─── STICKY STREAMING PREFERENCE ───
// Wrapped: with site data blocked, sessionStorage throws and album pop-ups never opened (audit DEV-01)
function getPreferredStream() { try { return sessionStorage.getItem('tth_preferred_stream') || ''; } catch (e) { return ''; } }
function setPreferredStream(service) { try { sessionStorage.setItem('tth_preferred_stream', service); } catch (e) { /* storage blocked */ } }
function applyStreamPreference(container) {
  if (!container) return;
  const pref = getPreferredStream();
  if (!pref) return;
  const links = container.querySelectorAll('.stream-link, .stream-btn');
  let preferred = null;
  links.forEach(el => {
    el.classList.remove('preferred');
    if (el.classList.contains('stream-link-' + pref) || el.classList.contains('stream-btn-' + pref)) {
      el.classList.add('preferred');
      preferred = el;
    }
  });
  if (preferred && preferred.parentElement) preferred.parentElement.prepend(preferred);
}
document.addEventListener('click', e => {
  const link = e.target.closest('.stream-link, .stream-btn');
  if (!link) return;
  const cls = [...link.classList].find(c => /^stream-(?:link|btn)-(?!hip)(apple|spotify|tidal|youtube|amazon)$/.test(c));
  if (cls) setPreferredStream(cls.replace(/^stream-(?:link|btn)-/, ''));
});

function getStreamURL(service, query) {
  const q = encodeURIComponent(query);
  const urls = {
    apple: `https://music.apple.com/search?term=${q}`,
    spotify: `https://open.spotify.com/search/${q}`,
    tidal: `https://tidal.com/search?q=${q}`,
    youtube: `https://music.youtube.com/search?q=${q}`,
    amazon: `https://music.amazon.com/search/${q}`
  };
  return urls[service] || '';
}
function buildTrackStreamPanel(trackTitle, albumTitle) {
  const searchQ = encodeURIComponent(trackTitle + ' The Tragically Hip');
  const spotifyURL = spotifyTrackURLs[trackTitle] || `https://open.spotify.com/search/${searchQ}`;
  return `<div class="track-stream-panel">
    <a href="https://music.apple.com/search?term=${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-apple">Apple Music</a>
    <a href="${spotifyURL}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-spotify">Spotify</a>
    <a href="https://tidal.com/search?q=${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-tidal">Tidal</a>
    <a href="https://music.youtube.com/search?q=${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-youtube">YouTube Music</a>
    <a href="https://music.amazon.com/search/${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-amazon">Amazon Music</a>
  </div>`;
}

function buildTrackFlipBack(albumTitle, trackTitle) {
  if (!livePlayCountMap) return '<div class="track-flip-no-data">Counting the live plays...</div>';
  const album = Object.values(categoryData).flat().find(a => a.title === albumTitle);
  const trackNo = album && Array.isArray(album.tracks) ? album.tracks.indexOf(trackTitle) + 1 : 0;
  const data = (trackNo && livePlayCountMap[albumTitle + '|||' + trackNo]) ||
    livePlayCountMap[livePlayTitleKey(trackTitle)] ||
    livePlayCountMap[livePlayTitleKey(trackTitle.replace(/\s*\([^)]*\)\s*$/, ''))];
  if (!data || !data.plays) {
    return '<div class="track-flip-no-data">No live plays on record for this one.</div>';
  }
  const plays = data.plays;
  const openerCount = data.opener;
  const encoreCount = data.encore;
  const fmt = d => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const firstPlayed = data.first ? fmt(data.first) : '-';
  const lastPlayed = data.last ? fmt(data.last) : '-';
  const sources = 'setlist.fm';
  const pct = Math.min(Math.round((plays / livePlayMax) * 100), 100);
  return `<div class="track-flip-stats">
    <div class="track-flip-stat"><span class="track-flip-stat-label">Times Played</span><span class="track-flip-stat-value gold">${plays.toLocaleString()}</span></div>
    <div class="track-flip-stat"><span class="track-flip-stat-label">As Opener</span><span class="track-flip-stat-value">${openerCount}</span></div>
    <div class="track-flip-stat"><span class="track-flip-stat-label">First Played</span><span class="track-flip-stat-value">${firstPlayed}</span></div>
    <div class="track-flip-stat"><span class="track-flip-stat-label">As Encore</span><span class="track-flip-stat-value">${encoreCount}</span></div>
    <div class="track-flip-stat"><span class="track-flip-stat-label">Last Played</span><span class="track-flip-stat-value">${lastPlayed}</span></div>
    <div class="track-flip-stat"><span class="track-flip-stat-label">Source</span><span class="track-flip-stat-value">${sources}</span></div>
    <div class="track-flip-freq-bar"><div class="track-flip-freq-fill" style="width:${pct}%"></div></div>
  </div>`;
}

function getTrackStreamURL(trackTitle) {
  const pref = getPreferredStream();
  if (pref) {
    if (pref === 'spotify' && spotifyTrackURLs[trackTitle]) return spotifyTrackURLs[trackTitle];
    return getStreamURL(pref, trackTitle + ' The Tragically Hip');
  }
  // No preference - return Spotify search as default
  const searchQ = encodeURIComponent(trackTitle + ' The Tragically Hip');
  return spotifyTrackURLs[trackTitle] || 'https://open.spotify.com/search/' + searchQ;
}

function initTrackFlip(container) {
  if (!container) return;
  container.querySelectorAll('.track-flip-container').forEach(flipContainer => {
    const inner = flipContainer.querySelector('.track-flip-inner');
    const front = flipContainer.querySelector('.track-flip-front');
    const back = flipContainer.querySelector('.track-flip-back');
    if (!inner || !front || !back) return;
    const openBtn = front.querySelector('.track-flip-open');
    const closeBtn = back.querySelector('.track-flip-close');
    const dataEl = back.querySelector('.track-flip-data');

    function flipOpen() {
      // Close other flipped cards first
      container.querySelectorAll('.track-flip-inner.flipped').forEach(other => {
        if (other !== inner) other.closest('.track-flip-container')._flipClose(false);
      });
      // Populate back face lazily on first flip
      if (!back.dataset.populated) {
        const albumTitle = front.dataset.album;
        const trackTitle = front.dataset.track;
        dataEl.innerHTML = buildTrackFlipBack(albumTitle, trackTitle);
        if (livePlayCountMap) back.dataset.populated = '1';
        else livePlayCountsReady.then(() => { dataEl.innerHTML = buildTrackFlipBack(albumTitle, trackTitle); back.dataset.populated = '1'; });
      }
      inner.classList.add('flipped');
      flipContainer.classList.add('is-flipped');
      // Only the face showing can be reached (audit A11Y-12); focus follows the flip
      front.inert = true;
      back.inert = false;
      openBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    }
    function flipClose(refocus) {
      inner.classList.remove('flipped');
      flipContainer.classList.remove('is-flipped');
      front.inert = false;
      back.inert = true;
      openBtn.setAttribute('aria-expanded', 'false');
      if (refocus) openBtn.focus();
    }
    flipContainer._flipClose = flipClose;

    front.addEventListener('click', e => {
      if (e.target.closest('.track-stream-icon')) return;
      e.preventDefault();
      flipOpen();
    });

    back.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      e.preventDefault();
      flipClose(true);
    });

    // Stream icon handler
    const streamIcon = front.querySelector('.track-stream-icon');
    if (streamIcon) {
      streamIcon.addEventListener('click', e => {
        e.stopPropagation();
        const trackName = front.querySelector('.track-name').textContent;
        const pref = getPreferredStream();
        if (pref) {
          const url = getTrackStreamURL(trackName);
          if (url) window.open(url, '_blank', 'noopener,noreferrer');
        } else {
          // No preference set - show stream panel inline below the track
          let panel = flipContainer.querySelector('.track-stream-panel');
          if (panel) {
            panel.classList.toggle('open');
          } else {
            const panelHTML = buildTrackStreamPanel(trackName, front.dataset.album);
            front.insertAdjacentHTML('afterend', panelHTML);
            panel = flipContainer.querySelector('.track-stream-panel');
            if (panel) { panel.classList.add('open'); panel.style.position = 'relative'; panel.style.zIndex = '2'; }
          }
        }
      });
    }
  });
}
// Mobile deep-link handler: try native app URI schemes on touch devices
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
if (isMobile) {
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.href;
    let nativeURI = null;

    // Spotify: open.spotify.com/track/ID -> spotify:track:ID
    const spotifyTrack = href.match(/open\.spotify\.com\/track\/([a-zA-Z0-9]+)/);
    if (spotifyTrack) nativeURI = 'spotify:track:' + spotifyTrack[1];

    // Spotify: open.spotify.com/album/ID -> spotify:album:ID
    const spotifyAlbum = href.match(/open\.spotify\.com\/album\/([a-zA-Z0-9]+)/);
    if (!nativeURI && spotifyAlbum) nativeURI = 'spotify:album:' + spotifyAlbum[1];

    // Spotify search -> spotify:search:query
    const spotifySearch = href.match(/open\.spotify\.com\/search\/(.+)/);
    if (!nativeURI && spotifySearch) nativeURI = 'spotify:search:' + decodeURIComponent(spotifySearch[1]);

    // Apple Music: use music:// scheme
    if (!nativeURI && href.includes('music.apple.com')) {
      nativeURI = href.replace('https://music.apple.com', 'music://music.apple.com');
    }

    if (nativeURI) {
      e.preventDefault();
      window.location.href = nativeURI;
      // Fallback to web URL if native app doesn't open within 1.5s
      setTimeout(function() { window.open(href, '_blank'); }, 1500);
    }
  });
}

function initTrackStreaming(container) {
  // Legacy function - streaming now handled via stream icon on flip cards
  // Kept as no-op for backwards compatibility with any remaining calls
  if (!container) return;
  initTrackFlip(container);
}

// Random Hip Song click handler
function getRandomTrackURL(pref, track) {
  const searchTerm = encodeURIComponent(track.title + ' The Tragically Hip');
  const urls = {
    spotify: track.spotifyTrackURL || `https://open.spotify.com/search/${searchTerm}`,
    apple: `https://music.apple.com/search?term=${searchTerm}`,
    tidal: `https://tidal.com/search?q=${searchTerm}`,
    youtube: `https://music.youtube.com/search?q=${searchTerm}`,
    amazon: `https://music.amazon.com/search/${searchTerm}`
  };
  return urls[pref] || '';
}
document.getElementById('randomSongBtn').addEventListener('click', () => {
  const track = hipTracks[Math.floor(Math.random() * hipTracks.length)];
  const pref = getPreferredStream();

  // If user has a preferred service, go directly to the song
  if (pref) {
    const url = getRandomTrackURL(pref, track);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
  }

  // No preference set - show the picker panel
  const searchTerm = encodeURIComponent(track.title + ' The Tragically Hip');
  const spotifyURL = track.spotifyTrackURL || `https://open.spotify.com/search/${searchTerm}`;
  document.getElementById('rspTrack').textContent = `'${track.title}'`;
  document.getElementById('rspAlbum').textContent = `from "${track.album}"`;
  document.getElementById('rspStreams').innerHTML = `
    <a href="https://music.apple.com/search?term=${searchTerm}" target="_blank" rel="noopener noreferrer" class="stream-btn stream-btn-apple">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.997 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.988c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v11.81c.01.14.017.28.026.42.05.776.137 1.546.44 2.275.54 1.297 1.478 2.215 2.78 2.763.46.19.94.3 1.44.37.37.05.74.08 1.11.1h12.96c.39-.02.78-.05 1.17-.1.72-.1 1.41-.3 2.04-.63 1.15-.6 1.97-1.5 2.46-2.71.2-.5.32-1.01.39-1.54.05-.37.08-.74.09-1.12V6.125z"/></svg>
      Apple Music</a>
    <a href="${spotifyURL}" target="_blank" rel="noopener noreferrer" class="stream-btn stream-btn-spotify">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><use href="#spotify-icon"/></svg>
      Spotify</a>
    <a href="https://music.amazon.com/search/${searchTerm}" target="_blank" rel="noopener noreferrer" class="stream-btn stream-btn-amazon">Amazon Music</a>
    <a href="https://tidal.com/search?q=${searchTerm}" target="_blank" rel="noopener noreferrer" class="stream-btn stream-btn-tidal">Tidal</a>
    <a href="https://music.youtube.com/search?q=${searchTerm}" target="_blank" rel="noopener noreferrer" class="stream-btn stream-btn-youtube">YouTube Music</a>`;
  applyStreamPreference(document.getElementById('rspStreams'));
  const rsp = document.getElementById('randomSongPage');
  rsp.classList.add('open');
  // Everything behind the pop-up goes quiet, including the sign-in bar and skip link
  // (audit A11Y-15), so Tab stays in the pop-up
  rspInerted = Array.prototype.filter.call(document.body.children, el => el !== rsp && !el.inert && el.tagName !== 'SCRIPT');
  rspInerted.forEach(el => { el.inert = true; });
  document.getElementById('rspTrack').focus();
});
let rspInerted = [];
function closeRandomSong() {
  const rsp = document.getElementById('randomSongPage');
  rsp.classList.remove('open');
  rspInerted.forEach(el => { el.inert = false; });
  rspInerted = [];
  document.getElementById('randomSongBtn').focus();
}
document.getElementById('randomSongBack').addEventListener('click', closeRandomSong);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('randomSongPage').classList.contains('open')) closeRandomSong();
});

// Songs #41-#169 from the TTHTop40 countdown (all songs that received votes)
const beyondTop40 = [
  { rank: 41, title: "Don't Wake Daddy", album: 'Trouble at the Henhouse', points: 265 },
  { rank: 42, title: 'The Dire Wolf', album: 'In Violet Light', points: 260 },
  { rank: 43, title: 'So Hard Done By', album: 'Day for Night', points: 255 },
  { rank: 44, title: 'Eldorado', album: 'Fully Completely', points: 248 },
  { rank: 45, title: 'Twist My Arm', album: 'Road Apples', points: 245 },
  { rank: 46, title: 'In View', album: 'World Container', points: 241 },
  { rank: 47, title: 'Thugs', album: 'Day for Night', points: 231 },
  { rank: 48, title: 'Opiated', album: 'Up to Here', points: 228 },
  { rank: 49, title: 'The Dark Canuck', album: 'In Violet Light', points: 226 },
  { rank: 50, title: 'Are We Family', album: 'In Between Evolution', points: 226 },
  { rank: 51, title: 'Another Midnight', album: 'Up to Here', points: 225 },
  { rank: 52, title: "It Can't Be Nashville Every Night", album: 'In Between Evolution', points: 222 },
  { rank: 53, title: 'Coffee Girl', album: 'We Are the Same', points: 220 },
  { rank: 54, title: 'Chagrin Falls', album: 'Phantom Power', points: 217 },
  { rank: 55, title: 'Yawning or Snarling', album: 'Day for Night', points: 212 },
  { rank: 56, title: 'Now for Plan A', album: 'Now for Plan A', points: 212 },
  { rank: 57, title: 'An Inch an Hour', album: 'Day for Night', points: 202 },
  { rank: 58, title: 'Tired as Fuck', album: 'Man Machine Poem', points: 201 },
  { rank: 59, title: 'Get Back Again', album: 'Up to Here', points: 200 },
  { rank: 60, title: 'Highway Girl', album: 'The Tragically Hip', points: 197 },
  { rank: 61, title: 'Something On', album: 'Phantom Power', points: 190 },
  { rank: 62, title: 'A Beautiful Thing', album: 'In Violet Light', points: 189 },
  { rank: 63, title: 'Stay', album: 'Music @ Work', points: 184 },
  { rank: 64, title: 'Inevitability of Death', album: 'Day for Night', points: 178 },
  { rank: 65, title: 'Tiger the Lion', album: 'Music @ Work', points: 175 },
  { rank: 66, title: 'Vaccination Scar', album: 'In Between Evolution', points: 169 },
  { rank: 67, title: 'The Luxury', album: 'Road Apples', points: 169 },
  { rank: 68, title: 'Fight', album: 'Road Apples', points: 166 },
  { rank: 69, title: 'The Last of the Unplucked Gems', album: 'Road Apples', points: 163 },
  { rank: 70, title: "I'll Believe in You (Or I'll Be Leaving You Tonight)", album: 'Up to Here', points: 162 },
  { rank: 71, title: 'About This Map', album: 'Now for Plan A', points: 153 },
  { rank: 72, title: 'Vapour Trails', album: 'Phantom Power', points: 151 },
  { rank: 73, title: 'Morning Moon', album: 'We Are the Same', points: 151 },
  { rank: 74, title: 'Last American Exit', album: 'The Tragically Hip', points: 151 },
  { rank: 75, title: 'The Lonely End of the Rink', album: 'World Container', points: 150 },
  { rank: 76, title: '700 Ft. Ceiling', album: 'Trouble at the Henhouse', points: 146 },
  { rank: 77, title: 'Leave', album: 'In Violet Light', points: 136 },
  { rank: 78, title: 'Fire in the Hole', album: 'Day for Night', points: 135 },
  { rank: 79, title: 'Thompson Girl', album: 'Phantom Power', points: 134 },
  { rank: 80, title: 'Machine', album: 'Man Machine Poem', points: 134 },
  { rank: 81, title: 'Bring It All Back', album: 'Road Apples', points: 132 },
  { rank: 82, title: 'Apartment Song', album: 'Trouble at the Henhouse', points: 130 },
  { rank: 83, title: 'Silver Jet', album: 'In Violet Light', points: 126 },
  { rank: 84, title: 'Sherpa', album: 'Trouble at the Henhouse', points: 125 },
  { rank: 85, title: 'No Threat', album: 'Yer Favourites', points: 121 },
  { rank: 86, title: 'Daredevil', album: 'Day for Night', points: 121 },
  { rank: 87, title: 'Throwing Off Glass', album: 'In Violet Light', points: 120 },
  { rank: 88, title: 'Goodnight Attawapiskat', album: 'Now for Plan A', points: 120 },
  { rank: 89, title: 'World Container', album: 'World Container', points: 119 },
  { rank: 90, title: 'Small Town Bringdown', album: 'The Tragically Hip', points: 119 },
  { rank: 91, title: 'On the Verge', album: 'Road Apples', points: 119 },
  { rank: 92, title: 'Lionized', album: 'Fully Completely', points: 118 },
  { rank: 93, title: 'When the Weight Comes Down', album: 'Up to Here', points: 116 },
  { rank: 94, title: 'Everytime You Go', album: 'Up to Here', points: 116 },
  { rank: 95, title: 'Heaven Is a Better Place Today', album: 'In Between Evolution', points: 106 },
  { rank: 96, title: 'All Canadian Surf Club', album: 'The Tragically Hip', points: 97 },
  { rank: 97, title: 'Membership', album: 'Phantom Power', points: 96 },
  { rank: 98, title: 'Born in the Water', album: 'Road Apples', points: 96 },
  { rank: 99, title: 'As I Wind Down the Pines', album: 'Music @ Work', points: 94 },
  { rank: 100, title: 'The Last Recluse', album: 'We Are the Same', points: 93 },
  { rank: 101, title: 'The Bear', album: 'Music @ Work', points: 93 },
  { rank: 102, title: 'In Sarnia', album: 'Man Machine Poem', points: 93 },
  { rank: 103, title: 'Family Band', album: 'World Container', points: 93 },
  { rank: 104, title: 'As Makeshift As We Are', album: 'In Between Evolution', points: 92 },
  { rank: 105, title: "She Didn't Know", album: 'Up to Here', points: 91 },
  { rank: 106, title: 'Man Machine Poem', album: 'Now for Plan A', points: 90 },
  { rank: 107, title: "Butts Wigglin'", album: 'Trouble at the Henhouse', points: 89 },
  { rank: 108, title: 'Country Day', album: 'We Are the Same', points: 84 },
  { rank: 109, title: 'If New Orleans Is Beat', album: 'In Between Evolution', points: 82 },
  { rank: 110, title: 'Goodnight Josephine', album: 'In Between Evolution', points: 82 },
  { rank: 111, title: "The Kids Don't Get It", album: 'World Container', points: 80 },
  { rank: 112, title: 'Cemetery Sideroad', album: 'The Tragically Hip', points: 79 },
  { rank: 113, title: 'The Lookahead', album: 'Now for Plan A', points: 77 },
  { rank: 114, title: 'Toronto #4', album: 'Music @ Work', points: 71 },
  { rank: 115, title: 'Fly', album: 'World Container', points: 71 },
  { rank: 116, title: 'The Completists', album: 'Music @ Work', points: 66 },
  { rank: 117, title: 'Are You Ready', album: 'In Violet Light', points: 64 },
  { rank: 118, title: 'All Tore Up', album: 'In Violet Light', points: 63 },
  { rank: 119, title: 'The Bastard', album: 'Music @ Work', points: 62 },
  { rank: 120, title: "Summer's Killing Us", album: 'In Between Evolution', points: 60 },
  { rank: 121, title: 'Now the Struggle Has a Name', album: 'We Are the Same', points: 60 },
  { rank: 122, title: 'The New Maybe', album: 'Yer Favourites', points: 59 },
  { rank: 123, title: 'Radio Show', album: 'Fully Completely', points: 54 },
  { rank: 124, title: 'Freak Turbulence', album: 'Music @ Work', points: 54 },
  { rank: 125, title: 'Use It Up', album: 'In Violet Light', points: 53 },
  { rank: 126, title: 'The Rules', album: 'Phantom Power', points: 53 },
  { rank: 127, title: 'Done and Done', album: 'Now for Plan A', points: 53 },
  { rank: 128, title: 'Sharks', album: 'Music @ Work', points: 52 },
  { rank: 129, title: 'Put It Off', album: 'Trouble at the Henhouse', points: 52 },
  { rank: 130, title: 'Trickle Down', album: 'Up to Here', points: 50 },
  { rank: 131, title: 'Songwriters Cabal', album: 'Phantom Power', points: 50 },
  { rank: 132, title: 'Ocean Next', album: 'Man Machine Poem', points: 49 },
  { rank: 133, title: 'Titanic Terrarium', album: 'Day for Night', points: 48 },
  { rank: 134, title: 'Luv (sic)', album: 'World Container', points: 46 },
  { rank: 135, title: 'What Blue', album: 'Man Machine Poem', points: 45 },
  { rank: 136, title: 'Save the Planet', album: 'Phantom Power', points: 45 },
  { rank: 137, title: 'Emergency', album: 'Day for Night', points: 45 },
  { rank: 138, title: 'Bumblebee', album: 'Phantom Power', points: 44 },
  { rank: 139, title: 'The Wherewithal', album: 'Fully Completely', points: 43 },
  { rank: 140, title: "I'm a Werewolf, Baby", album: 'The Tragically Hip', points: 43 },
  { rank: 141, title: 'Evelyn', album: 'The Tragically Hip', points: 43 },
  { rank: 142, title: "Let's Stay Engaged", album: 'Trouble at the Henhouse', points: 39 },
  { rank: 143, title: 'Putting Down', album: 'Music @ Work', points: 38 },
  { rank: 144, title: "Last Night I Dreamed You Didn't Love Me", album: 'World Container', points: 36 },
  { rank: 145, title: 'Love Is a First', album: 'We Are the Same', points: 34 },
  { rank: 146, title: 'Queen of the Furrows', album: 'We Are the Same', points: 33 },
  { rank: 147, title: 'Insomniacs', album: 'Phantom Power', points: 31 },
  { rank: 148, title: 'Here, in the Dark', album: 'Man Machine Poem', points: 31 },
  { rank: 149, title: 'Killing Time', album: 'The Tragically Hip', points: 30 },
  { rank: 150, title: 'Pretend', album: 'World Container', points: 29 },
  { rank: 151, title: 'You\'re Everywhere', album: 'In Between Evolution', points: 28 },
  { rank: 152, title: 'The Modern Spirit', album: 'Now for Plan A', points: 27 },
  { rank: 153, title: 'Mean Streak', album: 'In Between Evolution', points: 26 },
  { rank: 154, title: "We'll Go, Too", album: 'Fully Completely', points: 23 },
  { rank: 155, title: 'The Drop-Off', album: 'World Container', points: 23 },
  { rank: 156, title: 'Impossibilium', album: 'Day for Night', points: 20 },
  { rank: 157, title: 'Skeleton Park', album: 'We Are the Same', points: 19 },
  { rank: 158, title: 'Man', album: 'Man Machine Poem', points: 19 },
  { rank: 159, title: 'The Heart of the Melt', album: 'In Between Evolution', points: 17 },
  { rank: 160, title: 'Hot Mic', album: 'Man Machine Poem', points: 17 },
  { rank: 161, title: 'Speed River', album: 'We Are the Same', points: 16 },
  { rank: 162, title: 'Honey, Please', album: 'We Are the Same', points: 15 },
  { rank: 163, title: 'Mystery', album: 'Phantom Power', points: 14 },
  { rank: 164, title: 'Train Overnight', album: 'Music @ Work', points: 12 },
  { rank: 165, title: 'The Exact Feeling', album: 'We Are the Same', points: 9 },
  { rank: 166, title: 'One Night in Copenhagen', album: 'In Between Evolution', points: 8 },
  { rank: 167, title: 'Frozen in My Tracks', album: 'We Are the Same', points: 6 },
  { rank: 168, title: 'Vegas Strip', album: 'Phantom Power', points: 4 },
  { rank: 169, title: 'Poets (Super Farmer Nano Baby Version)', album: 'Phantom Power (Deluxe)', points: 4 },
];

// Build TTH Top 40 lookup map: track title → rank (includes ALL 169 voted songs)
const allVotedSongs = [...top40Songs, ...beyondTop40];
const top40Ranks = new Map();
allVotedSongs.forEach(s => top40Ranks.set(s.title, s.rank));

// Build sets of single titles per album for dot markers
function getSingleTitles(album) {
  if (!album.singles || !album.singles.length) return new Set();
  return new Set(album.singles.map(s => s.title));
}

function rankClass(rankStr) {
  if (rankStr === 'Unranked') return 'unranked';
  if (rankStr.startsWith('Road')) return 'road';
  const n = parseInt(rankStr.replace('Top 40 No. ',''));
  if (n <= 10) return 't10';
  return 't40';
}

// ─── Attended Shows (I Was There) - backed by TTHMember gate ───
const attendedShows = {
  has(id) { return window.TTHMember ? window.TTHMember.hasShow(id) : false; },
  async toggle(id) {
    if (!window.TTHMember) return false;
    // A failed save puts the show back and the gate tells the fan (audit REL-04)
    try { return await window.TTHMember.toggleShow(id); }
    catch (e) { return this.has(id); }
  },
  getAll() {
    if (!window.TTHMember) return [];
    const s = window.TTHMember.getSession();
    return s ? s.attendedShows.slice() : [];
  },
  count() { return this.getAll().length; }
};

async function renderMyShows() {
  const data = await loadSetlistData();
  const statsEl = document.getElementById('myShowsStats');
  const listEl = document.getElementById('myShowsList');
  const emptyEl = document.getElementById('myShowsEmpty');
  const memberHeaderEl = document.getElementById('myShowsMemberHeader');

  // Personalized header for the unlocked member
  if (memberHeaderEl) {
    const session = (window.TTHMember && window.TTHMember.getSession) ? window.TTHMember.getSession() : null;
    if (session && (session.firstName || session.memberNumber)) {
      // The number stays off screen until asked for, so a screenshot never shows it (audit SEC-12)
      memberHeaderEl.textContent = session.firstName ? `Yer Shows, ${session.firstName} ` : 'Yer Shows ';
      const num = document.createElement('span');
      num.textContent = `(No. ${session.memberNumber}) `;
      num.hidden = true;
      const numBtn = document.createElement('button');
      numBtn.type = 'button';
      numBtn.textContent = 'Show my number';
      numBtn.setAttribute('aria-expanded', 'false');
      numBtn.style.cssText = 'background:none;border:none;padding:4px 0;min-height:24px;color:var(--muted);font-family:Poppins,sans-serif;font-size:0.8rem;cursor:pointer;text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px;';
      numBtn.addEventListener('click', () => {
        num.hidden = !num.hidden;
        numBtn.textContent = num.hidden ? 'Show my number' : 'Hide my number';
        numBtn.setAttribute('aria-expanded', String(!num.hidden));
      });
      if (session.memberNumber && !session.guest) memberHeaderEl.append(num, numBtn);
      memberHeaderEl.style.display = '';
    } else {
      memberHeaderEl.textContent = '';
      memberHeaderEl.style.display = 'none';
    }
  }

  const ids = attendedShows.getAll();
  if (!ids.length || !data) {
    statsEl.innerHTML = '';
    listEl.innerHTML = '';
    emptyEl.style.display = '';
    return;
  }
  emptyEl.style.display = 'none';

  // Update stats row with live data
  function updateStatsRow(showCount, cityCount, venueCount, songCount) {
    document.getElementById('statNum1').textContent = showCount;
    document.getElementById('statNum2').textContent = cityCount;
    document.getElementById('statNum3').textContent = venueCount;
    document.getElementById('statNum4').textContent = songCount;
  }

  // Find matching setlists
  const idSet = new Set(ids);
  const shows = data.setlists.filter(s => idSet.has(s.id));

  // Sort chronologically (oldest first)
  shows.sort((a, b) => {
    const [ad, am, ay] = a.date.split('-');
    const [bd, bm, by] = b.date.split('-');
    return (ay + am + ad).localeCompare(by + bm + bd);
  });

  // Calculate stats
  // A city is name + state + country: London, Ontario and London, England are two (audit DATA-10)
  const cities = new Set(shows.filter(s => s.city).map(s => [s.city, s.state, s.country].join('|')));
  const venues = new Set(shows.map(s => s.venue).filter(Boolean));
  const years = new Set(shows.map(s => s.date.split('-')[2]));
  const tours = new Set(shows.map(s => s.tour).filter(Boolean));
  let totalSongs = 0;
  const songCounts = {};
  shows.forEach(s => {
    s.songs.forEach(sg => {
      if (!sg.tape) {
        totalSongs++;
        songCounts[sg.name] = (songCounts[sg.name] || 0) + 1;
      }
    });
  });
  const uniqueSongs = Object.keys(songCounts).length;
  const topSong = Object.entries(songCounts).sort((a, b) => b[1] - a[1])[0];

  // Update header stats row
  updateStatsRow(shows.length, cities.size, venues.size, uniqueSongs);

  // Render stats
  statsEl.innerHTML = `
    <div class="profile-stat-card"><span class="profile-stat-num">${shows.length}</span><span class="profile-stat-label">Shows</span></div>
    <div class="profile-stat-card"><span class="profile-stat-num">${cities.size}</span><span class="profile-stat-label">Cities</span></div>
    <div class="profile-stat-card"><span class="profile-stat-num">${venues.size}</span><span class="profile-stat-label">Venues</span></div>
    <div class="profile-stat-card"><span class="profile-stat-num">${years.size}</span><span class="profile-stat-label">Years</span></div>
    <div class="profile-stat-card"><span class="profile-stat-num">${uniqueSongs}</span><span class="profile-stat-label">Unique Songs</span></div>
    <div class="profile-stat-card"><span class="profile-stat-num">${tours.size}</span><span class="profile-stat-label">Tours</span></div>
  `;

  // Render show list
  let html = '';
  if (topSong) {
    html += `<div style="text-align:center;margin-bottom:20px;font-size:0.78rem;color:var(--muted);">Most heard song: <span style="color:var(--text);font-weight:700;">${escapeHtml(topSong[0])}</span> (${topSong[1]}x)</div>`;
  }
  if (shows.length > 0) {
    const first = shows[0];
    const last = shows[shows.length - 1];
    html += `<div style="text-align:center;margin-bottom:20px;font-size:0.72rem;color:var(--muted2);">First show: ${formatSetlistDate(first.date)} at ${escapeHtml(first.venue)} &middot; Most recent: ${formatSetlistDate(last.date)} at ${escapeHtml(last.venue)}</div>`;
  }

  shows.slice().reverse().forEach(s => {
    const location = [s.city, s.state, s.country].filter(Boolean).join(', ');
    let songsHtml = '';
    let currentSet = '';
    s.songs.forEach(sg => {
      if (sg.set !== currentSet) {
        currentSet = sg.set;
        if (currentSet !== 'Main Set') {
          songsHtml += `<span class="encore-label">${escapeHtml((window.tthSetLabel ? window.tthSetLabel(currentSet) : currentSet))}</span>`;
        }
      }
      const coverNote = sg.cover ? ` <span class="song-cover">(${escapeHtml(sg.cover)} cover)</span>` : '';
      songsHtml += `<span class="song-name">${escapeHtml(sg.name)}</span>${coverNote} &middot; `;
    });
    songsHtml = songsHtml.replace(/ &middot; $/, '');

    html += `
      <div class="setlist-card attended">
        <div class="setlist-card-header">
          <span class="setlist-date">${formatSetlistDate(s.date)}</span>
          <span class="setlist-city">${escapeHtml(location)}</span>
        </div>
        <div class="setlist-venue">${escapeHtml(s.venue || 'Unknown venue')}</div>
        ${s.tour ? `<span class="setlist-tour">${escapeHtml(s.tour)}</span>` : ''}
        ${s.dateNote ? `<div class="date-note" title="${escapeHtml(s.dateNote)}">Date unconfirmed</div>` : ''}
        <div class="setlist-songs">${songsHtml}</div>
        <div class="setlist-card-footer">
          <button class="iwt-btn active" data-show-id="${escapeHtml(s.id)}">I Was There ✓</button>
          ${httpsOnly(s.url) ? `<a href="${escapeHtml(httpsOnly(s.url))}" target="_blank" rel="noopener noreferrer" class="setlist-link">View on setlist.fm</a>` : ''}
        </div>
      </div>`;
  });
  listEl.innerHTML = html;

  // Wire up remove buttons in My Shows view
  listEl.querySelectorAll('.iwt-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      await attendedShows.toggle(btn.dataset.showId);
      renderMyShows();
    });
  });
}

// ─── Setlist Explorer ───
let setlistData = null;
let setlistInitialized = false;
let showVideosMap = {}; // showId -> [video refs]; populated lazily alongside setlist data
let setlistPromise = null; // the download in progress, shared by every caller

// Every part of the page that needs the setlists shares one download (audit PERF-02:
// the 2 MB file used to be fetched and read twice when two callers asked at once).
// A failed load clears the shared copy so the next ask tries again.
function loadSetlistData() {
  if (setlistData) return Promise.resolve(setlistData);
  if (!setlistPromise) setlistPromise = (async () => {
    try {
      // Fetch both in parallel; show-videos is non-fatal if it fails
      const [resp, svResp] = await Promise.all([
        fetch('data/setlists.min.json'),
        fetch('data/show-videos.json').catch(() => null),
      ]);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      (data.setlists || []).forEach(s => { s.tour = window.tthAlbumCase(s.tour); });
      if (svResp && svResp.ok) {
        try {
          const svData = await svResp.json();
          if (svData && svData.byShow) showVideosMap = svData.byShow;
        } catch (_) { /* hide silently */ }
      }
      setlistData = data;
      return setlistData;
    } catch (e) {
      console.error('Failed to load setlist data:', e);
      setlistPromise = null;
      return null;
    }
  })();
  return setlistPromise;
}

function formatSetlistDate(dateStr) {
  // dd-MM-yyyy -> readable
  const [d, m, y] = dateStr.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(m) - 1]} ${parseInt(d)}, ${y}`;
}

function getSetlistYear(dateStr) {
  return dateStr.split('-')[2];
}

async function initSetlistExplorer() {
  if (setlistInitialized) return;
  setlistInitialized = true;

  const data = await loadSetlistData();
  if (!data) {
    const failEl = document.getElementById('setlistEmpty');
    failEl.textContent = "Couldn't load the setlist data. Check yer connection and refresh.";
    failEl.style.minHeight = '0'; // the loading space (audit PERF-02) isn't needed for one line
    return;
  }

  const emptyEl = document.getElementById('setlistEmpty');
  emptyEl.style.display = 'none';

  const allSetlists = data.setlists;
  const withSongs = allSetlists.filter(s => s.songs.length > 0);

  // Build filter options
  const years = [...new Set(allSetlists.map(s => getSetlistYear(s.date)))].sort().reverse();
  const tours = [...new Set(allSetlists.map(s => s.tour).filter(Boolean))].sort();
  const cities = [...new Set(allSetlists.map(s => s.city).filter(Boolean))].sort();

  const yearSelect = document.getElementById('setlistYear');
  years.forEach(y => { const o = document.createElement('option'); o.value = y; o.textContent = y; yearSelect.appendChild(o); });

  const tourSelect = document.getElementById('setlistTour');
  tours.forEach(t => { const o = document.createElement('option'); o.value = t; o.textContent = t; tourSelect.appendChild(o); });

  const citySelect = document.getElementById('setlistCity');
  cities.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; citySelect.appendChild(o); });

  let currentPage = 1;
  const perPage = 20;
  let showOnlyAttended = false;

  // Wire up "I Was There" filter toggle
  const iwtToggle = document.getElementById('myShowsToggle');
  iwtToggle.addEventListener('click', () => {
    showOnlyAttended = !showOnlyAttended;
    iwtToggle.classList.toggle('active', showOnlyAttended);
    iwtToggle.setAttribute('aria-pressed', showOnlyAttended);
    currentPage = 1;
    render();
  });

  // What the search box looks at for one show: venue, city, state, tour, songs and the date
  // (1996-07-27, "July 27, 1996" and 27/07/1996). Folded once per show, so typing stays quick.
  const haystackCache = new Map();
  function setlistHaystack(s) {
    let h = haystackCache.get(s.id);
    if (h === undefined) {
      h = window.tthFold([s.venue, s.city, s.state, s.tour, ...s.songs.map(sg => sg.name), ...window.tthDateForms(s.date)].filter(Boolean).join(' '));
      haystackCache.set(s.id, h);
    }
    return h;
  }

  function getFiltered() {
    const year = yearSelect.value;
    const tour = tourSelect.value;
    const city = citySelect.value;
    const search = window.tthFold(document.getElementById('setlistSearch').value);

    return withSongs.filter(s => {
      if (showOnlyAttended && !attendedShows.has(s.id)) return false;
      if (year && getSetlistYear(s.date) !== year) return false;
      if (tour && s.tour !== tour) return false;
      if (city && s.city !== city) return false;
      if (search) {
        if (!setlistHaystack(s).includes(search)) return false;
      }
      return true;
    });
  }

  function renderSummary(filtered) {
    const summaryEl = document.getElementById('setlistSummary');
    const songCounts = {};
    filtered.forEach(s => {
      s.songs.forEach(sg => {
        if (!sg.tape) songCounts[sg.name] = (songCounts[sg.name] || 0) + 1;
      });
    });
    const uniqueSongs = Object.keys(songCounts).length;
    const totalSongsPlayed = Object.values(songCounts).reduce((a, b) => a + b, 0);

    summaryEl.innerHTML = `
      <span class="setlist-summary-item"><span class="setlist-summary-num">${filtered.length}</span> shows</span>
      <span class="setlist-summary-item"><span class="setlist-summary-num">${uniqueSongs}</span> unique songs</span>
      <span class="setlist-summary-item"><span class="setlist-summary-num">${totalSongsPlayed.toLocaleString()}</span> total songs played</span>
    `;

    // Top 15 most played songs
    const topSongs = Object.entries(songCounts).sort((a, b) => b[1] - a[1]).slice(0, 15);
    const topEl = document.getElementById('setlistTopSongs');
    if (topSongs.length > 0) {
      topEl.innerHTML = '<div style="font-size:0.7rem;color:var(--muted2);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px;">Most Played Songs</div><div class="setlist-top-songs-grid"></div>';
      const grid = topEl.querySelector('.setlist-top-songs-grid');
      topSongs.forEach(([name, count]) => {
        // A real button, so the keyboard reaches it (audit A11Y-14)
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'setlist-top-pill';
        pill.innerHTML = `${escapeHtml(name)} <span class="pill-ct">${count}</span>`;
        pill.setAttribute('aria-label', `${name}, ${count} plays`);
        pill.addEventListener('click', () => {
          document.getElementById('setlistSearch').value = name;
          currentPage = 1;
          render(true);
        });
        grid.appendChild(pill);
      });
    } else {
      topEl.innerHTML = '';
    }
  }

  function renderCards(filtered) {
    const container = document.getElementById('setlistResults');
    const infoEl = document.getElementById('setlistResultsInfo');
    const showing = filtered.slice(0, currentPage * perPage);

    infoEl.textContent = `Showing ${showing.length} of ${filtered.length} shows`;
    container.innerHTML = '';

    // Nothing matched: say so, with a way back (audit FUNC-09)
    if (!filtered.length) {
      infoEl.textContent = '';
      const staleMore = container.parentElement.querySelector('.setlist-load-more');
      if (staleMore) staleMore.remove();
      const searchBox = document.getElementById('setlistSearch');
      const query = searchBox.value.trim();
      const none = document.createElement('div');
      none.className = 'setlist-empty';
      none.setAttribute('role', 'status');
      const msg = document.createElement('p');
      msg.textContent = query
        ? `No shows match '${query.length > 60 ? query.slice(0, 60) + '...' : query}'. Try a song, a venue, a city, or a date like July 1996.`
        : (showOnlyAttended ? 'No shows match these filters among the shows you were at.' : 'No shows match these filters.');
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'setlist-load-more';
      clearBtn.textContent = query ? 'Clear search' : 'Clear filters';
      clearBtn.addEventListener('click', () => {
        searchBox.value = '';
        if (!query) {
          yearSelect.value = ''; tourSelect.value = ''; citySelect.value = '';
          if (showOnlyAttended) iwtToggle.click();
        }
        currentPage = 1;
        render();
        searchBox.focus();
      });
      none.append(msg, clearBtn);
      container.appendChild(none);
      return;
    }

    showing.forEach(s => {
      const card = document.createElement('div');
      const isAttended = attendedShows.has(s.id);
      card.className = 'setlist-card' + (isAttended ? ' attended' : '');

      // Group songs by set
      let songsHtml = '';
      let currentSet = '';
      s.songs.forEach(sg => {
        if (sg.set !== currentSet) {
          currentSet = sg.set;
          if (currentSet !== 'Main Set') {
            songsHtml += `<span class="encore-label">${escapeHtml((window.tthSetLabel ? window.tthSetLabel(currentSet) : currentSet))}</span>`;
          }
        }
        const coverNote = sg.cover ? ` <span class="song-cover">(${escapeHtml(sg.cover)} cover)</span>` : '';
        songsHtml += `<span class="song-name">${escapeHtml(sg.name)}</span>${coverNote} &middot; `;
      });
      // Remove trailing middot
      songsHtml = songsHtml.replace(/ &middot; $/, '');

      const location = [s.city, s.state, s.country].filter(Boolean).join(', ');

      // YouTube recordings tied to this show (silently hidden if no match)
      const matchedVideos = showVideosMap[s.id] || [];
      let videosHtml = '';
      if (matchedVideos.length) {
        const label = matchedVideos.length === 1 ? '1 YouTube recording' : matchedVideos.length + ' YouTube recordings';
        const thumbs = matchedVideos.map(v => {
          const primaryTag = (v.tags && v.tags[0]) ? v.tags[0] : 'Live';
          const metaParts = [];
          if (v.trackCount) metaParts.push(v.trackCount + ' tracks');
          if (v.partialTracklist) metaParts.push('partial');
          const safeTitle = escapeHtml(v.title || 'recording');
          // The link's name is its own words plus a hidden lead-in, so it matches what's shown (audit A11Y-11)
          return `<a class="setlist-video-thumb" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">` +
                   `<span class="sr-only">Watch ${safeTitle} on YouTube: </span>` +
                   `<img src="${escapeHtml(v.thumbnail || '')}" alt="" loading="lazy" data-onerror="hide">` +
                   `<span class="setlist-video-thumb-tag">${escapeHtml(primaryTag)}</span>` +
                   (metaParts.length ? `<div class="setlist-video-thumb-meta">${metaParts.join(' · ')}</div>` : '') +
                 `</a>`;
        }).join('');
        videosHtml = `<div class="setlist-videos-strip"><div class="setlist-videos-strip-label">${label}</div><div class="setlist-videos-strip-list">${thumbs}</div></div>`;
      }

      card.innerHTML = `
        <div class="setlist-card-header">
          <span class="setlist-date">${formatSetlistDate(s.date)}</span>
          <span class="setlist-city">${escapeHtml(location)}</span>
        </div>
        <div class="setlist-venue">${escapeHtml(s.venue || 'Unknown venue')}</div>
        ${s.tour ? `<span class="setlist-tour">${escapeHtml(s.tour)}</span>` : ''}
        ${s.dateNote ? `<div class="date-note" title="${escapeHtml(s.dateNote)}">Date unconfirmed</div>` : ''}
        <div class="setlist-songs">${songsHtml}</div>
        ${videosHtml}
        <div class="setlist-card-footer">
          <button class="iwt-btn${isAttended ? ' active' : ''}" data-show-id="${escapeHtml(s.id)}">${isAttended ? 'I Was There ✓' : 'I Was There'}</button>
          ${httpsOnly(s.url) ? `<a href="${escapeHtml(httpsOnly(s.url))}" target="_blank" rel="noopener noreferrer" class="setlist-link">View on setlist.fm</a>` : ''}
        </div>
      `;

      // Wire up the I Was There button
      const iwtBtn = card.querySelector('.iwt-btn');
      iwtBtn.addEventListener('click', async () => {
        const nowAttended = await attendedShows.toggle(s.id);
        iwtBtn.classList.toggle('active', nowAttended);
        iwtBtn.textContent = nowAttended ? 'I Was There ✓' : 'I Was There';
        card.classList.toggle('attended', nowAttended);
      });

      container.appendChild(card);
    });

    // Load more button
    const existingBtn = container.parentElement.querySelector('.setlist-load-more');
    if (existingBtn) existingBtn.remove();

    if (showing.length < filtered.length) {
      const btn = document.createElement('button');
      btn.className = 'setlist-load-more';
      btn.textContent = `Load More (${filtered.length - showing.length} remaining)`;
      btn.addEventListener('click', () => { currentPage++; render(); });
      container.after(btn);
    }
  }

  function render(say) {
    const filtered = getFiltered();
    renderSummary(filtered);
    renderCards(filtered);
    if (say) announce(filtered.length === 1 ? '1 show' : `${filtered.length.toLocaleString()} shows`);
  }

  // Event listeners
  yearSelect.addEventListener('change', () => { currentPage = 1; render(true); });
  tourSelect.addEventListener('change', () => { currentPage = 1; render(true); });
  citySelect.addEventListener('change', () => { currentPage = 1; render(true); });
  let searchTimeout;
  document.getElementById('setlistSearch').addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => { currentPage = 1; render(true); }, 300);
  });

  render();
}

// ─── Lyrics Search Engine ───
// The saved copy carries a fingerprint of the lyrics.json text it came from; when the
// live file's fingerprint differs (any edit, by script or by hand), the copy is replaced,
// so no key bump is needed. js/song.js uses the same key, fingerprint and format.
const LYRICS_CACHE_KEY = 'tth_lyrics_cache_v4';
const LYRICS_STAMP_KEY = 'tth_lyrics_stamp';
function lyricsStamp(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return text.length + '-' + (h >>> 0).toString(36);
}
try { localStorage.removeItem('tth_lyrics_cache_v1'); localStorage.removeItem('tth_lyrics_cache_v2'); localStorage.removeItem('tth_lyrics_cache_v3'); } catch {}
let lyricsSearchInitialized = false;

function getLyricsCache() {
  try { return JSON.parse(localStorage.getItem(LYRICS_CACHE_KEY)) || {}; }
  catch { return {}; }
}

function saveLyricsCache(cache) {
  try {
    const json = JSON.stringify(cache);
    localStorage.setItem(LYRICS_CACHE_KEY, json);
    return true;
  } catch (e) {
    // Quota exceeded - trim empty entries and retry
    if (e.name === 'QuotaExceededError' || e.code === 22) {
      try {
        const trimmed = {};
        for (const [k, v] of Object.entries(cache)) {
          if (v && v.length > 0) trimmed[k] = v;
        }
        localStorage.setItem(LYRICS_CACHE_KEY, JSON.stringify(trimmed));
        return true;
      } catch {
        console.warn('Lyrics cache: localStorage full, cache not saved');
      }
    }
  }
  return false;
}

function getAllSongsForLyrics() {
  const songs = [];
  const sources = [studioAlbums, epAlbums];
  sources.forEach(albumList => {
    albumList.forEach(a => {
      (a.tracks || []).forEach(t => {
        // Strip ranking badges like "🏅 " or "(Single)" markers
        const clean = t.replace(/^\u{1F396}\uFE0F?\s*/u, '').replace(/\s*\(Single\)/i, '').trim();
        songs.push({ song: clean, album: a.title, year: a.year });
      });
    });
  });
  // Plus songs with lyrics that aren't on a studio album or EP (box set and Yer Favourites tracks)
  const have = new Set(songs.map(s => `${s.album}|||${s.song}`));
  const allAlbums = [...studioAlbums, ...epAlbums, ...liveAlbums, ...compilationAlbums, ...boxSetAlbums, ...videoAlbums];
  Object.keys(getLyricsCache()).forEach(key => {
    if (have.has(key)) return;
    const [album, song] = key.split('|||');
    const a = allAlbums.find(x => x.title === album);
    songs.push({ song, album, year: a ? a.year : '' });
  });
  return songs;
}

async function loadLyricsFromStatic(onProgress) {
  try {
    const resp = await fetch('data/lyrics.json');
    if (!resp.ok) throw new Error('Failed to load lyrics data');
    const text = await resp.text();
    const data = JSON.parse(text);
    const entries = Object.entries(data.songs);
    const total = entries.length;
    const cache = {};
    for (let i = 0; i < total; i++) {
      const [key, lyrics] = entries[i];
      cache[key] = lyrics;
      if (i % 5 === 0 || i === total - 1) {
        const songName = key.split('|||')[1] || key;
        onProgress(i + 1, total, songName);
        await new Promise(r => setTimeout(r, 0));
      }
    }
    if (saveLyricsCache(cache)) try { localStorage.setItem(LYRICS_STAMP_KEY, lyricsStamp(text)); } catch {}
    return cache;
  } catch (e) {
    console.warn('Static lyrics load failed:', e);
    return null;
  }
}

function escapeHtml(str) {
  return String(str == null ? '' : str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
// Links from setlist.fm data: https: only (audit SEC-11)
function httpsOnly(u) {
  return (typeof u === 'string' && /^https:\/\//i.test(u.trim())) ? u.trim() : '';
}

// Folded copy of each song's lines, kept so repeat searches don't fold the whole archive again
const foldedLyricsCache = new Map();
function foldedLines(key, lyrics) {
  let hit = foldedLyricsCache.get(key);
  if (!hit || hit.src !== lyrics) {
    const lines = lyrics.split('\n').filter(l => l.trim());
    const folded = lines.map(l => window.tthFold(l));
    // Apostrophes dropped too, so "dont" and "im" typed on a phone find "don't" and "I'm" (FUNC-14)
    hit = { src: lyrics, lines, folded, bare: folded.map(noApostrophes) };
    foldedLyricsCache.set(key, hit);
  }
  return hit;
}
function noApostrophes(s) { return s.replace(/'/g, ''); }

// Wraps every match of the folded query in <mark>, in the original (escaped) line.
// Matches with apostrophes dropped on both sides, like searchLyrics.
function highlightLine(line, foldedQuery) {
  if (!foldedQuery) return escapeHtml(line);
  const f = window.tthFoldMap(line);
  let q = noApostrophes(foldedQuery), s = '', map = [];
  if (q) {
    for (let i = 0; i < f.s.length; i++) if (f.s.charAt(i) !== "'") { s += f.s.charAt(i); map.push(f.map[i]); }
  } else { q = foldedQuery; s = f.s; map = f.map; }
  let out = '', last = 0, from = 0, at;
  while ((at = s.indexOf(q, from)) !== -1) {
    const start = map[at], end = map[at + q.length - 1] + 1;
    out += escapeHtml(line.slice(last, start)) + '<mark>' + escapeHtml(line.slice(start, end)) + '</mark>';
    last = end;
    from = at + q.length;
  }
  return out + escapeHtml(line.slice(last));
}

function searchLyrics(query) {
  const cache = getLyricsCache();
  const allSongs = getAllSongsForLyrics();
  const results = [];
  const q = window.tthFold(query);
  if (!q) return results;
  const qBare = noApostrophes(q);

  allSongs.forEach(s => {
    const key = `${s.album}|||${s.song}`;
    const lyrics = cache[key];
    if (!lyrics) return;

    const { lines, folded, bare } = foldedLines(key, lyrics);
    const matchingLines = [];
    lines.forEach((line, idx) => {
      if (qBare ? bare[idx].includes(qBare) : folded[idx].includes(q)) {
        // Get context: line before and after
        const context = [];
        if (idx > 0 && lines[idx - 1].trim()) context.push(lines[idx - 1]);
        context.push(line);
        if (idx < lines.length - 1 && lines[idx + 1].trim()) context.push(lines[idx + 1]);
        matchingLines.push({ line, context, idx });
      }
    });

    if (matchingLines.length > 0) {
      results.push({
        song: s.song,
        album: s.album,
        year: s.year,
        matches: matchingLines,
        matchCount: matchingLines.length
      });
    }
  });

  // Sort by match count descending
  results.sort((a, b) => b.matchCount - a.matchCount);
  return results;
}

function renderLyricsResults(results, query) {
  const container = document.getElementById('lyricsResults');
  const countEl = document.getElementById('lyricsResultsCount');
  const breakdownEl = document.getElementById('lyricsAlbumBreakdown');
  const emptyEl = document.getElementById('lyricsEmpty');
  const foldedQuery = window.tthFold(query);

  if (results.length === 0) {
    container.innerHTML = '';
    countEl.textContent = '';
    breakdownEl.innerHTML = '';
    emptyEl.style.display = '';
    emptyEl.innerHTML = `<p>No lyrics found matching "<strong>${escapeHtml(query)}</strong>"</p><p style="font-size:0.75rem;margin-top:8px;color:var(--muted2)">Try a different word or phrase. Some songs may not have cached lyrics yet.</p>`;
    announce(`No lyrics found matching ${query}`);
    return;
  }

  emptyEl.style.display = 'none';
  const totalMatches = results.reduce((s, r) => s + r.matchCount, 0);
  countEl.textContent = `${totalMatches} match${totalMatches !== 1 ? 'es' : ''} across ${results.length} song${results.length !== 1 ? 's' : ''}`;
  announce(countEl.textContent);

  // Album breakdown
  const albumCounts = {};
  results.forEach(r => {
    albumCounts[r.album] = (albumCounts[r.album] || 0) + r.matchCount;
  });
  const sortedAlbums = Object.entries(albumCounts).sort((a, b) => b[1] - a[1]);
  let activeAlbumFilter = null;

  function renderBreakdown() {
    breakdownEl.innerHTML = '';
    sortedAlbums.forEach(([album, count]) => {
      const pill = document.createElement('span');
      pill.className = 'lyrics-album-pill' + (activeAlbumFilter === album ? ' active' : '');
      pill.innerHTML = `${escapeHtml(album)} <span class="pill-count">${count}</span>`;
      pill.addEventListener('click', () => {
        activeAlbumFilter = activeAlbumFilter === album ? null : album;
        renderBreakdown();
        renderCards();
      });
      breakdownEl.appendChild(pill);
    });
  }

  function renderCards() {
    container.innerHTML = '';
    const filtered = activeAlbumFilter ? results.filter(r => r.album === activeAlbumFilter) : results;
    filtered.forEach(r => {
      const card = document.createElement('div');
      card.className = 'lyrics-result';
      const contextHtml = r.matches.slice(0, 3).map(m => {
        return m.context.map(line => {
          return highlightLine(line, foldedQuery);
        }).join('<br>');
      }).join('<br><span style="color:var(--border)">...</span><br>');

      card.innerHTML = `
        <div class="lyrics-result-header">
          <span class="lyrics-result-song">${r.song}</span>
          <span class="lyrics-result-album">${r.album} (${r.year})</span>
        </div>
        <div class="lyrics-result-lines">${contextHtml}${r.matchCount > 3 ? `<br><span style="color:var(--muted2);font-size:0.7rem">+ ${r.matchCount - 3} more match${r.matchCount - 3 !== 1 ? 'es' : ''}</span>` : ''}</div>
      `;
      container.appendChild(card);
    });
  }

  renderBreakdown();
  renderCards();
}

function enableLyricsSearch() {
  const input = document.getElementById('lyricsSearchInput');
  const btn = document.getElementById('lyricsSearchBtn');
  const searchBar = document.getElementById('lyricsSearchBar');
  input.disabled = false;
  btn.disabled = false;
  searchBar.classList.remove('disabled');
  input.placeholder = 'Search lyrics (e.g. water, courage, highway)...';
}

async function autoLoadLyrics(onComplete) {
  const emptyEl = document.getElementById('lyricsEmpty');
  const statusEl = document.getElementById('lyricsStatus');
  emptyEl.style.display = 'none';
  statusEl.style.display = '';
  statusEl.innerHTML = `
    <div class="lyrics-loading-state">
      <div class="lyrics-loading-title">Getting the lyrics ready</div>
      <div class="lyrics-loading-subtitle">Pulling in the words to all 188 songs...</div>
      <div class="lyrics-progress-bar"><div class="lyrics-progress-fill" id="lyricsAutoFill"></div></div>
      <div class="lyrics-progress-song" id="lyricsAutoSong"></div>
    </div>`;
  const fill = document.getElementById('lyricsAutoFill');
  const songLabel = document.getElementById('lyricsAutoSong');

  const cache = await loadLyricsFromStatic((done, total, songName) => {
    const pct = Math.round((done / total) * 100);
    fill.style.width = pct + '%';
    songLabel.textContent = songName;
  });

  if (cache) {
    const allSongs = getAllSongsForLyrics();
    const found = allSongs.filter(s => { const v = cache[`${s.album}|||${s.song}`]; return v && v.length > 0; }).length;
    statusEl.innerHTML = `<div class="lyrics-loading-state"><div class="lyrics-ready-msg">All set - ${found} songs ready to search</div></div>`;
    setTimeout(() => { statusEl.style.display = 'none'; emptyEl.style.display = ''; updateLyricsCacheStatus(); }, 1500);
    onComplete();
  } else {
    statusEl.style.display = 'none';
    emptyEl.style.display = '';
    updateLyricsCacheStatus();
    onComplete();
  }
}

// ─── Lyrics crowdsourcing (community submissions for songs no API carries) ───
const LYRICS_EMAIL = 'tthpodcastseries@gmail.com';
const LYRICS_SUBJECT = 'Lyrics for The Hip Handbook';
function lyricsMailto(songTitle) {
  const body =
    'Song: ' + (songTitle || '') + '\n\n' +
    'Lyrics:\n\n\n' +
    'Source (optional - liner notes, where you got them):\n\n' +
    'Credit (optional - how you\'d like to be thanked):';
  return `mailto:${LYRICS_EMAIL}?subject=${encodeURIComponent(LYRICS_SUBJECT)}&body=${encodeURIComponent(body)}`;
}

let missingLyricsData = null;
let missingLyricsSet = null;
async function loadMissingLyrics() {
  if (missingLyricsData) return missingLyricsData;
  try {
    const r = await fetch('data/missing-lyrics.json');
    missingLyricsData = r.ok ? await r.json() : { songs: [] };
  } catch { missingLyricsData = { songs: [] }; }
  missingLyricsSet = new Set((missingLyricsData.songs || []).map(s => s.title.toLowerCase()));
  return missingLyricsData;
}

async function renderLyricsCrowdsource() {
  const el = document.getElementById('lyricsCrowdsource');
  if (!el) return;
  const songs = (await loadMissingLyrics()).songs || [];
  if (!songs.length) { el.hidden = true; return; }
  const listId = 'lyricsCsList';
  el.innerHTML =
    `<h3>🎤 Help Complete the Archive</h3>` +
    `<p>${songs.length} songs from The Hip's deep catalogue - B-sides, box-set rarities, and unreleased demos - aren't carried by any lyrics site, so search can't include them yet. Know the words to any of these? Send them in and we'll add them.</p>` +
    `<a class="lyrics-cs-email" href="${lyricsMailto('')}">📧 Email jD the lyrics</a>` +
    `<button class="lyrics-cs-toggle" id="lyricsCsToggle" aria-expanded="false" aria-controls="${listId}">See the ${songs.length} songs</button>` +
    `<ul class="lyrics-cs-list" id="${listId}" hidden>` +
      songs.map(s => `<li><a href="${lyricsMailto(s.title)}" aria-label="Email lyrics for ${escapeHtml(s.title)}"><span>${escapeHtml(s.title)}${s.context ? ` <span class="lyrics-cs-ctx">${escapeHtml(s.context)}</span>` : ''}</span><span class="lyrics-cs-send">send &rarr;</span></a></li>`).join('') +
    `</ul>`;
  el.hidden = false;
  const toggle = document.getElementById('lyricsCsToggle');
  const list = document.getElementById(listId);
  toggle.addEventListener('click', () => {
    const open = list.hidden;
    list.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide the list' : `See the ${songs.length} songs`;
  });
}

function initLyricsSearch() {
  if (lyricsSearchInitialized) { updateLyricsCacheStatus(); renderLyricsCrowdsource(); return; }
  lyricsSearchInitialized = true;
  renderLyricsCrowdsource();

  const input = document.getElementById('lyricsSearchInput');
  const btn = document.getElementById('lyricsSearchBtn');

  // Back to the "type a word or phrase" hint, with no old results left on screen (audit FUNC-10)
  const emptyEl = document.getElementById('lyricsEmpty');
  const hintHtml = emptyEl.innerHTML;
  function clearResults() {
    document.getElementById('lyricsResults').innerHTML = '';
    document.getElementById('lyricsResultsCount').textContent = '';
    document.getElementById('lyricsAlbumBreakdown').innerHTML = '';
    emptyEl.innerHTML = hintHtml;
    emptyEl.style.display = '';
    updateLyricsCacheStatus();
  }

  function doSearch() {
    const q = input.value.trim();
    if (window.tthFold(q).length < 2) { clearResults(); return; }
    const results = searchLyrics(q);
    renderLyricsResults(results, q);
  }
  btn.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  // Emptying the box (or leaving one letter) clears the old results straight away
  input.addEventListener('input', () => { if (window.tthFold(input.value).length < 2) clearResults(); });

  // Check if cache already exists
  const cache = getLyricsCache();
  const allSongs = getAllSongsForLyrics();
  const cached = allSongs.filter(s => cache[`${s.album}|||${s.song}`]).length;

  if (cached > 0) {
    enableLyricsSearch();
    updateLyricsCacheStatus();
    refreshLyricsIfChanged();
  } else {
    autoLoadLyrics(enableLyricsSearch);
  }
}

let lyricWordCount = null;
function countLyricWords(cache) {
  const texts = Object.values(cache).filter(v => typeof v === 'string');
  if (lyricWordCount && lyricWordCount.songs === texts.length) return lyricWordCount;
  const unique = new Set();
  let total = 0;
  texts.forEach(text => {
    (text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").match(/[a-z]+(?:'[a-z]+)*/g) || [])
      .forEach(w => { total++; unique.add(w); });
  });
  lyricWordCount = { songs: texts.length, unique: unique.size, total };
  return lyricWordCount;
}

// Search starts on the saved copy; this swaps in lyrics.json if it has changed since
async function refreshLyricsIfChanged() {
  try {
    const resp = await fetch('data/lyrics.json');
    if (!resp.ok) return;
    const text = await resp.text();
    const stamp = lyricsStamp(text);
    let saved = null;
    try { saved = localStorage.getItem(LYRICS_STAMP_KEY); } catch {}
    if (stamp === saved) return;
    if (!saveLyricsCache({ ...JSON.parse(text).songs })) return;
    try { localStorage.setItem(LYRICS_STAMP_KEY, stamp); } catch {}
    updateLyricsCacheStatus();
  } catch { /* offline: keep the saved copy */ }
}

function updateLyricsCacheStatus() {
  const cache = getLyricsCache();
  const allSongs = getAllSongsForLyrics();
  const cached = allSongs.filter(s => cache[`${s.album}|||${s.song}`]).length;
  const found = allSongs.filter(s => { const v = cache[`${s.album}|||${s.song}`]; return v && v.length > 0; }).length;

  // Update stats row: words in the lyrics, counted from the lyrics themselves (v5.4.10, audit DATA-16)
  if (found && currentCategory === 'lyrics') {
    const words = countLyricWords(cache);
    categoryStats.lyrics[2].num = words.unique.toLocaleString();
    categoryStats.lyrics[3].num = words.total.toLocaleString();
    [2, 3].forEach(i => {
      const num = document.getElementById('statNum' + (i + 1));
      if (!num) return;
      num.textContent = categoryStats.lyrics[i].num;
    });
  }

  const statusArea = document.getElementById('lyricsCacheStatus');
  if (!statusArea) return;
  if (cached === 0) {
    statusArea.innerHTML = `
      <p style="margin-top:16px;font-size:0.78rem;color:var(--muted)">The lyrics didn't load.
        <button class="lyrics-cache-btn" id="lyricsBuildBtn" style="display:inline;margin-left:8px">Try again</button>
      </p>`;
    document.getElementById('lyricsBuildBtn').addEventListener('click', () => {
      autoLoadLyrics(enableLyricsSearch);
    });
  } else {
    statusArea.innerHTML = `
      <p style="margin-top:12px;font-size:0.75rem;color:var(--muted)">Lyrics ready for ${found} of ${allSongs.length} songs, saved on this device</p>
      <div class="lyrics-cache-actions">
        <button class="lyrics-cache-btn" id="lyricsRebuildBtn">Load them fresh</button>
        <button class="lyrics-cache-btn" id="lyricsClearBtn">Clear them off this device</button>
      </div>`;
    document.getElementById('lyricsRebuildBtn')?.addEventListener('click', () => {
      localStorage.removeItem(LYRICS_CACHE_KEY);
      startBuildIndex();
    });
    document.getElementById('lyricsClearBtn')?.addEventListener('click', () => {
      localStorage.removeItem(LYRICS_CACHE_KEY);
      updateLyricsCacheStatus();
      document.getElementById('lyricsResults').innerHTML = '';
      document.getElementById('lyricsAlbumBreakdown').innerHTML = '';
      document.getElementById('lyricsResultsCount').textContent = '';
      document.getElementById('lyricsEmpty').style.display = '';
    });
  }
}

async function startBuildIndex() {
  const statusEl = document.getElementById('lyricsStatus');
  const btn = document.getElementById('lyricsSearchBtn');
  btn.disabled = true;
  statusEl.style.display = '';
  statusEl.innerHTML = 'Getting the lyrics ready...<div class="lyrics-status-bar"><div class="lyrics-status-fill" id="lyricsFill"></div></div>';

  const fill = document.getElementById('lyricsFill');

  // Try static file first
  let cache = await loadLyricsFromStatic((done, total, songName) => {
    const pct = Math.round((done / total) * 100);
    fill.style.width = pct + '%';
    statusEl.innerHTML = `Loading ${songName} (${done} of ${total})<div class="lyrics-status-bar"><div class="lyrics-status-fill" style="width:${pct}%"></div></div>`;
  });

  btn.disabled = false;
  if (!cache) {
    statusEl.textContent = "Lyrics couldn't load - check yer connection and try again.";
    return;
  }
  const allSongs = getAllSongsForLyrics();
  const found = allSongs.filter(s => { const v = (cache || {})[`${s.album}|||${s.song}`]; return v && v.length > 0; }).length;
  statusEl.innerHTML = `All set - ${found} songs ready to search`;
  setTimeout(() => { statusEl.style.display = 'none'; }, 3000);
  updateLyricsCacheStatus();
}

// ─── Song Search ───
let songSearchInitialized = false;
let currentSongView = null;
let songIndex = []; // { title, album, albumYear, type, trackNum }

function buildSongIndex() {
  if (songIndex.length > 0) return;
  const allAlbumSets = [
    { albums: studioAlbums, type: 'Studio' },
    { albums: liveAlbums, type: 'Live' },
    { albums: compilationAlbums, type: 'Compilation' },
    { albums: boxSetAlbums, type: 'Box Set' },
    { albums: epAlbums, type: 'EP' },
  ];
  const seen = new Map(); // title -> first occurrence info
  allAlbumSets.forEach(({ albums, type }) => {
    albums.forEach(a => {
      if (!a.tracks) return;
      a.tracks.forEach((t, i) => {
        // Normalize: strip " (Live)", " (Demo)", " (Alternate Version)" for grouping
        const base = t.replace(/\s*\((Live|Demo|Alternate Version)\)$/i, '');
        if (!seen.has(base.toLowerCase())) {
          seen.set(base.toLowerCase(), { title: base, album: a.title, albumYear: a.year, type });
        }
        songIndex.push({ title: t, baseTitle: base, album: a.title, albumYear: a.year, type, trackNum: i + 1 });
      });
    });
  });
}

// Titles that have their own song page, filled in when data/song-index.json arrives (FUNC-05)
let songPageKeys = null;
songIndexData.then(idx => { if (idx) songPageKeys = new Set(idx.songs.map(so => livePlayTitleKey(so.t))); });

function getSongSearchSuggestions(query) {
  if (!query || query.length < 1) return [];
  // Curly or straight apostrophes, accents, and no apostrophe at all all match
  // ("Don’t", "don't", "dont", "fiddlers") - audit FUNC-02
  const fold = window.tthFold || (t => String(t).toLowerCase());
  const bare = t => t.replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  const q = fold(query);
  const qBare = bare(q);
  const hit = title => { const t = fold(title); return t.includes(q) || (qBare !== '' && bare(t).includes(qBare)); };
  const starts = title => { const t = fold(title); return t.startsWith(q) || (qBare !== '' && bare(t).startsWith(qBare)); };
  // Get unique base song titles
  const seen = new Set();
  const results = [];
  songIndex.forEach(s => {
    const key = s.baseTitle.toLowerCase();
    if (!seen.has(key) && hit(s.baseTitle)) {
      seen.add(key);
      results.push({ title: s.baseTitle, album: s.album, year: s.albumYear });
    }
  });
  // Sort: exact start match first, then titles with a song page (so Enter on "courage"
  // opens the full song, not a live album's shorter title - FUNC-05), then alphabetical
  const hasPage = title => (songPageKeys && songPageKeys.has(livePlayTitleKey(title))) ? 0 : 1;
  results.sort((a, b) => {
    const aStarts = starts(a.title) ? 0 : 1;
    const bStarts = starts(b.title) ? 0 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;
    if (hasPage(a.title) !== hasPage(b.title)) return hasPage(a.title) - hasPage(b.title);
    return a.title.localeCompare(b.title);
  });
  return results.slice(0, 15);
}

function findSongAcrossAlbums(songTitle) {
  const q = songTitle.toLowerCase();
  const appearances = [];
  const seen = new Set();
  songIndex.forEach(s => {
    if (s.baseTitle.toLowerCase() === q || s.title.toLowerCase() === q) {
      const key = `${s.album}|||${s.title}`;
      if (!seen.has(key)) {
        seen.add(key);
        appearances.push(s);
      }
    }
  });
  return appearances;
}

// Live performances come from data/song-index.json, the same file as the song pages,
// Live Stats and the album flip cards, so medleys and other spellings count too
// (audit DATA-02). A title that isn't on the official song list (a cover, say) still
// counts setlist entries with exactly its name, as before.
async function findSongInSetlists(songTitle) {
  const idx = await songIndexData;
  const key = livePlayTitleKey(songTitle);
  const so = idx && idx.songs.find(x => livePlayTitleKey(x.t) === key);
  if (!so) {
    const data = await loadSetlistData();
    if (!data) return [];
    const q = songTitle.toLowerCase();
    return data.setlists.filter(s => s.songs.some(sg => sg.name.toLowerCase() === q && !sg.tape));
  }
  return so.p.map(i => {
    const r = idx.shows[i];
    const [y, m, d] = r[1].split('-');
    return { date: d + '-' + m + '-' + y, venue: r[2], city: r[3], state: r[4], country: r[5], tour: window.tthAlbumCase ? window.tthAlbumCase(r[6]) : r[6] };
  });
}

function findSongInTop40(songTitle) {
  const q = songTitle.toLowerCase();
  return allVotedSongs.find(s => s.title.toLowerCase() === q) || null;
}

function findSongLyrics(songTitle) {
  const cache = getLyricsCache();
  if (!cache) return null;
  const q = songTitle.toLowerCase();
  for (const key in cache) {
    const songName = key.split('|||')[1];
    if (songName && songName.toLowerCase() === q && cache[key] && cache[key].length > 0) {
      return { key, lyrics: cache[key] };
    }
  }
  return null;
}

const setlistMonths = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function setSearchModeChrome(active) {
  // In search mode, collapse everything between the search input and the
  // results so results render directly beneath the input.
  const photo = document.getElementById('headerPhoto');
  const stats = document.querySelector('.stats-row');
  const nav = document.getElementById('categoryNav');
  const otd = document.getElementById('onThisDay');
  if (photo) photo.style.display = active ? 'none' : '';
  if (stats) stats.style.display = active ? 'none' : '';
  if (nav) nav.style.display = active ? 'none' : '';
  if (otd) otd.style.display = active ? 'none' : '';
}

function clearSongSearch() {
  const resultsEl = document.getElementById('songSearchResults');
  resultsEl.style.display = 'none';
  resultsEl.innerHTML = '';
  const input = document.getElementById('songSearchInput');
  if (input) input.value = '';
  currentSongView = null;
  if (/(^|[#&])song=/.test(location.hash)) {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
  }
  setSearchModeChrome(false);
  renderCategory(currentCategory || 'studio');
  if (input) input.focus();
}

// Open a song's aggregate view from a #song=<title> permalink
// Song pages (v5.1): every song on the official list has its own page at
// /song/<slug>. data/song-index.json is loaded on demand to find a title's slug.
let songPageIndex = null;
function findSongPage(title) {
  if (!songPageIndex) songPageIndex = songIndexData;
  const key = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  return songPageIndex.then(idx => {
    const hit = idx && idx.songs.find(s => key(s.t) === key(title));
    return hit ? hit.s : null;
  });
}
// The local preview server has no rewrites, so there song.html takes ?s=<slug>
function songPagePath(slug) {
  return ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) ? '/song?s=' + slug : '/song/' + slug;
}

function openSongPermalink(rawTitle) {
  buildSongIndex();
  loadSetlistData();
  let canonical = rawTitle;
  const exact = songIndex.find(s => s.baseTitle.toLowerCase() === rawTitle.toLowerCase());
  if (exact) canonical = exact.baseTitle;
  else {
    const sugg = getSongSearchSuggestions(rawTitle);
    if (sugg.length) canonical = sugg[0].title;
  }
  const input = document.getElementById('songSearchInput');
  if (input) input.value = canonical;
  renderSongResults(canonical);
}

function renderSongResults(songTitle) {
  const resultsEl = document.getElementById('songSearchResults');
  resultsEl.innerHTML = '';

  // Hide all other sections and show results
  document.getElementById('albumsGrid').style.display = 'none';
  document.getElementById('top40Section').style.display = 'none';
  document.getElementById('lyricsSection').style.display = 'none';
  document.getElementById('setlistSection').style.display = 'none';
  document.getElementById('soloSection').style.display = 'none';
  resultsEl.style.display = '';
  setSearchModeChrome(true);

  // Deactivate all category buttons
  document.querySelectorAll('.category-btn[data-category]').forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-selected', 'false');
  });

  // Clear-search + copy-link affordances at the top of results
  const actionsRow = document.createElement('div');
  actionsRow.style.cssText = 'display:flex;gap:10px;justify-content:center;margin-bottom:18px;';
  const clearBtn = document.createElement('button');
  clearBtn.className = 'search-clear-btn';
  clearBtn.style.margin = '0';
  clearBtn.textContent = '✕ Clear search';
  clearBtn.addEventListener('click', clearSongSearch);
  actionsRow.appendChild(clearBtn);
  const copyBtn = document.createElement('button');
  copyBtn.className = 'search-clear-btn';
  copyBtn.style.margin = '0';
  copyBtn.textContent = '🔗 Copy link';
  copyBtn.addEventListener('click', function() {
    const url = location.origin + location.pathname + '#song=' + encodeURIComponent(songTitle);
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function() {
      copyBtn.textContent = '✓ Link copied';
      setTimeout(function() { copyBtn.textContent = '🔗 Copy link'; }, 2000);
    }).catch(function() { window.prompt('Copy this link:', url); });
  });
  actionsRow.appendChild(copyBtn);
  findSongPage(songTitle).then(function(slug) {
    if (!slug) return;
    const pageLink = document.createElement('a');
    pageLink.className = 'search-clear-btn';
    pageLink.style.cssText = 'margin:0;text-decoration:none;';
    pageLink.href = songPagePath(slug);
    pageLink.textContent = 'Full song page \u2192';
    actionsRow.appendChild(pageLink);
  });
  resultsEl.appendChild(actionsRow);

  // Keep the URL shareable: #song=<title> is this song's permalink
  currentSongView = songTitle;
  const wantHash = '#song=' + encodeURIComponent(songTitle);
  if (location.hash !== wantHash) {
    try { history.pushState(null, '', wantHash); } catch (e) { location.hash = wantHash; }
  }

  // 1. Album appearances
  const albums = findSongAcrossAlbums(songTitle);
  // Separate studio tracks from live/demo/alt versions
  const studioAppearances = albums.filter(a => !a.title.match(/\s*\((Live|Demo|Alternate Version)\)$/i));
  const otherAppearances = albums.filter(a => a.title.match(/\s*\((Live|Demo|Alternate Version)\)$/i));

  // 2. TTHTop40 ranking
  const top40 = findSongInTop40(songTitle);

  // 3. Setlist appearances: filled in below once data/song-index.json is in

  // 4. Lyrics
  const lyrics = findSongLyrics(songTitle);

  // Header
  const header = document.createElement('div');
  header.className = 'song-result-header';
  let headerHtml = `<div class="song-result-title">${escapeHtml(songTitle)}</div>`;
  if (top40) {
    const cls = top40.rank <= 10 ? 'gold' : '';
    headerHtml += `<span class="item-rank ${cls}">No. ${top40.rank} ${top40.rank <= 40 ? 'Top 40' : 'Fan Vote'}</span>`;
  }
  header.innerHTML = headerHtml;
  resultsEl.appendChild(header);

  // Studio album appearances
  if (studioAppearances.length > 0) {
    const group = document.createElement('div');
    group.className = 'song-result-group';
    group.innerHTML = `<div class="song-result-group-label">Albums <span class="count-badge">${studioAppearances.length}</span></div>`;
    studioAppearances.forEach(a => {
      const item = document.createElement('div');
      item.className = 'song-result-item';
      item.innerHTML = `<div class="item-main">${escapeHtml(a.album)} <span style="color:var(--muted2);font-weight:400;font-size:0.72rem;">(${escapeHtml(a.albumYear)})</span></div><div class="item-sub">Track ${escapeHtml(a.trackNum)} &middot; ${escapeHtml(a.type)}</div>`;
      group.appendChild(item);
    });
    resultsEl.appendChild(group);
  }

  // Live/Demo/Alt appearances
  if (otherAppearances.length > 0) {
    const group = document.createElement('div');
    group.className = 'song-result-group';
    group.innerHTML = `<div class="song-result-group-label">Alternate Versions <span class="count-badge">${otherAppearances.length}</span></div>`;
    otherAppearances.forEach(a => {
      const variant = a.title.match(/\((Live|Demo|Alternate Version)\)$/i);
      const label = variant ? variant[1] : '';
      const item = document.createElement('div');
      item.className = 'song-result-item';
      item.innerHTML = `<div class="item-main">${escapeHtml(a.album)} <span style="color:var(--muted2);font-weight:400;font-size:0.72rem;">(${escapeHtml(a.albumYear)})</span></div><div class="item-sub">${escapeHtml(label)} &middot; Track ${escapeHtml(a.trackNum)}</div>`;
      group.appendChild(item);
    });
    resultsEl.appendChild(group);
  }

  // TTHTop40 detail
  if (top40) {
    const group = document.createElement('div');
    group.className = 'song-result-group';
    group.innerHTML = `<div class="song-result-group-label">Fan Rankings</div>`;
    const item = document.createElement('div');
    item.className = 'song-result-item';
    const rankLabel = top40.rank <= 40 ? 'The Tragically Hip Top Forty Countdown' : 'Full 169 Fan Vote';
    const road = top40.rank > 40 ? roadEpisodeForRank(top40.rank) : null;
    item.innerHTML = `<div class="item-main">${rankLabel}: <span style="color:var(--text);font-weight:800;">No. ${top40.rank}</span></div><div class="item-sub">From ${escapeHtml(top40.album)}${top40.year ? ` (${top40.year})` : ''}${top40.points ? ' &middot; ' + top40.points + ' points' : ''}${road ? ` &middot; <a href="${road.url}" target="_blank" rel="noopener noreferrer" style="color:var(--text);">🎙 Hear it on Road to the Top 40 - Ep ${road.ep}</a>` : ''}</div>`;
    group.appendChild(item);
    resultsEl.appendChild(group);
  }

  // Setlist appearances (a placeholder keeps their place above the lyrics)
  const liveGroup = document.createElement('div');
  liveGroup.className = 'song-result-group';
  liveGroup.style.display = 'none';
  resultsEl.appendChild(liveGroup);
  findSongInSetlists(songTitle).then(setlists => {
    if (!setlists.length) { liveGroup.remove(); return; }
    const group = liveGroup;
    group.style.display = '';
    group.innerHTML = `<div class="song-result-group-label">Live Performances <span class="count-badge">${setlists.length}</span></div>`;

    const initialShow = 10;
    const sorted = [...setlists].sort((a, b) => {
      const [ad, am, ay] = a.date.split('-');
      const [bd, bm, by] = b.date.split('-');
      return (by + bm + bd).localeCompare(ay + am + ad);
    });

    function renderSetlistCards(list, container) {
      list.forEach(s => {
        const [d, m, y] = s.date.split('-');
        const dateStr = `${setlistMonths[parseInt(m) - 1]} ${parseInt(d)}, ${y}`;
        const loc = [s.city, s.state, s.country].filter(Boolean).join(', ');
        const item = document.createElement('div');
        item.className = 'song-result-item';
        item.innerHTML = `<div class="song-result-setlist-row"><span class="song-result-setlist-date">${dateStr}</span><span class="song-result-setlist-venue">${escapeHtml(s.venue || 'Unknown venue')}</span><span class="song-result-setlist-loc">${escapeHtml(loc)}</span></div>${s.tour ? '<div class="item-sub">' + escapeHtml(s.tour) + '</div>' : ''}`;
        container.appendChild(item);
      });
    }

    renderSetlistCards(sorted.slice(0, initialShow), group);

    if (sorted.length > initialShow) {
      const moreBtn = document.createElement('button');
      moreBtn.className = 'song-results-show-more';
      moreBtn.textContent = `Show all ${sorted.length} performances`;
      moreBtn.addEventListener('click', () => {
        moreBtn.remove();
        renderSetlistCards(sorted.slice(initialShow), group);
      });
      group.appendChild(moreBtn);
    }
  });

  // Lyrics snippet
  if (lyrics) {
    const group = document.createElement('div');
    group.className = 'song-result-group';
    group.innerHTML = `<div class="song-result-group-label">Lyrics</div>`;
    const item = document.createElement('div');
    item.className = 'song-result-item';
    // Show first ~300 chars of lyrics
    const snippet = lyrics.lyrics.length > 400 ? lyrics.lyrics.substring(0, 400) + '...' : lyrics.lyrics;
    item.innerHTML = `<div class="song-result-lyric-snippet">${escapeHtml(snippet)}</div>`;
    group.appendChild(item);
    resultsEl.appendChild(group);
  } else {
    // No lyrics on file. If this is a known deep-cut we're crowdsourcing,
    // invite a submission (rendered async once the missing list loads).
    const group = document.createElement('div');
    group.className = 'song-result-group';
    resultsEl.appendChild(group);
    loadMissingLyrics().then(() => {
      if (missingLyricsSet && missingLyricsSet.has(songTitle.toLowerCase())) {
        group.innerHTML = `<div class="song-result-group-label">Lyrics</div>` +
          `<div class="song-result-item"><div class="song-lyrics-missing">No lyrics on file for this one yet - it's not carried by any lyrics site. Know the words? <a href="${lyricsMailto(songTitle)}">Email them to jD</a> and we'll add them.</div></div>`;
      } else {
        group.remove();
      }
    });
  }

  // No results at all
  if (studioAppearances.length === 0 && otherAppearances.length === 0 && !top40 && !lyrics) {
    resultsEl.innerHTML = `<p style="text-align:center;color:var(--muted2);padding:40px 20px;font-size:0.85rem;">No results found for "${escapeHtml(songTitle)}". Try a different song name.</p>`;
  }
}

async function initSongSearch() {
  if (songSearchInitialized) return;
  songSearchInitialized = true;

  buildSongIndex();
  // Start the setlist download when the fan taps into the search box, not on page open (audit PERF-06)
  const searchBox = document.getElementById('songSearchInput');
  if (searchBox) searchBox.addEventListener('focus', () => { loadSetlistData(); });

  const input = document.getElementById('songSearchInput');
  const dropdown = document.getElementById('songSearchDropdown');
  let activeIdx = -1;

  // Screen readers (audit A11Y-07): combobox + listbox, the arrow keys point at the
  // highlighted option, and the result count is read out.
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', 'songSearchDropdown');
  dropdown.setAttribute('role', 'listbox');
  dropdown.setAttribute('aria-label', 'Matching songs');
  new MutationObserver(() => {
    const open = dropdown.classList.contains('open');
    input.setAttribute('aria-expanded', String(open));
    if (!open) input.removeAttribute('aria-activedescendant');
  }).observe(dropdown, { attributes: true, attributeFilter: ['class'] });
  function setActive(opts, idx) {
    opts.forEach((o, i) => {
      o.classList.toggle('active', i === idx);
      o.setAttribute('aria-selected', String(i === idx));
    });
    if (opts[idx]) {
      input.setAttribute('aria-activedescendant', opts[idx].id);
      opts[idx].scrollIntoView({ block: 'nearest' });
    }
  }

  function showDropdown(suggestions) {
    if (suggestions.length === 0) {
      dropdown.classList.remove('open');
      announce('No matching songs.');
      return;
    }
    dropdown.innerHTML = '';
    suggestions.forEach((s, i) => {
      const opt = document.createElement('div');
      opt.className = 'song-search-option';
      opt.id = 'songSearchOpt' + i;
      opt.setAttribute('role', 'option');
      opt.setAttribute('aria-selected', 'false');
      opt.innerHTML = `<span class="opt-song">${escapeHtml(s.title)}</span><span class="opt-album">${escapeHtml(s.album)} (${escapeHtml(s.year)})</span>`;
      opt.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectSong(s.title);
      });
      dropdown.appendChild(opt);
    });
    activeIdx = -1;
    dropdown.classList.add('open');
    announce(suggestions.length + (suggestions.length === 1 ? ' song' : ' songs') + '. Use the up and down arrows to choose.');
  }

  function selectSong(title) {
    input.value = title;
    dropdown.classList.remove('open');
    renderSongResults(title);
    announce(`Showing results for ${title}`);
    // Results now render directly beneath the search input - just surface the top of the page
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    input.blur();
  }

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (q.length < 1) {
      dropdown.classList.remove('open');
      return;
    }
    const suggestions = getSongSearchSuggestions(q);
    showDropdown(suggestions);
  });

  input.addEventListener('keydown', (e) => {
    const opts = dropdown.querySelectorAll('.song-search-option');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = Math.min(activeIdx + 1, opts.length - 1);
      setActive(opts, activeIdx);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = Math.max(activeIdx - 1, 0);
      setActive(opts, activeIdx);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIdx >= 0 && opts[activeIdx]) {
        const title = opts[activeIdx].querySelector('.opt-song').textContent;
        selectSong(title);
      } else if (input.value.trim()) {
        // Try exact or best match
        const suggestions = getSongSearchSuggestions(input.value.trim());
        if (suggestions.length > 0) selectSong(suggestions[0].title);
      }
    } else if (e.key === 'Escape') {
      dropdown.classList.remove('open');
    }
  });

  input.addEventListener('blur', () => {
    setTimeout(() => dropdown.classList.remove('open'), 150);
  });

  input.addEventListener('focus', () => {
    if (input.value.trim().length >= 1) {
      showDropdown(getSongSearchSuggestions(input.value.trim()));
    }
  });
}

// Render category
function renderCategory(category) {
  currentCategory = category;
  currentAlbums = categoryData[category];

  // Update active button + roving tabindex
  document.querySelectorAll('.category-btn[data-category]').forEach(btn => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.setAttribute('tabindex', isActive ? '0' : '-1');
  });

  // Update stats row
  const stats = categoryStats[category];
  for (let i = 0; i < 4; i++) {
    document.getElementById('statNum' + (i + 1)).textContent = stats[i].num;
    document.getElementById('statLbl' + (i + 1)).textContent = stats[i].lbl;
    // No aria-label on these plain divs: screen readers ignore it, and the text already says it (audit A11Y-20)
  }

  // Announce category change for screen readers
  const announceEl = document.getElementById('categoryAnnounce');
  if (announceEl) {
    // Feature pages hide the buttons: name the view, not its internal id (audit FUNC-13)
    const activeBtn = document.querySelector('.category-btn.active');
    const feature = featureByCategory[category];
    announceEl.textContent = `Showing ${activeBtn ? activeBtn.textContent : (feature ? feature.label : category)}`;
  }

  // Show/hide Top 40 section
  document.getElementById('top40Section').style.display = category === 'top40' ? '' : 'none';

  // Hide song search results and restore header chrome when switching categories
  document.getElementById('songSearchResults').style.display = 'none';
  setSearchModeChrome(false);
  currentSongView = null;

  // Show/hide Lyrics Search section
  const lyricsEl = document.getElementById('lyricsSection');
  lyricsEl.style.display = category === 'lyrics' ? 'block' : 'none';
  if (category === 'lyrics') initLyricsSearch();

  // Show/hide Setlist Explorer section
  const setlistEl = document.getElementById('setlistSection');
  setlistEl.style.display = category === 'setlists' ? 'block' : 'none';
  if (category === 'setlists') initSetlistExplorer();

  // Show/hide My Shows section
  const myShowsEl = document.getElementById('myShowsSection');
  myShowsEl.style.display = category === 'myshows' ? 'block' : 'none';
  if (category === 'myshows') renderMyShows();

  // Show/hide Solo Projects section
  const soloSection = document.getElementById('soloSection');
  soloSection.style.display = category === 'solo' ? '' : 'none';
  if (category === 'solo') {
    document.getElementById('soloLanding').style.display = '';
    document.getElementById('soloMemberView').style.display = 'none';
  }

  // Re-render album grid
  const grid = document.getElementById('albumsGrid');
  grid.innerHTML = '';
  const hiddenCats = ['lyrics','setlists','myshows'];
  grid.style.display = hiddenCats.includes(category) ? 'none' : '';
  if (['solo','lyrics','setlists','myshows'].includes(category)) return;
  const categoryLabels = { studio: ['Studio Album', 'Studio Albums'], live: ['Live Album', 'Live Albums'], compilations: ['Compilation', 'Compilations'], boxsets: ['Box Set', 'Box Sets'], eps: ['EP', 'EPs'], video: ['Video Release', 'Video Releases'], top40: ['',''] };
  if (category !== 'top40' && currentAlbums.length > 0) {
    const countEl = document.createElement('div');
    countEl.className = 'grid-count';
    const lbl = categoryLabels[category] || ['',''];
    countEl.textContent = `${currentAlbums.length} ${currentAlbums.length === 1 ? lbl[0] : lbl[1]}`;
    countEl.style.cssText = 'grid-column:1/-1;font-size:0.75rem;color:var(--muted2);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px;';
    grid.appendChild(countEl);
  }
  if (category !== 'top40' && currentAlbums.length === 0) {
    grid.innerHTML = '<p style="color:var(--muted2);text-align:center;grid-column:1/-1;">No albums in this category.</p>';
    return;
  }
  currentAlbums.forEach((a, i) => {
    const hasBest = a.bestRank !== null;
    const isTop10 = hasBest && a.bestRank <= 10;
    const card = document.createElement('div');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.className = 'album-card';
    card.dataset.type = a.type;
    card.innerHTML = `
      <div class="album-art"${a.img ? '' : ' style="background:#140038"'}>
        ${a.img ? `<img src="${a.img}" alt="" class="album-art-img" width="600" height="600" loading="lazy">` : ''}
      </div>
      <div class="album-info">
        <span class="album-info-hint">Details</span>
        <div class="album-name">${a.title}</div>
        <div class="album-bottom">
          <span>${a.year}</span>
          <span class="type-badge">${a.type}</span>
          ${a.chart && a.chart !== '' ? `<span class="chart-badge">${/^No\. 1(?![0-9])/.test(a.chart) ? '<svg width="14" height="10" viewBox="0 0 3 2" style="vertical-align:-1px;margin-right:2px"><rect width="3" height="2" fill="#fff"/><rect x="1" width="1" height="2" fill="#C8102E"/><rect width="0.75" height="2" fill="#C8102E"/><rect x="2.25" width="0.75" height="2" fill="#C8102E"/></svg>No. 1' : a.chart}</span>` : ''}
        </div>
        ${a.junoAwards ? `<div class="juno-badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" style="flex-shrink:0"><polygon points="12,2 15,9 22,9.5 17,14.5 18.5,22 12,18 5.5,22 7,14.5 2,9.5 9,9"/></svg> Juno Award Winner</div>` : ''}
      </div>
    `;
    card.addEventListener('click', () => openModal(i));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(i); } });
    grid.appendChild(card);
  });
}

// Category button click handlers + roving tabindex
// [data-category] only: Random Hip Song shares the .category-btn style but
// isn't a tab - clicking it used to call renderCategory(undefined) and throw
const catBtns = Array.from(document.querySelectorAll('.category-btn[data-category]'));
catBtns.forEach((btn, idx) => {
  btn.setAttribute('tabindex', idx === 0 ? '0' : '-1');
  btn.addEventListener('click', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderCategory(btn.dataset.category);
    catBtns.forEach((b, j) => b.setAttribute('tabindex', b === btn ? '0' : '-1'));
    const scrollTarget = btn.dataset.category === 'lyrics' ? 'lyricsSearchInput' : btn.dataset.category === 'setlists' ? 'setlistSection' : 'albumsGrid';
    const scrollEl = document.getElementById(scrollTarget);
    window.scrollTo({ top: scrollEl.offsetTop - 100, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
  btn.addEventListener('keydown', e => {
    let next;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      next = catBtns[(idx + 1) % catBtns.length];
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      next = catBtns[(idx - 1 + catBtns.length) % catBtns.length];
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = catBtns[0];
    } else if (e.key === 'End') {
      e.preventDefault();
      next = catBtns[catBtns.length - 1];
    }
    if (next) {
      catBtns.forEach(b => b.setAttribute('tabindex', '-1'));
      next.setAttribute('tabindex', '0');
      next.focus();
    }
  });
});

// Feature pages (v4.7): /lyrics, /setlists, /top-40 and /my-shows are Netlify
// rewrites of this page (see _redirects). On those paths - or with ?view=<key>
// for local testing - the page shows only that feature under its own header.
const FEATURE_VIEWS = {
  // seo: the browser tab and search result title. The band's name leads; the song-title
  // names (Poets, Family Band) stay as the page heading (jD, 2026-11-21, SEO audit SEO-08)
  'lyrics': { category: 'lyrics', path: '/lyrics', label: 'Lyrics Search', title: 'Poets',
    seo: 'The Tragically Hip Lyrics Search - The Hip Handbook',
    desc: 'Search the lyrics of 188 songs by The Tragically Hip for a word or phrase you remember.' },
  'setlists': { category: 'setlists', path: '/setlists', label: 'Setlist Explorer', title: 'Family Band',
    seo: 'The Tragically Hip Setlists, Every Live Show - The Hip Handbook',
    desc: 'Browse all 1,364 live shows and appearances from 1985 to 2022 - 1,092 with setlists - by song, venue, city, tour, or year. Setlists from setlist.fm.' },
  'top-40': { category: 'top40', path: '/top-40', label: 'Fan-Ranked Top 40', title: 'The Tragically Hip Top Forty Countdown',
    seo: 'Fan-Ranked Top 40 Songs by The Tragically Hip',
    desc: 'The songs fans voted the best in the 2025 countdown, with every ranking from No. 1 to No. 169.' },
  'my-shows': { category: 'myshows', path: '/my-shows', label: 'My Concert History', title: 'In View',
    desc: 'Mark the shows by The Tragically Hip you were at and build yer own concert history.' },
};
const featureByCategory = {};
Object.keys(FEATURE_VIEWS).forEach(k => { featureByCategory[FEATURE_VIEWS[k].category] = FEATURE_VIEWS[k]; });

const activeView = (() => {
  const fromPath = location.pathname.replace(/^\/|\/$/g, '').replace(/\.html$/, '');
  const fromParam = new URLSearchParams(location.search).get('view');
  return FEATURE_VIEWS[fromPath] || FEATURE_VIEWS[fromParam] || null;
})();

if (activeView) {
  document.body.classList.add('view-mode');
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  setText('pageSubtitle', activeView.label);
  setText('pageTitle', activeView.title);
  setText('pageDesc', activeView.desc);
  document.title = activeView.seo || (activeView.label + ' (' + activeView.title + ') - The Hip Handbook');
  const canonical = document.querySelector('link[rel=canonical]');
  if (canonical) canonical.href = 'https://thehiphandbook.tthpods.com' + activeView.path;
}

// Initial render
// Default to studio, or handle deep links from index.html
try {
  // Check both query params and hash params (hash survives pretty-URL redirects)
  const params = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const rawCatParam = params.get('cat') || hashParams.get('cat');
  // Old links (discography.html#cat=setlists etc.) forward to the feature's own page
  if (!activeView && featureByCategory[rawCatParam]) {
    const q = params.get('q') || hashParams.get('q');
    location.replace(featureByCategory[rawCatParam].path + (q ? '?q=' + encodeURIComponent(q) : ''));
    throw new Error('redirecting');
  }
  const catParam = activeView ? activeView.category : rawCatParam;
  const albumParam = params.get('album') || hashParams.get('album');
  const songParam = params.get('song') || hashParams.get('song');
  if (songParam) {
    renderCategory(activeView ? activeView.category : 'studio');
    // Old #song=<title> permalinks forward to the song's own page when it has one
    findSongPage(songParam).then(slug => {
      if (slug) location.replace(songPagePath(slug));
      else openSongPermalink(songParam);
    });
  } else if (catParam === 'songsearch') {
    renderCategory('studio');
    const qParam = params.get('q') || hashParams.get('q');
    setTimeout(() => {
      initSongSearch();
      const searchEl = document.getElementById('songSearchInput');
      if (qParam) {
        searchEl.value = qParam;
        searchEl.dispatchEvent(new Event('input', {bubbles: true}));
        // Auto-select first suggestion after a brief delay
        setTimeout(() => {
          const firstOpt = document.querySelector('.song-search-option .opt-song');
          if (firstOpt) {
            const title = firstOpt.textContent;
            searchEl.value = title;
            document.getElementById('songSearchDropdown').classList.remove('open');
            renderSongResults(title);
          }
        }, 150);
      } else {
        searchEl.focus();
      }
    }, 100);
  } else if (catParam && categoryData[catParam]) {
    const lyricsQ = params.get('q') || hashParams.get('q');
    // /setlists?q=... (old #cat=setlists&q= links forward here): fill the search box
    // before the explorer's first render reads it (audit FUNC-06)
    const setlistSearchEl = document.getElementById('setlistSearch');
    if (catParam === 'setlists' && lyricsQ && setlistSearchEl) setlistSearchEl.value = lyricsQ;
    renderCategory(catParam);
    if (catParam === 'lyrics' && lyricsQ) {
      // Wait for the lyrics index to finish building, then run the query
      const tryLyricsQuery = (attempts) => {
        const input = document.getElementById('lyricsSearchInput');
        const btn = document.getElementById('lyricsSearchBtn');
        if (input && btn && !input.disabled) {
          input.value = lyricsQ;
          btn.click();
          input.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
        } else if (attempts > 0) {
          setTimeout(() => tryLyricsQuery(attempts - 1), 300);
        }
      };
      setTimeout(() => tryLyricsQuery(100), 200);
    }
    if (albumParam) {
      setTimeout(() => {
        // Case-insensitive, so an old link with "Up To Here Box Set" casing still opens it (audit BRAND-04)
        const wanted = albumParam.toLowerCase();
        const idx = categoryData[catParam].findIndex(a => a.title.toLowerCase() === wanted);
        if (idx >= 0) { currentAlbums = categoryData[catParam]; openModal(idx); }
      }, 50);
    }
  } else {
    renderCategory('studio');
  }
} catch(e) { if (e.message !== 'redirecting') console.error('Failed to render initial category:', e); }

// Initialize song search (input is always in header)
initSongSearch();

// History navigation: handle #song= / #cat= changes (back/forward + external links)
window.addEventListener('hashchange', function() {
  const hp = new URLSearchParams(location.hash.replace(/^#/, ''));
  const song = hp.get('song');
  const cat = hp.get('cat');
  if (song) {
    if (song !== currentSongView) openSongPermalink(song);
  } else if (currentSongView) {
    // Navigated back out of a song view - restore the page
    currentSongView = null;
    const input = document.getElementById('songSearchInput');
    if (input) input.value = '';
    document.getElementById('songSearchResults').style.display = 'none';
    setSearchModeChrome(false);
    renderCategory(cat && categoryData[cat] ? cat : (currentCategory || 'studio'));
  } else if (!activeView && featureByCategory[cat]) {
    location.href = featureByCategory[cat].path;
  } else if (cat && categoryData[cat] && cat !== currentCategory) {
    renderCategory(cat);
  }
});

// Handle #randomSong hash from index.html
if (location.hash === '#randomSong') {
  setTimeout(() => {
    document.getElementById('randomSongBtn').click();
    history.replaceState(null, '', location.pathname + location.search);
  }, 100);
}

// Solo Projects - member button handlers
document.querySelectorAll('.solo-member-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const member = soloProjects[btn.dataset.member];
    if (!member) return;
    document.getElementById('soloLanding').style.display = 'none';
    const memberView = document.getElementById('soloMemberView');
    memberView.style.display = '';
    document.getElementById('soloMemberTitle').textContent = member.name;
    document.getElementById('soloMemberBio').textContent = member.bio;
    const soloGrid = document.getElementById('soloGrid');
    soloGrid.innerHTML = '';
    member.albums.forEach(a => {
      const card = document.createElement('div');
      card.className = 'album-card';
      card.dataset.type = 'Solo';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
        card.innerHTML = `
        <div class="album-art"${a.img ? '' : ' style="background:#140038"'}>
          ${a.img ? `<img src="${a.img}" alt="" class="album-art-img" width="600" height="600" loading="lazy">` : ''}
        </div>
        <div class="album-info">
          <span class="album-info-hint">Details</span>
          <div class="album-name">${a.title}</div>
          <div style="font-size:0.72rem;color:var(--muted);margin-bottom:4px;">${a.credit}</div>
          <div class="album-bottom">
            <span>${a.year}</span>
            ${a.posthumous ? '<span class="type-badge" style="background:rgba(212,160,23,0.2);color:var(--text);">Posthumous</span>' : '<span class="type-badge">Solo</span>'}
          </div>
        </div>
      `;
      card.addEventListener('click', () => openSoloModal(a));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSoloModal(a); } });
      soloGrid.appendChild(card);
    });
    window.scrollTo({ top: memberView.offsetTop - 100, behavior: scrollBehavior() });
  });
});

document.getElementById('soloBackBtn').addEventListener('click', () => {
  document.getElementById('soloMemberView').style.display = 'none';
  document.getElementById('soloLanding').style.display = '';
  window.scrollTo({ top: document.getElementById('soloSection').offsetTop - 100, behavior: scrollBehavior() });
});

// Kitelink podcast episode URLs for TTHTop40 Countdown
// Road to the Top 40: 26 YouTube episodes covering ranks #169 down to #41
// (5 ranks per episode from #169; episode 26 covers #44-#41). Source:
// TTH Top 40.numbers episode markers + youtube.com playlist PLn39xJKACVcuypC-EBgd5H7OZXBxHeJNZ
const ROAD_PLAYLIST = 'PLn39xJKACVcuypC-EBgd5H7OZXBxHeJNZ';
const roadToTop40Videos = {
  1: 'vl5M0S4c5ww', 2: '0zkCFHOJCoM', 3: '4YwbxYdnUow', 4: 'ySRGFyAIbiQ', 5: '8ro97jndlT0',
  6: 'bPpzDPQAljk', 7: 'sN7djxeNy9k', 8: 'ZAY8YJwC5ts', 9: 'MQSZMm-Assw', 10: 'fv8PhznNAk0',
  11: 'uZrgjQqeBKU', 12: '4jYCXNvArjM', 13: '0G_XG0m0asU', 14: 'i2S0LFo6Yao', 15: 'JhdHXBVQoZU',
  16: 'MGVisL8d9K4', 17: 'nBuCZO73Tc4', 18: 'YDHyKbtLoN0', 19: 'EAasxG8SF9o', 20: 'CK4dnXf4exo',
  21: '9lSd9v7O3ws', 22: '9-eN62-spOk', 23: 'Z95EsVeQCaI', 24: 'n2Wd83_UubI', 25: '22MrVTgOqiU',
  26: '_Exw6Obk5pw'
};
function roadEpisodeForRank(rank) {
  if (rank < 41 || rank > 169) return null;
  const ep = rank <= 44 ? 26 : 25 - Math.floor((rank - 45) / 5);
  const videoId = roadToTop40Videos[ep];
  return videoId ? { ep, url: `https://www.youtube.com/watch?v=${videoId}&list=${ROAD_PLAYLIST}` } : null;
}

const top40PodcastURLs = {
  1: 'song1', 2: 'song2', 3: 'song3', 4: 'song4', 5: 'song5',
  6: 'song6', 7: 'song7', 8: 'song8', 9: 'song9', 10: 'song10',
  11: 'song11', 12: 'Song12', 13: 'song13', 14: 'Song14', 15: 'Song15',
  16: 'Song16', 17: 'song17', 18: 'Song18', 19: 'Song19', 20: 'Song20',
  21: 'Song21', 22: 'song22', 23: 'song23', 24: 'Song24', 25: 'Song25',
  26: 'Song26', 27: 'Song27', 28: 'Song-28', 29: 'Song29', 30: 'Song30',
  31: 'Song31', 32: 'Song32', 33: 'Song33', 34: 'Song34', 35: 'Song35',
  36: 'Song36', 37: 'Song37', 38: 'Song38', 39: 'Song39', 40: 'Song40'
};

// Render top 40 songs
const songsGrid = document.getElementById('songsGrid');
top40Songs.forEach(s => {
  const isTop10 = s.rank <= 10;
  const suffix = top40PodcastURLs[s.rank];
  const url = suffix ? `https://kite.link/${suffix}` : null;
  const el = document.createElement(url ? 'a' : 'div');
  el.className = 'song-row';
  if (url) {
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  }
  el.innerHTML = `
    <div class="song-rank ${isTop10 ? 'top10' : 'top40'}">No. ${s.rank}</div>
    <div class="song-info">
      <div class="song-title">'${s.title}'</div>
      <div class="song-meta">"${s.album}" · ${s.year}</div>
    </div>
    ${url ? '<svg class="song-podcast-icon" viewBox="0 0 24 24" fill="var(--red)"><path d="M12 1a9 9 0 00-9 9v7a3 3 0 003 3h1a2 2 0 002-2v-4a2 2 0 00-2-2H5v-2a7 7 0 0114 0v2h-2a2 2 0 00-2 2v4a2 2 0 002 2h1a3 3 0 003-3v-7a9 9 0 00-9-9z"/></svg>' : ''}
  `;
  if (url) { const hint = document.createElement('span'); hint.className = 'vh'; hint.textContent = ' - listen to The Tragically Hip Top Forty Countdown episode'; el.appendChild(hint); }
  songsGrid.appendChild(el);
});

// Render beyond-top-40 songs (#41-#169)
const beyondGrid = document.getElementById('beyondGrid');
beyondTop40.forEach(s => {
  const wrapper = document.createElement('div');
  const searchQ = encodeURIComponent(s.title + ' The Tragically Hip');
  const beyondSpotifyURL = spotifyTrackURLs[s.title] || `https://open.spotify.com/search/${searchQ}`;
  wrapper.innerHTML = `
    <div class="song-row expandable" role="button" tabindex="0">
      <div class="song-rank beyond">No. ${s.rank}</div>
      <div class="song-info">
        <div class="song-title">'${s.title}'<span class="vh"> - select to see streaming links</span></div>
        <div class="song-meta">"${s.album}"</div>
      </div>
      <svg class="song-expand-icon" viewBox="0 0 24 24" fill="var(--muted2)"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="song-stream-panel">
      ${(() => { const road = roadEpisodeForRank(s.rank); return road ? `<a href="${road.url}" target="_blank" rel="noopener noreferrer" class="stream-link" style="flex-basis:100%;color:var(--text);border-color:var(--gold);font-weight:600;" aria-label="Hear ${s.title} discussed on The Road to the Top 40, episode ${road.ep}">🎙 Road to the Top 40 - Episode ${road.ep}</a>` : ''; })()}
      <a href="https://music.apple.com/search?term=${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-apple">Apple Music</a>
      <a href="${beyondSpotifyURL}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-spotify">Spotify</a>
      <a href="https://tidal.com/search?q=${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-tidal">Tidal</a>
      <a href="https://music.youtube.com/search?q=${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-youtube">YouTube Music</a>
      <a href="https://music.amazon.com/search/${searchQ}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-amazon">Amazon Music</a>
    </div>
  `;
  const row = wrapper.querySelector('.song-row');
  const panel = wrapper.querySelector('.song-stream-panel');
  row.addEventListener('click', () => { panel.classList.toggle('open'); if (panel.classList.contains('open')) applyStreamPreference(panel); });
  row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); panel.classList.toggle('open'); if (panel.classList.contains('open')) applyStreamPreference(panel); } });
  beyondGrid.appendChild(wrapper);
});

// Beyond toggle
document.getElementById('beyondToggle').addEventListener('click', function() {
  const content = document.getElementById('beyondContent');
  const isOpen = content.classList.toggle('open');
  this.classList.toggle('open', isOpen);
  this.setAttribute('aria-expanded', isOpen);
});

// Album vote breakdown
(function renderAlbumBreakdown() {
  const container = document.getElementById('albumBreakdown');
  const albumOrder = ['Up to Here','Road Apples','Fully Completely','Day for Night','Trouble at the Henhouse','Phantom Power','Music @ Work','In Violet Light','In Between Evolution','World Container','We Are the Same','Now for Plan A','Man Machine Poem','The Tragically Hip'];
  const albumTracks = {};
  studioAlbums.forEach(a => { albumTracks[a.title] = a.tracks || []; });
  epAlbums.forEach(a => { albumTracks[a.title] = a.tracks || []; });

  const cards = albumOrder.map(albumName => {
    const tracks = albumTracks[albumName] || [];
    if (!tracks.length) return '';
    const voted = tracks.filter(t => top40Ranks.has(t));
    const unvoted = tracks.filter(t => !top40Ranks.has(t));
    const pct = Math.round((voted.length / tracks.length) * 100);

    const votedHtml = voted
      .sort((a, b) => top40Ranks.get(a) - top40Ranks.get(b))
      .map((t, i) => `<span class="voted${i % 2 ? ' alt' : ''}">No. ${top40Ranks.get(t)} ${t}</span>`)
      .join(' · ');
    const unvotedHtml = unvoted.map(t => `<span class="unvoted">${t}</span>`).join(' · ');

    return `<div class="breakdown-card">
      <div class="breakdown-album-name">${albumName}</div>
      <div class="breakdown-stats">${voted.length} of ${tracks.length} tracks voted (${pct}%)</div>
      <div class="breakdown-bar"><div class="breakdown-fill" style="width:${pct}%"></div></div>
      <div class="breakdown-tracks">${votedHtml}${unvotedHtml ? ' · ' + unvotedHtml : ''}</div>
    </div>`;
  }).join('');

  container.innerHTML = `
    <div class="breakdown-title">Album Vote Breakdown - Which Albums Got The Most Love?</div>
    <div class="breakdown-grid">${cards}</div>
  `;
})();

// Modal
const overlay = document.getElementById('overlay');
const modalClose = document.getElementById('modalClose');
let lastFocusedCard = null;

function openModal(i) {
  lastFocusedCard = document.activeElement;
  const a = currentAlbums[i];
  const singleTitles = getSingleTitles(a);

  const mArt = document.getElementById('mArt');
  if (a.img) {
    mArt.style.background = '';
    mArt.innerHTML = `<img src="${escapeHtml(a.img)}" alt="${escapeHtml(a.title)}" width="600" height="600" style="width:100%;height:100%;object-fit:cover;border-radius:8px;display:block;">`;
  } else {
    mArt.style.background = '#140038';
    mArt.innerHTML = '';
  }
  const mTitleEl = document.getElementById('mTitle');
  mTitleEl.textContent = a.title;
  mTitleEl.style.cursor = '';
  mTitleEl.onclick = null;
  document.getElementById('mSub').textContent = `${a.releaseDate || a.year} · ${a.num} of ${currentAlbums.length}`;

  const tagsEl = document.getElementById('mTags');
  tagsEl.innerHTML = `<span class="modal-tag red">${escapeHtml(a.type)}</span>`;
  if (a.chart !== '') {
    const isOne = /^No\. 1(?![0-9])/.test(a.chart);
    tagsEl.innerHTML += `<span class="modal-tag ${isOne ? 'gold' : 'dim'}">${isOne ? '<svg width="14" height="10" viewBox="0 0 3 2" style="vertical-align:-1px;margin-right:2px"><rect width="3" height="2" fill="#fff"/><rect x="1" width="1" height="2" fill="#C8102E"/><rect width="0.75" height="2" fill="#C8102E"/><rect x="2.25" width="0.75" height="2" fill="#C8102E"/></svg>' : ''}${a.chart}</span>`;
  }
  if (a.units !== '') tagsEl.innerHTML += `<span class="modal-tag dim">${a.units}</span>`;
  if (a.junoAwards) tagsEl.innerHTML += `<span class="modal-tag gold"><svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" style="vertical-align:-1px"><polygon points="12,2 15,9 22,9.5 17,14.5 18.5,22 12,18 5.5,22 7,14.5 2,9.5 9,9"/></svg> Juno Winner</span>`;

  const junoHtml = a.junoAwards ? `
    <div class="modal-section-title">Juno Awards</div>
    <ul class="singles-list" style="margin-bottom:24px">
      ${a.junoAwards.map(j => `
        <li class="single-item">
          <span class="single-rank t10"><svg width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)"><polygon points="12,2 15,9 22,9.5 17,14.5 18.5,22 12,18 5.5,22 7,14.5 2,9.5 9,9"/></svg></span>
          <span class="single-name">${j}</span>
        </li>
      `).join('')}
    </ul>
  ` : '';

  const factGrid = (a.label && a.label !== '') || (a.producer && a.producer !== '') || a.releaseDate ? `
    <div class="modal-fact-grid">
      ${a.releaseDate ? `<div class="modal-fact"><span class="fact-lbl">Released</span><span class="fact-val">${a.releaseDate}</span></div>` : ''}
      ${a.label && a.label !== '' ? `<div class="modal-fact"><span class="fact-lbl">Label</span><span class="fact-val">${a.label}</span></div>` : ''}
      ${a.producer && a.producer !== '' ? `<div class="modal-fact"><span class="fact-lbl">Producer</span><span class="fact-val">${a.producer}</span></div>` : ''}
    </div>
  ` : '';

  const singlesHtml = a.singles && a.singles.length ? `
    <div class="modal-section-title">Singles</div>
    <ul class="singles-list">
      ${a.singles.map(s => `
        <li class="single-item">
          <span class="single-rank ${rankClass(s.rank)}">${s.rank.startsWith('Road') ? 'Outside Top 40' : s.rank}</span>
          ${s.spotifyTrackURL
            ? `<a href="${s.spotifyTrackURL}" target="_blank" rel="noopener noreferrer" class="single-name single-link" aria-label="${s.title} - play on Spotify">${s.title}</a>`
            : `<span class="single-name">${s.title}</span>`
          }
        </li>
      `).join('')}
    </ul>
  ` : '';

  // One row per track. Bonus tracks (a.bonusTracks) get the same row with no track number.
  const trackRow = (t, num) => `
        <li class="track-flip-container">
          <div class="track-flip-inner">
            <div class="track-flip-front track-item clickable" data-album="${a.title.replace(/"/g, '&quot;')}" data-track="${t.replace(/"/g, '&quot;')}">
              <button type="button" class="track-flip-open" aria-expanded="false">
              <span class="track-num">${num}</span>
              <span class="track-name">${t}</span>
              ${singleTitles.has(t) ? '<span class="track-single-dot" title="Released as single"></span>' : ''}
              ${top40Ranks.has(t) ? `<span class="track-top40-badge${top40Ranks.get(t) > 40 ? ' beyond' : ''}" title="The Tragically Hip Top Forty Countdown - No. ${top40Ranks.get(t)}">No. ${top40Ranks.get(t)}</span>` : '<span class="track-top40-badge" style="visibility:hidden">No. 00</span>'}
              <span class="track-flip-hint">LIVE STATS &#8635;</span>
              </button>
              <button type="button" class="track-stream-icon" aria-label="Stream ${t.replace(/"/g, '&quot;')}" title="Stream this track"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></button>
            </div>
            <div class="track-flip-back" role="region" aria-label="Live stats: ${t.replace(/"/g, '&quot;')}" inert><div class="track-flip-data"></div><button type="button" class="track-flip-close">Back</button></div>
          </div>
        </li>
      `;
  const bonus = Array.isArray(a.bonusTracks) ? a.bonusTracks : [];
  // Both lists sit in one #modalTracksList box, so opening a card in one closes a card in the other
  const tracksHtml = a.tracks && a.tracks.length ? `
    <div id="modalTracksList">
    <div class="modal-section-title">Tracks</div>
    <ul class="tracks-list">
      ${a.tracks.map((t, idx) => trackRow(t, idx + 1)).join('')}
    </ul>
    ${bonus.length ? `
    <div class="modal-section-title" style="margin-top:24px">${escapeHtml(a.bonusNote ? 'Bonus tracks - ' + a.bonusNote : 'Bonus tracks')}</div>
    <ul class="tracks-list">
      ${bonus.map(t => trackRow(t, '')).join('')}
    </ul>` : ''}
    </div>
  ` : '';

  const descHtml = a.desc ? `<p class="modal-desc">${escapeHtml(a.desc)}</p>` : '';

  const streamLinks = `
    <div class="stream-links">
      ${a.appleMusicURL ? `<a href="${a.appleMusicURL}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-apple">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.997 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.988c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v11.81c.01.14.017.28.026.42.05.776.137 1.546.44 2.275.54 1.297 1.478 2.215 2.78 2.763.46.19.94.3 1.44.37.37.05.74.08 1.11.1h12.96c.39-.02.78-.05 1.17-.1.72-.1 1.41-.3 2.04-.63 1.15-.6 1.97-1.5 2.46-2.71.2-.5.32-1.01.39-1.54.05-.37.08-.74.09-1.12V6.125zm-3.15 8.076c-.02.37-.13.73-.33 1.06-.37.6-.92.97-1.59 1.14-.39.1-.79.14-1.19.13-.39-.01-.78-.06-1.16-.14-.5-.1-.98-.26-1.45-.44-.96-.37-1.87-.84-2.72-1.42-.56-.38-1.09-.8-1.58-1.26-.65-.62-1.24-1.3-1.73-2.06-.41-.62-.76-1.28-1.02-1.98-.2-.55-.35-1.12-.41-1.71-.05-.48-.03-.95.1-1.41.22-.79.69-1.37 1.41-1.71.33-.15.68-.22 1.04-.23.23-.01.45.03.67.1.32.11.59.31.84.53.19.18.37.37.55.56l.29.32c.23.27.34.59.35.94 0 .35-.09.67-.29.96-.16.23-.35.44-.55.64-.14.14-.29.28-.43.42-.21.2-.21.2-.14.48.13.48.37.91.65 1.31.49.7 1.08 1.3 1.78 1.78.2.14.42.26.65.35.14.06.28.08.43.03.1-.03.18-.1.26-.17.23-.22.46-.44.68-.67.32-.33.7-.49 1.15-.44.33.03.62.16.87.38.28.24.55.49.82.74.26.24.52.48.77.73.27.27.42.6.43.99z"/></svg>
        Apple Music</a>` : ''}
      ${a.spotifyAlbumURL ? `<a href="${a.spotifyAlbumURL}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-spotify">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><use href="#spotify-icon"/></svg>
        Spotify</a>` : ''}
      <a href="https://tidal.com/search?q=${encodeURIComponent(a.title + ' The Tragically Hip')}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-tidal">Tidal</a>
      <a href="https://music.youtube.com/search?q=${encodeURIComponent(a.title + ' The Tragically Hip')}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-youtube">YouTube Music</a>
      <a href="https://music.amazon.com/search/${encodeURIComponent(a.title + ' The Tragically Hip')}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-amazon">Amazon Music</a>
      <a href="https://thehip.com/pages/listen" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-hip">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        Buy at TheHip.com</a>
    </div>
  `;

  document.getElementById('mBody').innerHTML = `
    ${descHtml}
    ${streamLinks}
    ${factGrid}
    ${junoHtml}
    ${singlesHtml}
    ${tracksHtml}
  `;
  applyStreamPreference(document.getElementById('mBody').querySelector('.stream-links'));
  initTrackStreaming(document.getElementById('modalTracksList'));

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.querySelector('header').inert = true;
  document.querySelector('main').inert = true;
  document.querySelector('footer').inert = true;
  modalClose.focus();
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  document.querySelector('header').inert = false;
  document.querySelector('main').inert = false;
  document.querySelector('footer').inert = false;
  if (lastFocusedCard && lastFocusedCard.isConnected) {
    lastFocusedCard.focus();
  }
  lastFocusedCard = null;
}

function openSoloModal(album) {
  lastFocusedCard = document.activeElement;
  const a = album;

  const mArt = document.getElementById('mArt');
  if (a.img) {
    mArt.style.background = '';
    mArt.innerHTML = `<img src="${escapeHtml(a.img)}" alt="${escapeHtml(a.title)}" width="600" height="600" style="width:100%;height:100%;object-fit:cover;border-radius:8px;display:block;">`;
  } else {
    mArt.style.background = '#140038';
    mArt.innerHTML = '';
  }
  document.getElementById('mTitle').textContent = a.title;
  document.getElementById('mSub').textContent = `${a.year} · ${a.credit}`;

  const tagsEl = document.getElementById('mTags');
  tagsEl.innerHTML = `<span class="modal-tag red">Solo</span>`;
  if (a.posthumous) tagsEl.innerHTML += `<span class="modal-tag gold">Posthumous</span>`;

  const descHtml = a.notes ? `<p class="modal-desc">${escapeHtml(a.notes)}</p>` : '';

  const searchArtist = a.credit.replace(/&amp;/g, '&');
  const searchQuery = encodeURIComponent(a.title + ' ' + searchArtist);
  const streamLinks = `
    <div class="stream-links">
      <a href="https://music.apple.com/search?term=${searchQuery}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-apple">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.997 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.988c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v11.81c.01.14.017.28.026.42.05.776.137 1.546.44 2.275.54 1.297 1.478 2.215 2.78 2.763.46.19.94.3 1.44.37.37.05.74.08 1.11.1h12.96c.39-.02.78-.05 1.17-.1.72-.1 1.41-.3 2.04-.63 1.15-.6 1.97-1.5 2.46-2.71.2-.5.32-1.01.39-1.54.05-.37.08-.74.09-1.12V6.125zm-3.15 8.076c-.02.37-.13.73-.33 1.06-.37.6-.92.97-1.59 1.14-.39.1-.79.14-1.19.13-.39-.01-.78-.06-1.16-.14-.5-.1-.98-.26-1.45-.44-.96-.37-1.87-.84-2.72-1.42-.56-.38-1.09-.8-1.58-1.26-.65-.62-1.24-1.3-1.73-2.06-.41-.62-.76-1.28-1.02-1.98-.2-.55-.35-1.12-.41-1.71-.05-.48-.03-.95.1-1.41.22-.79.69-1.37 1.41-1.71.33-.15.68-.22 1.04-.23.23-.01.45.03.67.1.32.11.59.31.84.53.19.18.37.37.55.56l.29.32c.23.27.34.59.35.94 0 .35-.09.67-.29.96-.16.23-.35.44-.55.64-.14.14-.29.28-.43.42-.21.2-.21.2-.14.48.13.48.37.91.65 1.31.49.7 1.08 1.3 1.78 1.78.2.14.42.26.65.35.14.06.28.08.43.03.1-.03.18-.1.26-.17.23-.22.46-.44.68-.67.32-.33.7-.49 1.15-.44.33.03.62.16.87.38.28.24.55.49.82.74.26.24.52.48.77.73.27.27.42.6.43.99z"/></svg>
        Apple Music</a>
      <a href="https://open.spotify.com/search/${searchQuery}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-spotify">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><use href="#spotify-icon"/></svg>
        Spotify</a>
      <a href="https://tidal.com/search?q=${searchQuery}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-tidal">Tidal</a>
      <a href="https://music.youtube.com/search?q=${searchQuery}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-youtube">YouTube Music</a>
      <a href="https://music.amazon.com/search/${searchQuery}" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-amazon">Amazon Music</a>
      ${/downie|goddamned|country of miracles|sadies/i.test(a.credit) ? `<a href="https://gordieland.com" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-hip">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        Buy at Gordieland.com</a>` : `<a href="https://thehip.com/pages/listen" target="_blank" rel="noopener noreferrer" class="stream-link stream-link-hip">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        Buy at TheHip.com</a>`}
    </div>
  `;

  const tracksHtml = a.tracks && a.tracks.length ? `
    <div class="modal-section-title">Tracks</div>
    <ul class="tracks-list" id="soloTracksList">
      ${a.tracks.map((t, idx) => `
        <li class="track-flip-container">
          <div class="track-flip-inner">
            <div class="track-flip-front track-item clickable" data-album="${a.title.replace(/"/g, '&quot;')}" data-track="${t.replace(/"/g, '&quot;')}">
              <button type="button" class="track-flip-open" aria-expanded="false">
              <span class="track-num">${idx + 1}</span>
              <span class="track-name">${t}</span>
              <span class="track-flip-hint">LIVE STATS &#8635;</span>
              </button>
              <button type="button" class="track-stream-icon" aria-label="Stream ${t.replace(/"/g, '&quot;')}" title="Stream this track"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></button>
            </div>
            <div class="track-flip-back" role="region" aria-label="Live stats: ${t.replace(/"/g, '&quot;')}" inert><div class="track-flip-data"></div><button type="button" class="track-flip-close">Back</button></div>
          </div>
        </li>
      `).join('')}
    </ul>
  ` : '';

  document.getElementById('mBody').innerHTML = `
    ${descHtml}
    ${streamLinks}
    ${tracksHtml}
  `;
  applyStreamPreference(document.getElementById('mBody').querySelector('.stream-links'));
  initTrackStreaming(document.getElementById('soloTracksList'));

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.querySelector('header').inert = true;
  document.querySelector('main').inert = true;
  document.querySelector('footer').inert = true;
  modalClose.focus();
}

modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Focus trap fallback for browsers without inert support
overlay.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const focusable = overlay.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

// Inline-handler cleanup (v4.2): bind buttons that previously used onclick attributes
(function() {
  const signOut = document.getElementById('myShowsSignOutBtn');
  if (signOut) signOut.addEventListener('click', () => { if (window.TTHMember) window.TTHMember.signOut(); });
  const goSetlists = document.getElementById('myShowsGotoSetlists');
  if (goSetlists) goSetlists.addEventListener('click', () => {
    // Setlist Explorer has its own page since v4.7
    location.href = FEATURE_VIEWS['setlists'].path;
  });
})();
