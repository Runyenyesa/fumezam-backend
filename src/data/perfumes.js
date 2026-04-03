export const perfumes = [
  {
    id: 1,
    name: "Sauvage Elixir",
    brand: "Dior",
    family: "Woody Aromatic",
    notes: ["Cinnamon", "Lavender", "Licorice"],
    fingerprint: [45, 62, 74, 52, 81, 68, 50, 70, 89, 57, 76, 63],
    authenticity: "Likely Original"
  },
  {
    id: 2,
    name: "Libre Intense",
    brand: "YSL",
    family: "Amber Fougere",
    notes: ["Vanilla", "Lavender", "Orange Blossom"],
    fingerprint: [39, 55, 69, 49, 74, 64, 46, 67, 79, 53, 71, 60],
    authenticity: "Needs Review"
  },
  {
    id: 3,
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    family: "Amber Floral",
    notes: ["Saffron", "Amberwood", "Jasmine"],
    fingerprint: [34, 50, 66, 47, 72, 61, 44, 63, 76, 52, 69, 58],
    authenticity: "Possible Match"
  },
  {
    id: 4,
    name: "Black Orchid",
    brand: "Tom Ford",
    family: "Amber Floral",
    notes: ["Truffle", "Patchouli", "Vanilla"],
    fingerprint: [30, 48, 60, 42, 68, 59, 41, 58, 73, 49, 65, 55],
    authenticity: "Possible Match"
  }
];

export const scans = [
  {
    id: "SCN-1004",
    perfume: "Sauvage Elixir",
    confidence: 92,
    status: "Matched",
    time: "Today, 9:42 AM"
  },
  {
    id: "SCN-1003",
    perfume: "Libre Intense",
    confidence: 84,
    status: "Matched",
    time: "Today, 8:11 AM"
  },
  {
    id: "SCN-1002",
    perfume: "Unknown Sample",
    confidence: 41,
    status: "Low confidence",
    time: "Yesterday, 5:20 PM"
  }
];
