# Media library

Staff manage every website image at `/admin/media` (sidebar: **Media library**). Each image has a
name, a type, its dimensions, its file size, its upload date and a list of the records that use it.

## Image types

| Group             | Types                                                                                                                                                 | Who manages them |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Core programs     | Dormitory and Youth Training Program · Digital Innovation & IT Literacy · Community Children & Youth Education · Porridge & Nutrition Support Program | Managers, admins |
| Community centers | Ponlok Tompeang Center · YLC New Center (7NG)                                                                                                         | Managers, admins |
| Records           | Member photo · Partner logo · Event image · Program record image                                                                                      | Managers, admins |
| Records           | Donor portrait · Room photo                                                                                                                           | Admins only      |
| Other             | General                                                                                                                                               | Managers, admins |

The list lives in `MEDIA_CATEGORIES` (`src/shared/constants/media.ts`). The core program and center
types follow `programs.ts` and `centers.ts`. The database accepts exactly these values, and a unit
test keeps the code, the constants and the migration in step. A new type needs a forward migration
that replaces the `media_assets_category_check` constraint.

## Who can do what

| Action                                 | Manager           | Admin                            |
| -------------------------------------- | ----------------- | -------------------------------- |
| View, search, filter, copy a link      | Types they manage | All types                        |
| Upload, rename, change type, replace   | Types they manage | All types                        |
| Delete an image                        | No                | Yes, only when no record uses it |
| Copy images linked from other websites | No                | Yes                              |

Every rule is checked on the server (`src/server/actions/media-library.actions.ts`). Row-level
security on `media_assets` also hides donor portraits and room photos from managers. Staff can't
write the table directly; the server writes it with the service role after its own checks. Usage
shown to managers names donor and room records only as "Donor record" and "Room record".

## How it works

- **Upload.** The browser asks the server for a one-time signed link and sends the file to the
  private `uploads` bucket. The server then reads the file, checks its real type from its first
  bytes, refuses animated or oversized images, removes camera and GPS data, resizes it for its type
  and stores it as WebP in the public `media` bucket. It then records it in `media_assets`. If
  recording fails, the stored file is removed.
- **Forms.** Image fields in the member, room, donor, partner, event and program forms can upload a
  file or **Choose from library**. Form uploads join the library automatically, named after the
  record and filed under the record's type.
- **Removing an image from a record, or deleting the record, never deletes the file.** The image
  stays in the library and shows as **Not used**. Only an admin deletes it, from the library, and
  the database refuses while any record still uses it (`delete_media_asset`).
- **Usage** is worked out from the links records store (`media_usage`). It includes members' and
  rooms' photo lists, so it can't drift from what pages show.
- **Rename and change type** change only the library record. The file, its link and its processing
  stay the same.
- **Replace** stores the new file under a new link, because links are cached for a year. One
  database transaction (`replace_media_file`) then points every record at it and updates the
  library record. Only after that is the old file deleted, and public pages are refreshed. If any
  step fails, the records keep the old image and the new file is removed.
- **Failed saves.** If a record can't be saved, images uploaded for that save are removed from the
  library and storage.
- **Clean-up** (`/api/cron/media-cleanup`, daily via Vercel Cron) removes pending uploads older
  than 24 hours. It also removes stored images older than 24 hours that have no library record and
  that no record uses (`orphan_media`). Images in use are never removed.

## Limits

| Limit                    | Value                                                     |
| ------------------------ | --------------------------------------------------------- |
| Accepted files           | JPEG, PNG, WebP, AVIF (checked by content, not file name) |
| Largest upload           | 15 MB per image (`uploads` bucket allows 20 MB for PDFs)  |
| Largest decoded image    | 50 megapixels                                             |
| Stored format            | WebP, at most 5 MB (`media` bucket)                       |
| Name                     | 1–120 characters                                          |
| Photos per member / room | 5 / 6                                                     |
| Upload links per person  | 120 per 10 minutes                                        |

Processing per type: member photos and library types (programs, centers, general) fit within
1600 px. Donor portraits are cropped square to at most 1000 px. Partner logos keep their shape
within 600 px. Event and program record images fit 1920 px wide, room photos 1600 px wide.

## Setup

1. Apply `supabase/migrations/20261204000000_media_library.sql` to the Supabase project **before**
   deploying this code. It creates `media_assets`, its read policy and the `media_usage`,
   `replace_media_file`, `delete_media_asset` and `orphan_media` functions. It also registers every
   image already in the `media` bucket, named after the first record that uses it. It is safe to
   run again.
2. The `uploads` and `media` buckets come from `20261128000000_media_uploads.sql`. No new bucket
   or storage policy is needed.
3. Keep `CRON_SECRET` set in Vercel so the daily clean-up can run.
4. `SUPABASE_SERVICE_ROLE_KEY` stays server-only. The browser only ever receives one-time upload
   links.

Without the migration, the library page shows "Images couldn't be loaded", and saving a form with
a new image fails safely: the processed file is removed and nothing is saved.

## Pending

- [ ] Apply the migration to the production Supabase project.
- [ ] Staff walkthrough while signed in: upload, rename, change type, replace an image in use,
      delete an unused image, and choose a library image in a member and a partner form, as an
      admin and as a manager.
- [ ] Owner approval of the image type names for the two community centers (the center names
      are still marked as drafts in `centers.ts`).
