// MOCK DATA — the videos page is not connected to YouTube yet.
// Replace `getVideos()` with a call to the YouTube Data API (or a feed built
// at deploy time) that returns the same shape, newest first:
//   { id, title, series, speaker, passage, date (YYYY-MM-DD), duration (seconds), url }

const CHANNEL_URL = "https://www.youtube.com/channel/UCniNf2Qt4T3aHlLk1KOausw";

// Sermon series, newest first. Each runs for `weeks` Sundays.
const SERIES = [
  {
    name: "Advent",
    weeks: 1,
    sermons: [["Prepare the way", "Luke 3:1–6"]],
  },
  {
    name: "Philippians",
    weeks: 8,
    sermons: [
      ["Partners in the Gospel", "Philippians 1:1–11"],
      ["To live is Christ", "Philippians 1:12–30"],
      ["The mind of Christ", "Philippians 2:1–11"],
      ["Shining like stars", "Philippians 2:12–30"],
      ["Knowing Christ", "Philippians 3:1–11"],
      ["Pressing on", "Philippians 3:12–21"],
      ["Rejoice in the Lord always", "Philippians 4:1–9"],
      ["Content in all things", "Philippians 4:10–23"],
    ],
  },
  {
    name: "The Psalms",
    weeks: 6,
    sermons: [
      ["The two ways", "Psalm 1"],
      ["The Lord is my shepherd", "Psalm 23"],
      ["Create in me a clean heart", "Psalm 51"],
      ["Our refuge and strength", "Psalm 46"],
      ["Lord, you have been our dwelling place", "Psalm 90"],
      ["Let everything praise the Lord", "Psalm 150"],
    ],
  },
  {
    name: "Gospel of Mark",
    weeks: 12,
    sermons: [
      ["The beginning of the good news", "Mark 1:1–15"],
      ["Follow me", "Mark 1:16–39"],
      ["Who can forgive sins?", "Mark 2:1–12"],
      ["Lord of the Sabbath", "Mark 2:23–3:6"],
      ["The parable of the sower", "Mark 4:1–20"],
      ["Even the wind and waves obey him", "Mark 4:35–41"],
      ["Who do you say I am?", "Mark 8:27–38"],
      ["The transfiguration", "Mark 9:2–13"],
      ["The first will be last", "Mark 10:32–45"],
      ["Blind Bartimaeus", "Mark 10:46–52"],
      ["The greatest commandment", "Mark 12:28–34"],
      ["He is risen", "Mark 16:1–8"],
    ],
  },
  {
    name: "Ruth",
    weeks: 4,
    sermons: [
      ["Where you go I will go", "Ruth 1"],
      ["Under his wings", "Ruth 2"],
      ["The redeemer", "Ruth 3"],
      ["From emptiness to fullness", "Ruth 4"],
    ],
  },
  {
    name: "Ephesians",
    weeks: 10,
    sermons: [
      ["Every spiritual blessing", "Ephesians 1:1–14"],
      ["Alive in Christ", "Ephesians 2:1–10"],
      ["One new humanity", "Ephesians 2:11–22"],
      ["The mystery revealed", "Ephesians 3:1–13"],
      ["How wide and long and high and deep", "Ephesians 3:14–21"],
      ["One body, one Spirit", "Ephesians 4:1–16"],
      ["Put on the new self", "Ephesians 4:17–32"],
      ["Walk in love", "Ephesians 5:1–21"],
      ["Households in Christ", "Ephesians 5:22–6:9"],
      ["The armour of God", "Ephesians 6:10–24"],
    ],
  },
  {
    name: "Promises of the King",
    weeks: 4,
    sermons: [
      ["The promised King", "Isaiah 9:1–7"],
      ["A shoot from Jesse", "Isaiah 11:1–10"],
      ["Comfort my people", "Isaiah 40:1–11"],
      ["Emmanuel, God with us", "Matthew 1:18–25"],
    ],
  },
  {
    name: "James",
    weeks: 5,
    sermons: [
      ["Trials and wisdom", "James 1:1–18"],
      ["Doers of the word", "James 1:19–27"],
      ["Faith that works", "James 2:14–26"],
      ["Taming the tongue", "James 3:1–12"],
      ["The prayer of faith", "James 5:7–20"],
    ],
  },
  {
    name: "Jonah",
    weeks: 4,
    sermons: [
      ["Running from God", "Jonah 1"],
      ["Salvation belongs to the Lord", "Jonah 2"],
      ["A city repents", "Jonah 3"],
      ["The God of compassion", "Jonah 4"],
    ],
  },
  {
    name: "Acts",
    weeks: 12,
    sermons: [
      ["You will be my witnesses", "Acts 1:1–11"],
      ["The Spirit is poured out", "Acts 2:1–21"],
      ["The first church", "Acts 2:42–47"],
      ["No other name", "Acts 4:1–22"],
      ["Stephen's witness", "Acts 7:54–8:3"],
      ["Philip and the Ethiopian", "Acts 8:26–40"],
      ["The road to Damascus", "Acts 9:1–19"],
      ["God shows no partiality", "Acts 10:34–48"],
      ["Sent out", "Acts 13:1–12"],
      ["The unknown god", "Acts 17:16–34"],
      ["Finishing the race", "Acts 20:17–38"],
      ["Unhindered", "Acts 28:16–31"],
    ],
  },
  {
    name: "1 John",
    weeks: 5,
    sermons: [
      ["Walking in the light", "1 John 1:1–2:2"],
      ["Children of God", "1 John 3:1–10"],
      ["Love one another", "1 John 3:11–24"],
      ["God is love", "1 John 4:7–21"],
      ["That you may know", "1 John 5:1–21"],
    ],
  },
  {
    name: "Genesis",
    weeks: 12,
    sermons: [
      ["In the beginning", "Genesis 1:1–2:3"],
      ["Very good", "Genesis 2:4–25"],
      ["The fall", "Genesis 3"],
      ["Am I my brother's keeper?", "Genesis 4:1–16"],
      ["Noah found favour", "Genesis 6:5–22"],
      ["The rainbow promise", "Genesis 9:1–17"],
      ["The tower of Babel", "Genesis 11:1–9"],
      ["The call of Abram", "Genesis 12:1–9"],
      ["Count the stars", "Genesis 15"],
      ["The Lord will provide", "Genesis 22:1–19"],
      ["Jacob wrestles with God", "Genesis 32:22–32"],
      ["God meant it for good", "Genesis 50:15–26"],
    ],
  },
];

