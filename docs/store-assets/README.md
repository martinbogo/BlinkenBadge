# Store Assets

Prepared October 30, 2026 for the Android closed-test listing.

| File | Dimensions | Source |
|---|---|---|
| `google-play-feature.svg` | 1024 x 500 | Editable vector layout using the first frame of `jellyfish.badge` |
| `google-play-feature.png` | 1024 x 500 | RGB rendering of the vector source |
| `phone-animation.jpg` | 540 x 960 | Mobile animation editor with three frames and onion skin |
| `phone-text.jpg` | 540 x 960 | Mobile text editor with Comic font |
| `phone-fonts.jpg` | 540 x 960 | Mobile font picker |

The listing icon is `docs/brand/blinkenbadge-icon-512.png`, 512 x 512, the same artwork as `BlinkenBadge/src-tauri/icons/icon.png`; see `docs/brand/README.md`. Screenshots are unaltered captures of the actual shared mobile interface at `?mobile`, using an isolated local preview draft. They are not physical-device captures. Their 9:16 dimensions meet Play's upload requirements, but do not meet the optional 1080-pixel promotional recommendation.

The feature graphic was declared as created or edited using AI in Play Console. Screenshots and the existing icon were not labeled as generated assets.

Keep screenshots aligned with the shipped interface. Do not include tester contact details or private console screenshots in this directory.

## iOS App Store screenshots

Captured December 2, 2026 for the 1.0.53 App Store listing, in the iOS Simulator with dark appearance, a 9:41 status bar, and the `jellyfish.badge` demo project. They come from a build with the full-height web view fix, so they match 1.0.53 build 3 and later. Alpha was removed (RGB) because App Store Connect rejects transparent screenshots.

| Folder | Device | Size | Files |
|---|---|---|---|
| `ios/iphone-6.9/` | iPhone 17 Pro Max | 1320 x 2868 | slots, animation, preview, send, fonts |
| `ios/ipad-13/` | iPad Pro 13-inch (M5) | 2064 x 2752 | editor, animation, preview, fonts |

The iPad set leaves out the Send view because its footer Send to Badge button currently renders dark text on a dark background.
