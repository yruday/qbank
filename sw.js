// इंस्टॉल के लिए सादा service worker: हमेशा इंटरनेट से ताज़ा फ़ाइल लाता है
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
