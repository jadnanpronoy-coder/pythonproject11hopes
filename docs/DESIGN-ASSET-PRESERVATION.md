# Design & Interaction Preservation Report

- Original PHP archive: `11HOPES-PHP-CUSTOM-BUILD.zip` (49,717,422 bytes)
- Runtime assets copied: **66**
- Exact byte-for-byte matches: **66 / 66**
- Legacy HTML content files retained for reference: **22**

## What was preserved
- CSS: design system, platform, home experience, interaction experience, upgrades, responsive styles, animations and page styles.
- JavaScript: navigation, interaction helpers, platform behaviors, home experience, interactive experience, forms, language switch and upgrades.
- Graphics: brand logos, 4K logo artwork, founder portraits, backgrounds, hero poster, Open Graph image and favicon.
- Bengali translation JSON and the original content HTML files are retained.

## Media limitation
The supplied source ZIP and its nested REV4 ZIPs contain CSS/JavaScript-driven motion but no standalone MP4, WebM, GIF, GLB or GLTF media files. Therefore, there were no such standalone motion files to copy. Any remotely referenced media must be reviewed during source and browser QA.

## Why the Django ZIP is smaller
The PHP ZIP contains nested backup/reference ZIP files, including copies of REV4 and the original website package. Those archives inflate the download size but are not website runtime assets. The Django build contains the extracted runtime files instead of carrying all nested backup archives again.

## Important QA status
Copying assets byte-for-byte is verified by SHA-256. It does not establish that the Django-rendered pages are visually identical or that all navigation, dropdown, mobile menu, intro, scroll, form and language interactions pass browser testing. Those need a runtime/browser QA pass.
