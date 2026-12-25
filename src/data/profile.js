// Content for the hero showreel, About and Contact sections.

// TEST FOOTAGE: replace the files in public/reel with your own.
export const showreel = {
  // Plays silently inside the headline letters. Keep it short and under 2 MB.
  // List .webm first (smaller) and .mp4 second (plays everywhere).
  loop: ["/reel/test.webm", "/reel/test.mp4"],
  // The full reel with sound, opened from the headline.
  full: ["/reel/test.webm", "/reel/test.mp4"],
  // A bright still from the loop, shown until it loads.
  poster: "/reel/test.jpg",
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
    { label: "Services", value: "" },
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
