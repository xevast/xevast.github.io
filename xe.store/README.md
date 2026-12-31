# XE.STORE — Frontend Project

A structured frontend prototype for **XE.STORE — Discover. Verify. Download. Manage.**

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Start `index.html` with the Live Server extension (recommended), or serve this folder with any static web server.

## Project structure
```text
XE_STORE/
├── index.html
├── css/
│   ├── style.css                 # CSS entry point
│   ├── core.css                  # Design tokens, reset and foundations
│   ├── components.css            # Components and page styles
│   └── responsive.css            # Responsive rules and final overrides
├── js/
│   ├── app.js                    # Shared marketplace state and feature orchestration
│   └── modules/
│       ├── theme.js
│       ├── accessibility.js
│       ├── mobile-navigation.js
│       └── header-effects.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── logos/
└── README.md
```

## Important scope notes
- This is a frontend prototype. Login/signup, wishlist, downloads, developer drafts and activity are local browser demos.
- No real user accounts, payment processing, software hosting, malware scanning, publisher verification or server-side SHA verification are connected.
- Do not collect real passwords or publish this as a production marketplace until a secure backend, authentication, authorization, file pipeline, malware scanning and operational monitoring are implemented.
- The SHA verifier UI must not be described as a malware scan; a checksum only confirms file integrity when compared with a trusted published digest.

## Validation
The project should be checked in a modern browser at desktop and mobile widths. JavaScript syntax and HTML parsing checks are run on the delivered build; this does not replace full manual functional, accessibility or security testing.
