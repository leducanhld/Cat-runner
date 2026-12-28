# Cat Runner — iOS App Store preparation

This branch adds a Capacitor wrapper around the existing playable HTML5 game.

## App identity (review before release)

- Display name: Cat Runner
- Bundle ID: com.leducanhld.catrunner (confirm/register this identifier with your Apple Developer team)
- Initial release: free
- Minimum iOS: 16.0 (Capacitor 9 baseline)
- Runtime: game HTML/CSS/JS bundled locally; it should not depend on GitHub Pages to launch.

## Requirements

- A Mac with Xcode 27 or later and Node.js 24+
- Apple Developer Program membership for TestFlight and App Store distribution
- A unique Bundle ID registered in Certificates, Identifiers & Profiles
- App Store Connect app record, privacy answers, age rating, screenshots, support URL and review notes

## Build on a Mac

1. Clone this repository and check out the `ios-appstore-prep` branch (or merge it to main).
2. Install Node.js 24+ and Xcode 27+.
3. Run:

   ```bash
   npm install
   npm run ios:add
   npm run ios:open
   ```

4. In Xcode, select the `App` target, set the Bundle Identifier to one registered to your team, choose your Apple Developer Team under Signing & Capabilities, and set the version/build number.
5. Run on an iPhone simulator and a real iPhone. Verify touch controls, safe areas, orientation, offline launch, pause/restart and score persistence.
6. Use Product > Archive in Xcode, then upload the signed build to App Store Connect.
7. Distribute a TestFlight build before submitting to App Review.

## App Review

The game bundle is packaged locally rather than opening a remote GitHub Pages URL. A Capacitor shell alone does not guarantee approval. Polish the iPhone experience, add app-quality functionality, test thoroughly on real devices, and review Apple's App Review Guidelines before submission.

## Release assets still required

- Final app icon (1024×1024, no transparency)
- iPhone screenshots in the required display sizes
- App description, subtitle, keywords and support URL
- Privacy policy URL and accurate App Privacy disclosures
- Age rating questionnaire and App Review notes

## Commands

- `npm run build` — create the local `www/` bundle
- `npm run ios:add` — generate the native iOS project
- `npm run ios:sync` — rebuild web assets and sync Capacitor
- `npm run ios:open` — open the iOS project in Xcode
