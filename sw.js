self.addEventListener('install', (e) => {
  console.log('PWA Service Worker Installed');
});

self.addEventListener('fetch', (e) => {
  // Αφήνει το Blogger να φορτώνει κανονικά live
});