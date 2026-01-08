const CACHE = "bug-player-v1";

const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./audio/bug-biology.mp3",
  "./audio/east-coast-spliff.mp3",
  "./audio/bugshyte.mp3",
  "./audio/cummin-in-playbug.mp3",
  "./audio/voodoo.mp3",
  "./audio/lost-head.mp3"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
});