// Fictional channels and listings for iMedia Pro's App Store screenshots.
// Every channel plays the same Creative Commons stream of Blender Open Movies.
// Served as /imedia-pro/demo.m3u and /imedia-pro/demo.xml.
export const demoStream = "https://ireplay.tv/test/blender.m3u8";

type Show = [title: string, minutes: number, description: string];

export const demoChannels: { slug: string; name: string; group: string; shows: Show[] }[] = [
  {
    slug: "open-cinema", name: "Open Cinema", group: "Movies",
    shows: [
      ["Big Buck Bunny", 30, "A gentle giant rabbit gets even with three bullies."],
      ["Sintel", 60, "A young woman searches the world for her lost dragon."],
      ["Tears of Steel", 30, "Scientists in Amsterdam try to undo the past and save the future."],
      ["Cosmos Laundromat", 30, "A sheep on a remote island meets a mysterious salesman."],
      ["Elephants Dream", 60, "Two men explore a vast, strange machine."],
    ],
  },
  {
    slug: "reel-shorts", name: "Reel Shorts", group: "Movies",
    shows: [
      ["Festival Picks", 60, "Short films from new directors."],
      ["Five Minute Films", 30, "Big stories in very little time."],
      ["The Animators", 30, "How a film gets drawn, one frame at a time."],
      ["Late Shorts", 90, "Stranger films for later at night."],
    ],
  },
  {
    slug: "wild-north", name: "Wild North", group: "Nature",
    shows: [
      ["River Otters", 30, "A family of otters gets through its first winter."],
      ["Above the Treeline", 60, "Life on the highest slopes."],
      ["The Long Migration", 90, "Following the caribou across the tundra."],
      ["Tide Pools", 30, "Small worlds at the edge of the sea."],
    ],
  },
  {
    slug: "night-sky", name: "Night Sky", group: "Science",
    shows: [
      ["Rings of Saturn", 60, "A close look at the ice and dust around Saturn."],
      ["Backyard Astronomy", 30, "What to look for in the sky tonight."],
      ["Deep Space", 90, "The farthest things we have ever seen."],
      ["Launch Window", 30, "Behind the scenes at a rocket launch."],
    ],
  },
  {
    slug: "maker-tv", name: "Maker TV", group: "Lifestyle",
    shows: [
      ["Joinery Basics", 30, "Cutting a mortise and tenon by hand."],
      ["The Restoration Shed", 60, "Bringing an old workbench back to life."],
      ["Built in a Weekend", 60, "A bookshelf from start to finish."],
      ["Tool Talk", 30, "Choosing and sharpening a hand plane."],
    ],
  },
  {
    slug: "good-table", name: "Good Table", group: "Lifestyle",
    shows: [
      ["Sunday Bread", 60, "A simple loaf for a slow morning."],
      ["Market Day", 30, "Cooking with whatever is in season."],
      ["One Pan Suppers", 30, "Dinner without the dishes."],
      ["The Pasta Hour", 60, "Fresh pasta, step by step."],
    ],
  },
  {
    slug: "trailhead", name: "Trailhead", group: "Lifestyle",
    shows: [
      ["Coast to Coast", 90, "Two cyclists cross a continent."],
      ["Day Hikes", 30, "Short walks with big views."],
      ["Paddle Season", 60, "A week on the water by canoe."],
    ],
  },
  {
    slug: "toon-garden", name: "Toon Garden", group: "Family",
    shows: [
      ["Pip and the Robot", 30, "Pip teaches the robot to play hide and seek."],
      ["Cloud Bakers", 30, "Today's order is a birthday cake for the moon."],
      ["Captain Marmalade", 30, "The captain loses his map, and then his hat."],
      ["Story Hour", 60, "Three bedtime tales."],
    ],
  },
  {
    slug: "live-room", name: "Live Room", group: "Music",
    shows: [
      ["Studio Sessions", 60, "An acoustic set recorded in one take."],
      ["Jazz After Dark", 90, "A trio plays until closing time."],
      ["Vinyl Stories", 30, "The records that changed everything."],
    ],
  },
  {
    slug: "past-tense", name: "Past Tense", group: "Documentary",
    shows: [
      ["Lost Railways", 60, "Walking the lines that time forgot."],
      ["The Lighthouse Keepers", 30, "A year alone at the edge of the map."],
      ["How Cities Grow", 60, "Why streets go where they go."],
      ["Object Lessons", 30, "One ordinary thing and its surprising history."],
    ],
  },
];
