const sampleShows = [
  {
    id: "a-beautiful-noise-the-neil-diamond-musical",
    title: "A Beautiful Noise, The Neil Diamond Musical",
    type: "Musical",
    theatre: "Unknown Theatre",
    openingDate: "2022-11-06",
    closingDate: "2024-06-30",
    runLengthWeeks: 87,
    theatreCapacity: 1153,
    avgTicketPrice: 138.85,
    peakWeeklyGross: 1447503.25,
    totalCumulativeGross: 78586853.11,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 1223279.27
  },
  {
    id: "a-strange-loop",
    title: "A Strange Loop",
    type: "Musical",
    theatre: "Lyceum Theatre",
    openingDate: "2022-04-17",
    closingDate: "2023-01-15",
    runLengthWeeks: 40,
    theatreCapacity: 922,
    avgTicketPrice: 101.68,
    peakWeeklyGross: 955590.8,
    totalCumulativeGross: 24673683.4,
    tags: ["Musical", "Original"],
    sampleMonthGross: 955590.8
  },
  {
    id: "almost-famous",
    title: "Almost Famous",
    type: "Musical",
    theatre: "Bernard B. Jacobs Theatre",
    openingDate: "2022-10-09",
    closingDate: "2023-01-08",
    runLengthWeeks: 14,
    theatreCapacity: 1027,
    avgTicketPrice: 116.38,
    peakWeeklyGross: 1055041.66,
    totalCumulativeGross: 10191812.66,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 886112.13
  },
  {
    id: "bad-cinderella",
    title: "Bad Cinderella",
    type: "Musical",
    theatre: "Imperial Theatre",
    openingDate: "2023-02-19",
    closingDate: "2023-06-04",
    runLengthWeeks: 16,
    theatreCapacity: 1398,
    avgTicketPrice: 65.79,
    peakWeeklyGross: 684821.65,
    totalCumulativeGross: 8107112.98,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 384017
  },
  {
    id: "bob-fosses-dancin",
    title: "Bob Fosse's Dancin'",
    type: "Musical",
    theatre: "Music Box Theatre",
    openingDate: "2023-03-05",
    closingDate: "2023-05-14",
    runLengthWeeks: 11,
    theatreCapacity: 989,
    avgTicketPrice: 95.77,
    peakWeeklyGross: 678146.7,
    totalCumulativeGross: 5744416.08,
    tags: ["Musical", "Revival", "Limited Run"],
    sampleMonthGross: 678146.7
  },
  {
    id: "boop-the-betty-boop-musical",
    title: "Boop! The Betty Boop Musical",
    type: "Musical",
    theatre: "Unknown Theatre",
    openingDate: "2025-03-16",
    closingDate: "2025-03-23",
    runLengthWeeks: 2,
    theatreCapacity: 1137,
    avgTicketPrice: 71.75,
    peakWeeklyGross: 530076.5,
    totalCumulativeGross: 933732.3,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 530076.5
  },
  {
    id: "boop-the-musical",
    title: "Boop! The Musical",
    type: "Musical",
    theatre: "Broadhurst Theatre",
    openingDate: "2025-03-30",
    closingDate: "2025-07-13",
    runLengthWeeks: 16,
    theatreCapacity: 1137,
    avgTicketPrice: 74.31,
    peakWeeklyGross: 833724.39,
    totalCumulativeGross: 8819763.79,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 833724.39
  },
  {
    id: "buena-vista-social-club",
    title: "Buena Vista Social Club",
    type: "Musical",
    theatre: "Gerald Schoenfeld Theatre",
    openingDate: "2025-02-23",
    closingDate: "2026-04-12",
    runLengthWeeks: 60,
    theatreCapacity: 1049,
    avgTicketPrice: 129.16,
    peakWeeklyGross: 1403358.5,
    totalCumulativeGross: 62077047.73,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 909695.28
  },
  {
    id: "cats",
    title: "Cats",
    type: "Musical",
    theatre: "Neil Simon Theatre",
    openingDate: "2016-07-17",
    closingDate: "2017-12-31",
    runLengthWeeks: 77,
    theatreCapacity: 1375,
    avgTicketPrice: 94.2,
    peakWeeklyGross: 1826206.4,
    totalCumulativeGross: 65624072,
    tags: ["Musical", "Revival", "Long Running"],
    sampleMonthGross: 1826206.4
  },
  {
    id: "dead-outlaw",
    title: "Dead Outlaw",
    type: "Musical",
    theatre: "Longacre Theatre",
    openingDate: "2025-04-13",
    closingDate: "2025-06-29",
    runLengthWeeks: 12,
    theatreCapacity: 1048,
    avgTicketPrice: 74.78,
    peakWeeklyGross: 681011.7,
    totalCumulativeGross: 5593340.98,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 681011.7
  },
  {
    id: "death-becomes-her",
    title: "Death Becomes Her",
    type: "Musical",
    theatre: "Lunt-Fontanne Theatre",
    openingDate: "2024-10-27",
    closingDate: "2026-04-12",
    runLengthWeeks: 77,
    theatreCapacity: 1491,
    avgTicketPrice: 110.15,
    peakWeeklyGross: 1629743.1,
    totalCumulativeGross: 93621168.31,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 1043575.9
  },
  {
    id: "gutenberg-the-musical",
    title: "Gutenberg! The Musical!",
    type: "Musical",
    theatre: "James Earl Jones Theatre",
    openingDate: "2023-09-17",
    closingDate: "2024-01-28",
    runLengthWeeks: 20,
    theatreCapacity: 1068,
    avgTicketPrice: 126.2,
    peakWeeklyGross: 1462226.84,
    totalCumulativeGross: 19384438.32,
    tags: ["Musical", "Limited Run", "Star-Led"],
    sampleMonthGross: 1462226.84
  },
  {
    id: "harmony",
    title: "Harmony",
    type: "Musical",
    theatre: "Barrymore Theatre",
    openingDate: "2023-10-22",
    closingDate: "2024-02-04",
    runLengthWeeks: 16,
    theatreCapacity: 1028,
    avgTicketPrice: 96.05,
    peakWeeklyGross: 853054.5,
    totalCumulativeGross: 9097352.24,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 853054.5
  },
  {
    id: "hells-kitchen",
    title: "Hell's Kitchen",
    type: "Musical",
    theatre: "Shubert Theatre",
    openingDate: "2024-03-31",
    closingDate: "2026-04-12",
    runLengthWeeks: 100,
    theatreCapacity: 1457,
    avgTicketPrice: 109.45,
    peakWeeklyGross: 1800887.57,
    totalCumulativeGross: 115896261.03,
    tags: ["Musical", "Original", "Long Running"],
    sampleMonthGross: 1055971.13
  },
  {
    id: "here-lies-love",
    title: "Here Lies Love",
    type: "Musical",
    theatre: "Broadway Theatre",
    openingDate: "2023-06-18",
    closingDate: "2023-11-26",
    runLengthWeeks: 24,
    theatreCapacity: 1101,
    avgTicketPrice: 95.88,
    peakWeeklyGross: 970110.86,
    totalCumulativeGross: 16445971.98,
    tags: ["Musical", "Original"],
    sampleMonthGross: 970110.86
  },
  {
    id: "how-to-dance-in-ohio",
    title: "How To Dance In Ohio",
    type: "Musical",
    theatre: "Belasco Theatre",
    openingDate: "2023-11-19",
    closingDate: "2024-02-11",
    runLengthWeeks: 13,
    theatreCapacity: 989,
    avgTicketPrice: 72.01,
    peakWeeklyGross: 797305.43,
    totalCumulativeGross: 5505348.77,
    tags: ["Musical", "Original", "Limited Run"],
    sampleMonthGross: 797305.43
  },
  {
    id: "illinoise",
    title: "Illinoise",
    type: "Musical",
    theatre: "St. James Theatre",
    openingDate: "2024-04-28",
    closingDate: "2024-08-11",
    runLengthWeeks: 16,
    theatreCapacity: 1337,
    avgTicketPrice: 89.12,
    peakWeeklyGross: 1167158.55,
    totalCumulativeGross: 12424590.2,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 1167158.55
  },
  {
    id: "lempicka",
    title: "Lempicka",
    type: "Musical",
    theatre: "Longacre Theatre",
    openingDate: "2024-03-24",
    closingDate: "2024-05-19",
    runLengthWeeks: 9,
    theatreCapacity: 1047,
    avgTicketPrice: 55.33,
    peakWeeklyGross: 588388.3,
    totalCumulativeGross: 3439907.25,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 588388.3
  },
  {
    id: "maybe-happy-ending",
    title: "Maybe Happy Ending",
    type: "Musical",
    theatre: "Belasco Theatre",
    openingDate: "2024-10-20",
    closingDate: "2026-04-12",
    runLengthWeeks: 78,
    theatreCapacity: 988,
    avgTicketPrice: 135.5,
    peakWeeklyGross: 1567740,
    totalCumulativeGross: 80035612.02,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 1079239.05
  },
  {
    id: "new-york-new-york",
    title: "New York, New York",
    type: "Musical",
    theatre: "St. James Theatre",
    openingDate: "2023-03-26",
    closingDate: "2023-07-30",
    runLengthWeeks: 19,
    theatreCapacity: 1659,
    avgTicketPrice: 86.35,
    peakWeeklyGross: 1153124.5,
    totalCumulativeGross: 16542505.51,
    tags: ["Musical", "Original"],
    sampleMonthGross: 914747.88
  },
  {
    id: "once-upon-a-one-more-time",
    title: "Once Upon A One More Time",
    type: "Musical",
    theatre: "Marquis Theatre",
    openingDate: "2023-05-14",
    closingDate: "2023-09-03",
    runLengthWeeks: 17,
    theatreCapacity: 1604,
    avgTicketPrice: 79.51,
    peakWeeklyGross: 761891.8,
    totalCumulativeGross: 9603116.8,
    tags: ["Musical"],
    sampleMonthGross: 761891.8
  },
  {
    id: "operation-mincemeat-a-new-musical",
    title: "Operation Mincemeat A New Musical",
    type: "Musical",
    theatre: "Golden Theatre",
    openingDate: "2025-02-16",
    closingDate: "2026-04-12",
    runLengthWeeks: 61,
    theatreCapacity: 790,
    avgTicketPrice: 122.71,
    peakWeeklyGross: 1107825.35,
    totalCumulativeGross: 43999985.99,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 829918.27
  },
  {
    id: "paradise-square",
    title: "Paradise Square",
    type: "Musical",
    theatre: "Ethel Barrymore Theatre",
    openingDate: "2022-03-20",
    closingDate: "2022-07-17",
    runLengthWeeks: 17,
    theatreCapacity: 982,
    avgTicketPrice: 56.41,
    peakWeeklyGross: 520749.6,
    totalCumulativeGross: 4803431.14,
    tags: ["Musical"],
    sampleMonthGross: 520749.6
  },
  {
    id: "real-women-have-curves-the-musical",
    title: "Real Women Have Curves: The Musical",
    type: "Musical",
    theatre: "James Earl Jones Theatre",
    openingDate: "2025-04-06",
    closingDate: "2025-06-29",
    runLengthWeeks: 13,
    theatreCapacity: 1055,
    avgTicketPrice: 65.6,
    peakWeeklyGross: 758027.88,
    totalCumulativeGross: 5361652.28,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 758027.88
  },
  {
    id: "redwood",
    title: "Redwood",
    type: "Musical",
    theatre: "Nederlander Theatre",
    openingDate: "2025-01-26",
    closingDate: "2025-05-18",
    runLengthWeeks: 17,
    theatreCapacity: 1153,
    avgTicketPrice: 105.8,
    peakWeeklyGross: 988796,
    totalCumulativeGross: 12860455.77,
    tags: ["Musical"],
    sampleMonthGross: 818697.4
  },
  {
    id: "shucked",
    title: "Shucked",
    type: "Musical",
    theatre: "Nederlander Theatre",
    openingDate: "2023-03-12",
    closingDate: "2024-01-14",
    runLengthWeeks: 45,
    theatreCapacity: 1171,
    avgTicketPrice: 85.92,
    peakWeeklyGross: 1111037.6,
    totalCumulativeGross: 32281428.3,
    tags: ["Musical", "Original"],
    sampleMonthGross: 1111037.6
  },
  {
    id: "smash",
    title: "Smash",
    type: "Musical",
    theatre: "Imperial Theatre",
    openingDate: "2025-03-16",
    closingDate: "2025-06-22",
    runLengthWeeks: 15,
    theatreCapacity: 1411,
    avgTicketPrice: 94.34,
    peakWeeklyGross: 1015591.9,
    totalCumulativeGross: 12596568.34,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 977805.06
  },
  {
    id: "some-like-it-hot",
    title: "Some Like It Hot",
    type: "Musical",
    theatre: "Shubert Theatre",
    openingDate: "2022-11-06",
    closingDate: "2023-12-31",
    runLengthWeeks: 61,
    theatreCapacity: 1448,
    avgTicketPrice: 97.2,
    peakWeeklyGross: 1398818.06,
    totalCumulativeGross: 52101605.52,
    tags: ["Musical", "Original", "Long Running"],
    sampleMonthGross: 1398818.06
  },
  {
    id: "suffs",
    title: "Suffs",
    type: "Musical",
    theatre: "Music Box Theatre",
    openingDate: "2024-03-31",
    closingDate: "2025-01-05",
    runLengthWeeks: 41,
    theatreCapacity: 973,
    avgTicketPrice: 112.77,
    peakWeeklyGross: 1349647.2,
    totalCumulativeGross: 33361780.3,
    tags: ["Musical", "Original"],
    sampleMonthGross: 1349647.2
  },
  {
    id: "swept-away",
    title: "Swept Away",
    type: "Musical",
    theatre: "Longacre Theatre",
    openingDate: "2024-11-03",
    closingDate: "2024-12-29",
    runLengthWeeks: 9,
    theatreCapacity: 1018,
    avgTicketPrice: 77.7,
    peakWeeklyGross: 717623.82,
    totalCumulativeGross: 4455184.08,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 717623.82
  },
  {
    id: "tammy-faye",
    title: "Tammy Faye",
    type: "Musical",
    theatre: "Palace Theatre",
    openingDate: "2024-10-20",
    closingDate: "2024-12-08",
    runLengthWeeks: 8,
    theatreCapacity: 1648,
    avgTicketPrice: 74.21,
    peakWeeklyGross: 547567.69,
    totalCumulativeGross: 2742644.19,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 371511.25
  },
  {
    id: "the-great-gatsby",
    title: "The Great Gatsby",
    type: "Musical",
    theatre: "Broadway Theatre",
    openingDate: "2024-03-31",
    closingDate: "2026-04-12",
    runLengthWeeks: 107,
    theatreCapacity: 1485,
    avgTicketPrice: 106.33,
    peakWeeklyGross: 2618358.86,
    totalCumulativeGross: 121601510.98,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 1219881.2
  },
  {
    id: "the-heart-of-rock-and-roll",
    title: "The Heart Of Rock And Roll",
    type: "Musical",
    theatre: "James Earl Jones Theatre",
    openingDate: "2024-03-31",
    closingDate: "2024-06-23",
    runLengthWeeks: 13,
    theatreCapacity: 1071,
    avgTicketPrice: 55.18,
    peakWeeklyGross: 400521.2,
    totalCumulativeGross: 3663539.02,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 400521.2
  },
  {
    id: "the-notebook",
    title: "The Notebook",
    type: "Musical",
    theatre: "Schoenfeld Theatre",
    openingDate: "2024-02-11",
    closingDate: "2024-12-15",
    runLengthWeeks: 45,
    theatreCapacity: 1017,
    avgTicketPrice: 100.54,
    peakWeeklyGross: 1094298.84,
    totalCumulativeGross: 31820671.9,
    tags: ["Musical", "Original"],
    sampleMonthGross: 1094298.84
  },
  {
    id: "the-outsiders",
    title: "The Outsiders",
    type: "Musical",
    theatre: "Bernard B. Jacobs Theatre",
    openingDate: "2024-03-17",
    closingDate: "2026-04-12",
    runLengthWeeks: 109,
    theatreCapacity: 1024,
    avgTicketPrice: 152.39,
    peakWeeklyGross: 2015452.15,
    totalCumulativeGross: 134236666.5,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 1234665.85
  },
  {
    id: "tina-the-tina-turner-musical",
    title: "Tina - The Tina Turner Musical",
    type: "Musical",
    theatre: "Lunt-Fontanne Theatre",
    openingDate: "2019-10-13",
    closingDate: "2022-08-14",
    runLengthWeeks: 133,
    theatreCapacity: 1478,
    avgTicketPrice: 128.66,
    peakWeeklyGross: 2276569,
    totalCumulativeGross: 144688941.4,
    tags: ["Musical", "Long Running", "Biographical"],
    sampleMonthGross: 1334842.4
  },
  {
    id: "water-for-elephants",
    title: "Water For Elephants",
    type: "Musical",
    theatre: "Imperial Theatre",
    openingDate: "2024-02-25",
    closingDate: "2024-12-08",
    runLengthWeeks: 42,
    theatreCapacity: 1406,
    avgTicketPrice: 102.29,
    peakWeeklyGross: 1149417.76,
    totalCumulativeGross: 35830072.54,
    tags: ["Musical", "Original"],
    sampleMonthGross: 957671.87
  },
  {
    id: "the-queen-of-versailles",
    title: "The Queen Of Versailles",
    type: "Musical",
    theatre: "St. James Theatre",
    openingDate: "2025-10-12",
    closingDate: "2025-12-21",
    runLengthWeeks: 11,
    theatreCapacity: 1554,
    avgTicketPrice: 100.41,
    peakWeeklyGross: 1065301.5,
    totalCumulativeGross: 9258580.82,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 630613.12
  },
  {
    id: "two-strangers-carry-a-cake-across-new-york",
    title: "Two Strangers (carry A Cake Across New York)",
    type: "Musical",
    theatre: "American Airlines Theatre",
    openingDate: "2025-11-02",
    closingDate: "2026-04-12",
    runLengthWeeks: 24,
    theatreCapacity: 1047,
    avgTicketPrice: 94.06,
    peakWeeklyGross: 885968.4,
    totalCumulativeGross: 14615096.85,
    tags: ["Musical"],
    sampleMonthGross: 639673.96
  },
  {
    id: "beaches-a-new-musical",
    title: "Beaches, A New Musical",
    type: "Musical",
    theatre: "Unknown Theatre",
    openingDate: "2026-03-29",
    closingDate: "2026-04-12",
    runLengthWeeks: 3,
    theatreCapacity: 1617,
    avgTicketPrice: 64.89,
    peakWeeklyGross: 545769.96,
    totalCumulativeGross: 1280441.91,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 217743.1
  },
  {
    id: "hamilton",
    title: "Hamilton",
    type: "Musical",
    theatre: "Richard Rodgers Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1324,
    avgTicketPrice: 225.69,
    peakWeeklyGross: 2587414,
    totalCumulativeGross: 9657833,
    tags: ["Musical", "Original", "Long Running", "Hit"],
    sampleMonthGross: 2403815
  },
  {
    id: "harry-potter-and-the-cursed-child-parts-one-and-two",
    title: "Harry Potter and the Cursed Child, Parts One and Two",
    type: "Play",
    theatre: "Lyric Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1622,
    avgTicketPrice: 207.1,
    peakWeeklyGross: 2804264,
    totalCumulativeGross: 10727569,
    tags: ["Play", "Long Running"],
    sampleMonthGross: 2640155.5
  },
  {
    id: "joe-turners-come-and-gone",
    title: "Joe Turner's Come And Gone",
    type: "Play",
    theatre: "Unknown Theatre",
    openingDate: "2026-04-05",
    closingDate: "2026-04-12",
    runLengthWeeks: 2,
    theatreCapacity: 1049,
    avgTicketPrice: 134.97,
    peakWeeklyGross: 992573.74,
    totalCumulativeGross: 1876392.69,
    tags: ["Play", "Limited Run"],
    sampleMonthGross: 992573.74
  },
  {
    id: "juliet",
    title: "& Juliet",
    type: "Musical",
    theatre: "Stephen Sondheim Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1026,
    avgTicketPrice: 108.05,
    peakWeeklyGross: 896114.8,
    totalCumulativeGross: 3342800.65,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 841624.6
  },
  {
    id: "just-in-time",
    title: "Just In Time",
    type: "Musical",
    theatre: "Circle in the Square Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 690,
    avgTicketPrice: 247.46,
    peakWeeklyGross: 2066446,
    totalCumulativeGross: 5463658.5,
    tags: ["Musical", "Star-Led"],
    sampleMonthGross: 1871763.5
  },
  {
    id: "mj",
    title: "Mj",
    type: "Musical",
    theatre: "Neil Simon Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1387,
    avgTicketPrice: 139.98,
    peakWeeklyGross: 1548563.6,
    totalCumulativeGross: 5556468.05,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 1333525.7
  },
  {
    id: "moulin-rouge",
    title: "Moulin Rouge!",
    type: "Musical",
    theatre: "Al Hirschfeld Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1300,
    avgTicketPrice: 146.82,
    peakWeeklyGross: 1708999.8,
    totalCumulativeGross: 5978021.05,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 1150820.05
  },
  {
    id: "oh-mary",
    title: "Oh, Mary!",
    type: "Play",
    theatre: "Lyceum Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 895,
    avgTicketPrice: 118.72,
    peakWeeklyGross: 834905,
    totalCumulativeGross: 3069181.28,
    tags: ["Play", "Long Running"],
    sampleMonthGross: 834905
  },
  {
    id: "proof",
    title: "Proof",
    type: "Play",
    theatre: "Unknown Theatre",
    openingDate: "2026-04-05",
    closingDate: "2026-04-12",
    runLengthWeeks: 2,
    theatreCapacity: 772,
    avgTicketPrice: 183.95,
    peakWeeklyGross: 968774.37,
    totalCumulativeGross: 1695377.37,
    tags: ["Play", "Limited Run"],
    sampleMonthGross: 726603
  },
  {
    id: "ragtime",
    title: "Ragtime",
    type: "Musical",
    theatre: "Lincoln Center Theater",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1053,
    avgTicketPrice: 135.7,
    peakWeeklyGross: 1183162.5,
    totalCumulativeGross: 4572480,
    tags: ["Musical", "Revival"],
    sampleMonthGross: 1154438.5
  },
  {
    id: "schmigadoon",
    title: "Schmigadoon!",
    type: "Musical",
    theatre: "Unknown Theatre",
    openingDate: "2026-04-05",
    closingDate: "2026-04-12",
    runLengthWeeks: 2,
    theatreCapacity: 1161,
    avgTicketPrice: 111.84,
    peakWeeklyGross: 589988.71,
    totalCumulativeGross: 759179.21,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 169190.5
  },
  {
    id: "six-the-musical",
    title: "Six: The Musical",
    type: "Musical",
    theatre: "Lena Horne Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1031,
    avgTicketPrice: 106.5,
    peakWeeklyGross: 806833.39,
    totalCumulativeGross: 2994876.3,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 770076.33
  },
  {
    id: "stranger-things-the-first-shadow",
    title: "Stranger Things: The First Shadow",
    type: "Play",
    theatre: "Marquis Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1594,
    avgTicketPrice: 125.05,
    peakWeeklyGross: 1694023,
    totalCumulativeGross: 5950666.5,
    tags: ["Play", "Long Running"],
    sampleMonthGross: 1518232.7
  },
  {
    id: "the-balusters",
    title: "The Balusters",
    type: "Play",
    theatre: "Unknown Theatre",
    openingDate: "2026-04-05",
    closingDate: "2026-04-12",
    runLengthWeeks: 2,
    theatreCapacity: 631,
    avgTicketPrice: 57.98,
    peakWeeklyGross: 255817,
    totalCumulativeGross: 414004.8,
    tags: ["Play", "Limited Run"],
    sampleMonthGross: 158187.8
  },
  {
    id: "the-book-of-mormon",
    title: "The Book of Mormon",
    type: "Musical",
    theatre: "Eugene O'Neill Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1066,
    avgTicketPrice: 109.65,
    peakWeeklyGross: 945741.87,
    totalCumulativeGross: 3535600.5,
    tags: ["Musical", "Long Running"],
    sampleMonthGross: 945741.87
  },
  {
    id: "the-fear-of-13",
    title: "The Fear Of 13",
    type: "Play",
    theatre: "Unknown Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1068,
    avgTicketPrice: 119.41,
    peakWeeklyGross: 875964.71,
    totalCumulativeGross: 3002321.71,
    tags: ["Play", "Limited Run"],
    sampleMonthGross: 474130.9
  },
  {
    id: "the-lion-king",
    title: "The Lion King",
    type: "Musical",
    theatre: "Minskoff Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 1696,
    avgTicketPrice: 169.45,
    peakWeeklyGross: 2823250,
    totalCumulativeGross: 9075143,
    tags: ["Musical", "Original", "Long Running", "Family"],
    sampleMonthGross: 2011819.6
  },
  {
    id: "the-lost-boys",
    title: "The Lost Boys",
    type: "Musical",
    theatre: "Palace Theatre",
    openingDate: "2026-03-29",
    closingDate: "2026-04-12",
    runLengthWeeks: 3,
    theatreCapacity: 1648,
    avgTicketPrice: 105.52,
    peakWeeklyGross: 886708.25,
    totalCumulativeGross: 2207435.45,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 489214.25
  },
  {
    id: "the-rocky-horror-show",
    title: "The Rocky Horror Show",
    type: "Musical",
    theatre: "Studio 54",
    openingDate: "2026-03-29",
    closingDate: "2026-04-12",
    runLengthWeeks: 3,
    theatreCapacity: 990,
    avgTicketPrice: 114.54,
    peakWeeklyGross: 815279.88,
    totalCumulativeGross: 1918267.28,
    tags: ["Musical", "Revival", "Limited Run"],
    sampleMonthGross: 460121.2
  },
  {
    id: "titanique",
    title: "Titanique",
    type: "Musical",
    theatre: "Daryl Roth Theatre",
    openingDate: "2026-03-29",
    closingDate: "2026-04-12",
    runLengthWeeks: 3,
    theatreCapacity: 1347,
    avgTicketPrice: 71.57,
    peakWeeklyGross: 664020.93,
    totalCumulativeGross: 1916507.46,
    tags: ["Musical", "Limited Run"],
    sampleMonthGross: 626789.11
  },
  {
    id: "hadestown",
    title: "Hadestown",
    type: "Musical",
    theatre: "Walter Kerr Theatre",
    openingDate: "2026-03-22",
    closingDate: "2026-04-12",
    runLengthWeeks: 4,
    theatreCapacity: 918,
    avgTicketPrice: 137.09,
    peakWeeklyGross: 1050030.2,
    totalCumulativeGross: 4057076.9,
    tags: ["Musical", "Original", "Long Running", "Tony Winner"],
    sampleMonthGross: 1050030.2
  }
];

