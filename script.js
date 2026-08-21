// List your files here, in the order you want them shown.
// Just filenames — they should live in the /media folder.
const MEDIA = [
  "resume-1787090075200.pdf",
  "events.jpg",
  "onsite.jpg",
  "initialfinal1.jpg",
  "initialfinal2.jpg",
  "headshots.jpg",
  "CMOTM_Testimonial.mp4",
  "Procomp_Overview_Final.mp4",
  "InternOnboarding_Horizontal2026.mp4",
];


const stage = document.getElementById("stage");
const counter = document.getElementById("counter");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let index = 0;

function isVideo(filename) {
  return /\.(mp4|mov|webm)$/i.test(filename);
}

function isPdf(filename) {
  return /\.pdf$/i.test(filename);
}

function render() {
  stage.innerHTML = "";

  const filename = MEDIA[index];
  const src = `media/${filename}`;

  let el;
  if (isVideo(filename)) {
    el = document.createElement("video");
    el.src = src;
    el.controls = true;
    el.autoplay = true;
    el.muted = true;
    el.loop = true;
    el.playsInline = true;
  } else if (isPdf(filename)) {
    el = document.createElement("iframe");
    el.src = src;
    el.className = "pdf-frame";
  } else {
    el = document.createElement("img");
    el.src = src;
    el.alt = "";
  }

  stage.appendChild(el);
  counter.textContent = `${index + 1} / ${MEDIA.length}`;
}

function go(delta) {
  index = (index + delta + MEDIA.length) % MEDIA.length;
  render();
}

prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") go(-1);
  if (e.key === "ArrowRight") go(1);
});

// Swipe support for touch devices
let touchStartX = null;
document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
});
document.addEventListener("touchend", (e) => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  touchStartX = null;
});

render();
