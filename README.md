# Amma Wellness Companion v2

## New features
- Kannada / English language toggle
- Browser notification support
- PWA manifest: can be installed on phone home screen
- Offline caching through service worker

## Important note about phone notifications
Browser notifications work best when the app is hosted online with HTTPS.
For local testing, open the app and click "Enable Notifications".
For real phone reminders, deploy this folder to Netlify, Vercel, GitHub Pages, or Firebase Hosting.

## How to test
1. Open `index.html` on desktop Chrome.
2. Click `Enable Notifications`.
3. Allow notifications.
4. Keep the page open for scheduled reminders.

## For phone usage
1. Deploy the folder online.
2. Open the link in Chrome on Android.
3. Tap browser menu > Add to Home screen.
4. Open from home screen and allow notifications.

## Limitations
This version schedules reminders only while the app/page is active. For reliable background notifications even when closed, use Firebase Cloud Messaging or a backend scheduler later.