let shows = [...sampleShows];
const selectedShows = new Set();
const searchState = {
  hasSearched: false
};

const searchForm = document.querySelector("[data-search-form]");
const searchInput = document.querySelector("#show-search");
const typeFilter = document.querySelector("#type-filter");
const tagFilter = document.querySelector("#tag-filter");
const yearFromInput = document.querySelector("#year-from");
const yearToInput = document.querySelector("#year-to");
const compareBoard = document.querySelector("[data-compare-board]");
const compareGrid = document.querySelector("[data-compare-grid]");
const resultsWrap = document.querySelector("[data-results-wrap]");
const resultsBody = document.querySelector("[data-results-body]");
const resultsCaption = document.querySelector("[data-results-caption]");
const clearFiltersButton = document.querySelector("[data-clear-filters]");

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const currencyPrecise = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const numberFormat = new Intl.NumberFormat("en-US");

function fillSelect(select, values, labelPrefix) {
  select.innerHTML = "";
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = labelPrefix === "tag:" ? "All Categories" : "All Show Types";
  select.append(defaultOption);

  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = labelPrefix ? `${labelPrefix}${value}` : value;
    select.append(option);
  });
}

function uniqueValues(key) {
  return [...new Set(shows.flatMap((show) => show[key]))].sort();
}

