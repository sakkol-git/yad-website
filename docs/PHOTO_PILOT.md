# Program photo pilot

Stages 1 and 2 approved and pushed as 46e5742. Homepage program cards and the Community Education and Porridge & Nutrition detail pages only.

## Selection

All 199 records in the two pilot categories were reviewed in activity contact sheets. The full 222-record review register groups exact duplicates by their converted WebP hash without deleting library entries. Visual review selected 36 exports across eight community activities, nutrition and homepage placements. See PHOTO_COLLECTION_REVIEW.json and PHOTO_PILOT_SELECTION.json for names, categories, source paths, hashes and review status.

Photos illustrate the visible activity. Dates, named people and center attribution remain unconfirmed. Public-use permission for identifiable people, especially children and home visits, remains for owner confirmation before publishing. These local selections do not establish consent.

## Design

The existing taped prints, activity wall, nutrition storyboard, palette, type and page order remain in use. Community activity cards have covers and anchor links to eight visible photo grids. Each category contains three photos. Images load lazily as visitors scroll toward them. Nutrition shows cooking and serving beside the existing storyboard, three shared-meal views, and a visible four-photo album. Learning and cleanup retain their existing text and icons because this nutrition folder supplies no clearly matching frames. The two homepage cards each show a new cover and two supporting prints.

All captions describe visible content. Folder membership supplies the program context without claiming a specific date, event, center or identity. Albums include portraits without forcing an irreversible crop of originals; current inline prints use existing 4:3 crops.

## Review before release

- Owner to confirm photo permissions and captions for the selected placements.
- Mobile and desktop pilot approved by the owner.
- Unknown center identities, dates and participant names stay unset.
- Bundled exports are snapshots of library assets. Album management in the staff portal is a later stage.

## Local verification

Production build, type checking, lint and all 199 unit tests passed. The existing browser suite passed 74 checks and skipped 17 staff checks. The pilot was exercised at 375px and 1440px on all three routes, including album controls and loaded-image checks in the original pilot. Additional 320px checks found no horizontal overflow. The original pilot deferred closed-album images. The owner subsequently requested permanently visible photo grids. All 36 exports match their recorded SHA-256 hashes. Local provider fixtures return empty records, so the preview does not reproduce live member or event data.

Pilot review completed and push authorized by the owner. Center attribution, dates and public-use permissions remain pending.
