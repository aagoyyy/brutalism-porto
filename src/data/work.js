// DUMMY VIDEOS: replace every /dummy/ entry before publishing, then delete
// public/dummy.
//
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
    videos: [
      {
        title: "Dummy video 1",
        url: "/dummy/talking-head-1.mp4",
        image: "/dummy/talking-head-1.jpg",
      },
      {
        title: "Dummy video 2",
        url: "/dummy/talking-head-2.mp4",
        image: "/dummy/talking-head-2.jpg",
      },
      {
        title: "Dummy video 3",
        url: "/dummy/talking-head-3.mp4",
        image: "/dummy/talking-head-3.jpg",
      },
    ],
  },
  {
    slug: "motion-graphics",
    title: "Motion graphics",
    theme: "grey",
    layout: "loops",
    image: "",
    videos: [
      {
        title: "Dummy video 1",
        url: "/dummy/motion-graphics-1.mp4",
        image: "/dummy/motion-graphics-1.jpg",
      },
      {
        title: "Dummy video 2",
        url: "/dummy/motion-graphics-2.mp4",
        image: "/dummy/motion-graphics-2.jpg",
      },
      {
        title: "Dummy video 3",
        url: "/dummy/motion-graphics-3.mp4",
        image: "/dummy/motion-graphics-3.jpg",
      },
    ],
  },
  {
    slug: "organic-social-content",
    title: "Organic social content",
    theme: "black",
    layout: "strip",
    image: "",
    videos: [
      {
        title: "Dummy video 1",
        url: "/dummy/organic-social-content-1.mp4",
        image: "/dummy/organic-social-content-1.jpg",
      },
      {
        title: "Dummy video 2",
        url: "/dummy/organic-social-content-2.mp4",
        image: "/dummy/organic-social-content-2.jpg",
      },
      {
        title: "Dummy video 3",
        url: "/dummy/organic-social-content-3.mp4",
        image: "/dummy/organic-social-content-3.jpg",
      },
    ],
  },
  {
    slug: "longform",
    title: "Longform",
    theme: "white",
    layout: "cinema",
    image: "",
    videos: [
      {
        title: "Dummy video 1",
        url: "/dummy/longform-1.mp4",
        image: "/dummy/longform-1.jpg",
        chapters: [
          ["0:00", "Part one"],
          ["0:04", "Part two"],
          ["0:08", "Part three"],
        ],
      },
      {
        title: "Dummy video 2",
        url: "/dummy/longform-2.mp4",
        image: "/dummy/longform-2.jpg",
        chapters: [
          ["0:00", "Part one"],
          ["0:04", "Part two"],
          ["0:08", "Part three"],
        ],
      },
      {
        title: "Dummy video 3",
        url: "/dummy/longform-3.mp4",
        image: "/dummy/longform-3.jpg",
        chapters: [
          ["0:00", "Part one"],
          ["0:04", "Part two"],
          ["0:08", "Part three"],
        ],
      },
    ],
  },
];
