# Public photography selection

Homepage, program overview/detail pages and community-center overview/detail pages use curated
WebP exports from the 222-image media-library import. The selected assets are bundled with the
site, retaining Next.js static image dimensions and blur previews. They are snapshots: changing a
library record does not automatically change these files. `PUBLIC_PHOTOS.json` records each
asset's library name, program category, original Drive path and SHA-256 hash.

Program photos come from their matching uploaded program folders. Center pages use different
community-class photos and different galleries. The uploaded collection does not identify which
center each activity belongs to; these are community-program illustrations. Center-specific
attribution remains pending owner confirmation. Existing member portraits are unchanged.

The stage 4 public-page expansion uses additional selections in PHOTO_STAGE4_SELECTION.json. Page placements and outstanding attribution are recorded in PHOTO_STAGE4.md. Program album grids stay visible and display their headings without a photo count.