function tagClassName(tag) {
  return `tag-${String(tag)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}`;
}

function matchesSearch(show, query) {
  if (!query) {
    return true;
  }

  const terms = query.toLowerCase().trim().split(/\s+/);
  const haystack = [
    show.title,
    show.type,
    show.theatre,
    show.openingDate,
    show.closingDate,
    ...show.tags
  ].join(" ").toLowerCase();

  return terms.every((term) => haystack.includes(term));
}

function matchesYearRange(show, fromYear, toYear) {
  if (!fromYear && !toYear) {
    return true;
  }

  const openingYear = Number(show.openingDate.slice(0, 4));
  const closingYear = show.closingDate === "Open" ? new Date().getFullYear() : Number(show.closingDate.slice(0, 4));
  const minimumYear = fromYear || Number.NEGATIVE_INFINITY;
  const maximumYear = toYear || Number.POSITIVE_INFINITY;

  return openingYear <= maximumYear && closingYear >= minimumYear;
}

function getVisibleShows() {
  const query = searchInput.value.trim();
  const typeValue = typeFilter.value;
  const tagValue = tagFilter.value;
  const fromYear = Number.parseInt(yearFromInput.value, 10) || null;
  const toYear = Number.parseInt(yearToInput.value, 10) || null;

  return shows.filter((show) => {
    const typeMatch = !typeValue || show.type === typeValue;
    const tagMatch = !tagValue || show.tags.includes(tagValue);
    const timeMatch = matchesYearRange(show, fromYear, toYear);

    return matchesSearch(show, query) && typeMatch && tagMatch && timeMatch;
  });
}

