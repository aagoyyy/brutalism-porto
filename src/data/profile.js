// Content for the hero showreel, About and Contact sections.

// Your own footage. While these are empty the headline is plain black
// and the showreel button is hidden.
export const showreel = {
  // Plays silently inside the headline letters. Keep it short and under 2 MB,
  // e.g. ["/reel/loop.webm", "/reel/loop.mp4"] (put the files in public/reel).
  loop: [],
  // The full reel with sound, opened from the headline. Needs a loop too.
  full: [],
  // A still from the loop, shown until it loads, e.g. "/reel/loop.jpg".
  poster: "",
};

export const about = {
  // Your photo, portrait 4:5 works best, e.g. "/photo.jpg" (put the file in public).
  // Leave empty and "Your photo here" shows instead.
  photo: "",
  statement: "I turn raw footage into videos people want to keep watching.",
  bio: "I’m AGOYY, a video editor and creative based in Indonesia. I care about rhythm, clarity, and making every frame count.",
  // Rows with an empty value are hidden.
  facts: [
    { label: "Role", value: "Video editor, creative" },
    { label: "Based in", value: "Indonesia" },
    { label: "Tools", value: "" },
    {
      label: "Services",
      value: "Talking head, motion graphics, organic social content, longform",
    },
  ],
};

export const contact = {
  // e.g. "hello@example.com". Leave empty and it shows as plain, unclickable text.
  email: "",
  // Leave url empty and the name shows as "(soon)" and is not clickable.
  socials: [
    { label: "Instagram", url: "" },
    { label: "YouTube", url: "" },
    { label: "WhatsApp", url: "" },
  ],
};
