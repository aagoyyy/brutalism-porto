// Works out how a video link can be shown on the page.
export function readVideo(url) {
  const youtube = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:.*&)?v=))([\w-]{11})/
  );
  if (youtube) {
    return {
      kind: "embed",
      image: `https://i.ytimg.com/vi/${youtube[1]}/hqdefault.jpg`,
      src: (start) =>
        `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&playsinline=1&rel=0&start=${start}`,
    };
  }
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) {
    return {
      kind: "embed",
      src: (start) =>
        `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1#t=${start}s`,
    };
  }
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { kind: "file" };
  return { kind: "link" };
}

export const toSeconds = (time) =>
  time.split(":").reduce((total, part) => total * 60 + Number(part), 0);
