MY LOCAL AD - SETUP STEPS (version 1)
=====================================

WHAT IS IN THIS FOLDER
- index.html ........ customer app (feed, search, ad details, 4 languages)
- admin/index.html .. admin panel (create ads, send for approval, publish, reports)
- shared.js ......... code used by both
- firebase-config.js  YOUR Firebase settings go here (the only file you must edit)
- firestore.rules ... security rules to paste into Firebase
- manifest.json, sw.js, icon-192.png, icon-512.png ... makes it installable

TRY IT FIRST (no Firebase needed)
Upload the folder to GitHub Pages as it is. The customer app opens in DEMO mode
with 10 sample ads around Nallasopara, so you can check the look and scroll.

STEP 1 - Create a new Firebase project
1. console.firebase.google.com > Add project > name: my-local-ad (Google Analytics: off).
2. Build > Firestore Database > Create database > Production mode > location asia-south1 (Mumbai).
3. Build > Authentication > Get started > Email/Password > Enable.
   Users tab > Add user > your admin email + a strong password.
4. Project settings (gear) > Your apps > Web (</>) > register app "My Local AD".
   Copy the firebaseConfig values.

STEP 2 - Edit firebase-config.js
Paste your values in place of the PASTE... text. Check adminEmail is your admin login email.

STEP 3 - Security rules
Firestore Database > Rules > delete everything > paste all of firestore.rules > Publish.
If your admin email is different, change it in the rules too (one place, inside isAdmin).

STEP 4 - Upload to GitHub
1. Create a new repository: my-local-ad (Public).
2. Upload all files and the admin folder (keep the same folder layout).
3. Settings > Pages > Branch: main, folder / (root) > Save.
   App link:   https://<your-github-name>.github.io/my-local-ad/
   Admin link: https://<your-github-name>.github.io/my-local-ad/admin/

STEP 5 - Allow your site to log in
Firebase > Authentication > Settings > Authorized domains > Add domain:
<your-github-name>.github.io

DAILY USE (admin)
1. Seller WhatsApps you: name, what they sell, price, area.
2. Admin > New ad: paste their message, fill the fields. Location: stand at the shop and tap
   "This phone", or paste the shop's Google Maps link.
3. Send for approval > "Share picture + message" > WhatsApp > pick the seller.
4. Seller replies YES > open the ad (All ads > Edit) > "Seller said YES · Publish".
5. Every week: All ads > 7-day report > Send report to seller.

NOTES
- Headline ideas are simple ready-made lines for now. A real AI writer can be added later.
- Keywords: add the main word in each script customers may type, e.g. tiffin, टिफ़िन, डबा, ટિફિન.
- When you upload a new version, the app picks it up on next open (network first).
- The Hindi, Marathi and Gujarati wording should be checked by a native speaker before launch.