// Guest speakers take a Sunday now and then; everything else is the pastor.
const GUEST_SUNDAYS = new Set([5, 13, 22, 31, 40, 52, 61, 74]);
const GUEST = "Guest speaker";

const PASTOR = "Auke Rienstra";

/** Deterministic "random" duration between 1:15:00 and 1:40:00. */
function duration(index) {
  const minutes = 75 + ((index * 37) % 25);
  const seconds = (index * 53) % 60;
  return minutes * 60 + seconds;
}

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

function buildVideos() {
  const videos = [];
  // Most recent Sunday stream (the week of 2026-12-06), then one per week back.
  const sunday = new Date(Date.UTC(2026, 11, 6));
  let index = 0;

  for (const series of SERIES) {
    for (let week = 0; week < series.weeks; week += 1) {
      const [title, passage] = series.sermons[week];
      videos.push({
        id: `mock-${index + 1}`,
        title,
        series: series.name,
        speaker: GUEST_SUNDAYS.has(index) ? GUEST : PASTOR,
        passage,
        date: isoDate(sunday),
        duration: duration(index),
        url: CHANNEL_URL,
      });
      sunday.setUTCDate(sunday.getUTCDate() - 7);
      index += 1;
    }
  }

  return videos;
}

/** All videos, newest first. Async so it can become a real fetch later. */
export async function getVideos() {
  return buildVideos();
}