function updateResultsVisibility(visibleShows) {
  if (!searchState.hasSearched) {
    resultsWrap.classList.add("is-hidden");
    compareBoard.classList.toggle("is-hidden", selectedShows.size === 0);
    return;
  }

  resultsWrap.classList.remove("is-hidden");

  if (visibleShows.length === 0) {
    resultsCaption.textContent = "No shows matched this search. Try broadening the dropdowns or search terms.";
  } else {
    resultsCaption.textContent = `${visibleShows.length} result${visibleShows.length === 1 ? "" : "s"} matched this search.`;
  }

  compareBoard.classList.toggle("is-hidden", selectedShows.size === 0);
}

function renderCompareBoard() {
  compareGrid.innerHTML = "";

  const selected = shows.filter((show) => selectedShows.has(show.id));

  selected.forEach((show) => {
    const card = document.createElement("article");
    card.className = "compare-card";
    card.innerHTML = `
      <p class="eyebrow">${show.type}</p>
      <h3>${show.title}</h3>
      <p>${show.theatre}</p>
      <ul>
        <li>Peak weekly gross: ${currency.format(show.peakWeeklyGross)}</li>
        <li>Total cumulative gross: ${currency.format(show.totalCumulativeGross)}</li>
        <li>ATP: ${currencyPrecise.format(show.avgTicketPrice)}</li>
        <li>Theatre size: ${numberFormat.format(show.theatreCapacity)} seats</li>
        <li>Run length: ${numberFormat.format(show.runLengthWeeks)} weeks</li>
      </ul>
    `;
    compareGrid.append(card);
  });
}

