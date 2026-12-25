// The four kinds of work. Each one is a card on the home page and, once it has
// videos, a page of its own at /work/<slug>.
//
// theme  : red, grey, black or white
// layout : feature   vertical videos, one at a time beside their title
//          loops     vertical grid; video files play silently on their own
//          strip     vertical videos in a row that slides sideways
//          cinema    wide 16:9 videos with optional chapters
// image  : card background, at least 1920 px wide, e.g. "/work/talking-head.jpg"
//          (put the file in public/work). Leave empty for a flat colour.
// videos : leave empty and the card says "Coming soon". Each video is
//   {
//     title: "Video title",
//     url: "https://youtube.com/shorts/...",  YouTube, Vimeo, a file such as
//                                             "/work/clip.mp4", or any other link
//     image: "/work/clip.jpg",                optional, YouTube has its own
//     note: "Edit, color, sound",             optional
//     chapters: [["0:00", "Opening"]],        optional, cinema only
//   }
export const work = [
  {
    slug: "talking-head",
    title: "Talking head",
    theme: "red",
    layout: "feature",
    image: "",
    videos: [],
  },
  {
    slug: "motion-graphics",
    title: "Motion graphics",
    theme: "grey",
    layout: "loops",
    image: "",
    videos: [],
  },
  {
    slug: "organic-social-content",
    title: "Organic social content",
    theme: "black",
    layout: "strip",
    image: "",
    videos: [],
  },
  {
    slug: "longform",
    title: "Longform",
    theme: "white",
    layout: "cinema",
    image: "",
    videos: [],
  },
];
