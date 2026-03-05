import db from "./db";

// Clear existing data
db.exec("DELETE FROM photos; DELETE FROM videos; DELETE FROM events; DELETE FROM idols;");

// Idol info
db.prepare(
  `INSERT INTO idols (name, "group", birthday, agency) VALUES (?, ?, ?, ?)`
).run("Karina", "aespa", "2000-04-11", "SM Entertainment");

// Photos (picsum placeholders — replace with real image URLs)
const insertPhoto = db.prepare(
  `INSERT INTO photos (title, image_url, category, source, date) VALUES (?, ?, ?, ?, ?)`
);

const photos = [
  ["Vogue Korea 2024", "https://picsum.photos/seed/kv1/800/1000", "Photoshoots", "Vogue Korea", "2024-01-15"],
  ["Elle Korea Feb", "https://picsum.photos/seed/kv2/800/1000", "Photoshoots", "Elle Korea", "2024-02-20"],
  ["Burberry Campaign", "https://picsum.photos/seed/kv3/800/1000", "Photoshoots", "Burberry", "2024-03-10"],
  ["W Korea April", "https://picsum.photos/seed/kv4/800/1000", "Photoshoots", "W Korea", "2024-04-05"],
  ["Allure Korea", "https://picsum.photos/seed/kv5/800/1000", "Photoshoots", "Allure Korea", "2023-11-10"],
  ["Incheon Airport Jan", "https://picsum.photos/seed/ka1/800/1000", "Airport", "Fan", "2024-01-05"],
  ["CDG Airport Feb", "https://picsum.photos/seed/ka2/800/1000", "Airport", "Fan", "2024-02-12"],
  ["LAX Arrival Mar", "https://picsum.photos/seed/ka3/800/1000", "Airport", "Fan", "2024-03-22"],
  ["Gimpo Departure", "https://picsum.photos/seed/ka4/800/1000", "Airport", "Fan", "2024-04-01"],
  ["Narita Airport", "https://picsum.photos/seed/ka5/800/1000", "Airport", "Fan", "2023-12-15"],
  ["Smtown Live 2023", "https://picsum.photos/seed/kp1/800/1000", "Performances", "Fan", "2023-12-30"],
  ["Spicy Stage MBC", "https://picsum.photos/seed/kp2/800/1000", "Performances", "MBC", "2023-10-07"],
  ["Year End Concert", "https://picsum.photos/seed/kp3/800/1000", "Performances", "SBS", "2023-12-25"],
  ["Melon Fansign", "https://picsum.photos/seed/kf1/800/1000", "Fansigns", "Fan", "2024-02-14"],
  ["Samsung Fansign", "https://picsum.photos/seed/kf2/800/1000", "Fansigns", "Fan", "2024-01-28"],
  ["Running Man Ep", "https://picsum.photos/seed/ky1/800/1000", "Variety Shows", "SBS", "2023-11-12"],
  ["Weekly Idol", "https://picsum.photos/seed/ky2/800/1000", "Variety Shows", "MBC", "2023-09-20"],
  ["Knowing Bros", "https://picsum.photos/seed/ky3/800/1000", "Variety Shows", "JTBC", "2024-02-03"],
];

for (const photo of photos) {
  insertPhoto.run(...(photo as [string, string, string, string, string]));
}

// Videos
const insertVideo = db.prepare(
  `INSERT INTO videos (title, youtube_id, category, date) VALUES (?, ?, ?, ?)`
);

const videos = [
  ["aespa 'Black Mamba' MV", "rMECBSCbECA", "Music Videos", "2020-11-17"],
  ["aespa 'Next Level' MV", "4TWR90KJl84", "Music Videos", "2021-05-17"],
  ["aespa 'Savage' MV", "Ko9SKyS-pKE", "Music Videos", "2021-10-05"],
  ["aespa 'Girls' MV", "nOWvGEIzsBs", "Music Videos", "2022-07-08"],
  ["aespa 'Spicy' MV", "GYn-TODwXiA", "Music Videos", "2023-05-08"],
  ["aespa 'Armageddon' MV", "J1mONxs-aV4", "Music Videos", "2024-05-27"],
  ["Karina Fancam - Black Mamba MAMA 2021", "dQw4w9WgXcQ", "Fancams", "2021-12-11"],
  ["Karina Fancam - Savage SBS Gayo", "dQw4w9WgXcQ", "Fancams", "2021-12-25"],
  ["Karina Interview - Vogue Korea", "dQw4w9WgXcQ", "Interviews", "2024-01-20"],
  ["aespa Documentary - Beyond the Metaverse", "dQw4w9WgXcQ", "Interviews", "2023-03-15"],
  ["Running Man Ep 630 Highlight", "dQw4w9WgXcQ", "Variety Shows", "2023-11-12"],
];

for (const video of videos) {
  insertVideo.run(...(video as [string, string, string, string]));
}

// Events / Timeline
const insertEvent = db.prepare(
  `INSERT INTO events (title, type, date, description) VALUES (?, ?, ?, ?)`
);

const events = [
  ["SM Entertainment Trainee", "Milestone", "2016-01-01", "Karina begins her journey as an SM trainee, training for years before debut."],
  ["aespa Debut — Black Mamba", "Debut", "2020-11-17", "aespa makes their groundbreaking debut with Black Mamba, introducing the revolutionary concept of AI avatar (ae) companions."],
  ["Next Level Goes Viral", "Release", "2021-05-17", "Next Level becomes a massive cultural phenomenon, blending future-bass, trap, and Y2K nostalgia into an era-defining track."],
  ["Savage Mini Album", "Release", "2021-10-05", "Savage — aespa's first mini album — drops with a darker, more complex concept, cementing their artistic identity."],
  ["MAMA 2021 Performance", "Milestone", "2021-12-11", "aespa delivers a stunning MAMA performance, showcasing Karina's stage presence to the world."],
  ["Girls — First Full Album", "Release", "2022-07-08", "aespa's first full album 'Girls' drops, featuring stadium-ready anthems and ambitious production."],
  ["Coachella 2023", "Milestone", "2023-04-14", "aespa becomes the first K-pop girl group to perform at Coachella, bringing the metaverse to the desert stage."],
  ["MY WORLD — 4th Mini Album", "Release", "2023-05-08", "Spicy era begins with MY WORLD, showcasing a confident, fiery new chapter for aespa."],
  ["Burberry Global Ambassador", "Milestone", "2024-01-01", "Karina becomes the global ambassador for Burberry, cementing her status as a fashion icon."],
  ["Armageddon — Full Album II", "Release", "2024-05-27", "aespa's second full album 'Armageddon' — their most ambitious, genre-blending work to date."],
];

for (const event of events) {
  insertEvent.run(...(event as [string, string, string, string]));
}

console.log("Database initialized with seed data!");