function renderResults() {
  resultsBody.innerHTML = "";
  const visibleShows = getVisibleShows();

  visibleShows.forEach((show) => {
    const row = document.createElement("tr");
    const isSelected = selectedShows.has(show.id);
    row.innerHTML = `
      <td>
        <input type="checkbox" class="compare-checkbox" data-compare-id="${show.id}" ${isSelected ? "checked" : ""} aria-label="Compare ${show.title}">
      </td>
      <td>
        <span class="show-title">${show.title}</span>
        <span class="show-subtitle">${currency.format(show.sampleMonthGross)} in most recent week in dataset</span>
      </td>
      <td>${show.theatre}</td>
      <td>${show.openingDate}</td>
      <td>${show.closingDate}</td>
      <td>${numberFormat.format(show.runLengthWeeks)} weeks</td>
      <td>${numberFormat.format(show.theatreCapacity)}</td>
      <td>${currencyPrecise.format(show.avgTicketPrice)}</td>
      <td>${currency.format(show.peakWeeklyGross)}</td>
      <td>${currency.format(show.totalCumulativeGross)}</td>
      <td><div class="tag-list">${show.tags.map((tag) => `<span class="tag-pill ${tagClassName(tag)}">${tag}</span>`).join("")}</div></td>
    `;
    resultsBody.append(row);
  });

  resultsBody.querySelectorAll("[data-compare-id]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const id = checkbox.dataset.compareId;

      if (checkbox.checked) {
        selectedShows.add(id);
      } else {
        selectedShows.delete(id);
      }

      render();
    });
  });

  updateResultsVisibility(visibleShows);
}

function render() {
  renderCompareBoard();
  renderResults();
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchState.hasSearched = true;
  render();
});

clearFiltersButton.addEventListener("click", () => {
  searchInput.value = "";
  typeFilter.value = "";
  tagFilter.value = "";
  yearFromInput.value = "";
  yearToInput.value = "";
  searchState.hasSearched = false;
  selectedShows.clear();
  render();
});

fillSelect(typeFilter, uniqueValues("type"), "");
fillSelect(tagFilter, uniqueValues("tags"), "");
render();
