# Source inventory

Visible text candidates, accessible labels, data literals and technical strings, indexed by file and source line. Whitespace is normalized. Reachability describes possible use, including conditional imports.

## src/__tests__/adminFormat.test.ts

Routes: standalone, runtime-selected or unreferenced

- 13 · text · staff portal formatting
- 14 · text · shows dates in Cambodia time with a fixed format
- 18 · text · 3 Dec 2026 to 5 Dec 2026
- 21 · text · uses a dash for missing or invalid dates
- 23 · text · not a date
- 29 · text · 5 minutes ago
- 31 · text · in 3 days
- 34 · text · formats US dollars and riel
- 41 · text · formats counts, sizes and plurals

## src/__tests__/adminStatus.test.ts

Routes: standalone, runtime-selected or unreferenced

- 36 · text · status tones
- 38 · text · maps every
- 38 · text · status on purpose
- 45 · text · keeps amber for work that waits on staff
- 46 · text · Pending Confirmation
- 49 · text · Payment Pending
- 54 · text · treats unknown or missing values as neutral
- 59 · text · labels statuses in sentence case
- 60 · text · Pending Confirmation
- 60 · text · Pending confirmation
- 62 · text · Not set

## src/__tests__/booking-confirmation.test.ts

Routes: standalone, runtime-selected or unreferenced

- 36 · email · guest@example.org
- 42 · text · confirms the room directly and emails the dates without a checkout link
- 53 · text · Dates: 2027-03-02 to 2027-03-05.
- 57 · text · leaves an overlapping request open without sending a confirmation

## src/__tests__/dataTable.test.ts

Routes: standalone, runtime-selected or unreferenced

- 7 · search · active records
- 24 · emptyMessage · No records match.
- 29 · text · results pagination
- 30 · text · preserves applied search and only offers available page links
- 31 · name · Example
- 33 · text · aria-label="Previous page"
- 34 · text · Page 1 of 2
- 37 · text · offers recovery when records exist but the requested page is empty
- 39 · text · No results on this page.
- 44 · text · distinguishes an empty result set from a page that is unavailable
- 46 · text · No records match.
- 47 · text · Go to a results page

## src/__tests__/media.test.ts

Routes: standalone, runtime-selected or unreferenced

- 29 · text · file type detection
- 30 · text · reads the real type from the first bytes
- 39 · text · refuses scripts and SVG whatever they are called
- 40 · text · <svg onload=alert(1)>
- 45 · text · checks type and size in the browser before uploading
- 55 · text · image processing
- 56 · text · removes camera and location data and outputs WebP
- 67 · text · applies the camera orientation and crops people to a square
- 73 · text · keeps the whole logo and limits wide images
- 80 · text · never enlarges and refuses tiny images
- 86 · text · refuses files that aren't images
- 93 · text · pending upload paths
- 94 · text · accepts only the person's own upload of the right kind
- 103 · text · recognises only our own stored images
- 115 · text · form values
- 116 · text · reads single image changes and blocks saving mid-upload
- 128 · text · reads photo lists and enforces the limit
- 130 · alt · Smiling
- 137 · text · not json
- 140 · text · reads stored photos defensively
- 141 · alt · x
- 143 · alt · x
- 148 · text · requires a finished PDF upload for a new report
- 149 · title · Report
- 161 · text · copying old linked images
- 174 · text · refuses the internal address %s
- 175 · text · allows the public address %s
- 180 · text · saving photo lists
- 185 · text · refuses links that the record didn't already have
- 192 · text · keeps, reorders and drops existing photos, deleting only after saving
- 201 · alt · now first
- 202 · alt · p1
- 213 · text · db down
- 215 · text · db down

## src/__tests__/payments.test.ts

Routes: standalone, runtime-selected or unreferenced

- 19 · text · local payment config
- 20 · text · is disabled when nothing real is configured
- 25 · text · offers only configured methods and rejects external QR images
- 38 · text · hides surnames and email local parts
- 39 · text · Jane Mary Doe
- 39 · text · Jane D.
- 58 · text · rejects bad input without touching the database
- 65 · text · rejects a method that is not configured
- 71 · text · only updates records still awaiting payment
- 75 · text · Pending Payment
- 78 · text · accepts a valid submission and returns no record data

## src/__tests__/query.test.ts

Routes: standalone, runtime-selected or unreferenced

- 5 · text · query helpers
- 6 · text · treats page %j as 1
- 10 · text · removes characters that would change a PostgREST filter
- 11 · text · a email.ilike. x b
- 15 · text · matches filter options regardless of case and rejects unknown ones
- 16 · text · Pending Payment
- 17 · text · pending payment
- 17 · text · Pending Payment
- 30 · text · counts both card spellings and only this month of this year
- 47 · text · page size and sort parameters
- 48 · text · accepts only the offered page sizes
- 55 · text · sorts only by allowed columns

## src/__tests__/rateLimit.test.ts

Routes: standalone, runtime-selected or unreferenced

- 4 · text · rateLimitByIP (in-memory)
- 5 · text · allows up to the limit then blocks
- 14 · text · tracks identifiers independently
- 21 · text · rejects invalid windows
- 27 · text · prefers platform headers over spoofable x-forwarded-for first hop
- 31 · text · uses the last (proxy-appended) XFF hop as fallback
- 34 · text · falls back to anonymous

## src/__tests__/reportsTable.test.ts

Routes: standalone, runtime-selected or unreferenced

- 26 · text · staff report browsing
- 27 · text · renders a PDF as a link and retains the applied search when paging
- 30 · title · Annual Report
- 44 · text · offers a link back to a nonempty page and labels a filtered empty state
- 46 · text · No reports match this search.

## src/__tests__/safeRedirect.test.ts

Routes: standalone, runtime-selected or unreferenced

- 5 · text · keeps same-site paths
- 20 · text · rejects %j
- 24 · text · falls back when missing

## src/__tests__/siteUrl.test.ts

Routes: standalone, runtime-selected or unreferenced

- 13 · text · prefers the configured address and drops trailing slashes
- 18 · text · uses the Vercel production domain when nothing is configured
- 23 · text · refuses to guess in production elsewhere
- 28 · text · falls back to localhost in development

## src/__tests__/story.test.ts

Routes: standalone, runtime-selected or unreferenced

- 5 · sentence · My name is Sample and I study in Phnom Penh with support from YAD.
- 23 · text · spreads photos through the text with text before, after and between them
- 31 · text · treats each line as a paragraph when the story has no blank lines
- 37 · text · breaks one huge paragraph at sentence ends so photos can sit inside it
- 46 · text · splits Khmer text at the Khmer full stop
- 53 · text · leaves short paragraphs whole
- 54 · text · Short. Text.
- 54 · text · Short. Text.
- 57 · text · shows photos that have nowhere else to go side by side, not stacked
- 58 · text · Only one short paragraph.
- 62 · text · alternates sides for photos beside the text
- 68 · text · places marked photos exactly and spreads the rest
- 82 · text · drops markers for the portrait, unknown or repeated photos
- 83 · text · A. [photo 1] [photo 9] [PHOTO 2] [photo 2] B.
- 85 · text · T 2 T
- 88 · text · accepts the Khmer word for photo
- 89 · text · ក [រូបថត 2] ខ
- 90 · text · T 2 T
- 93 · text · keeps single line breaks inside a paragraph when blank lines are used
- 94 · text · Line one line two Next
- 95 · text · Line one line two
- 100 · text · returns only photos when there is no text
- 104 · text · uses every photo when none is shown elsewhere

## src/__tests__/webhook.test.ts

Routes: standalone, runtime-selected or unreferenced

- 21 · text · stripe webhook
- 29 · text · rejects a request without a signature (400)
- 34 · text · rejects an invalid signature (400)
- 36 · text · bad sig
- 42 · text · acknowledges an already-processed event without re-running handlers
- 53 · text · returns 500 so Stripe retries when processing fails
- 67 · text · db down
- 102 · text · marks a paid booking confirmed and paid
- 103 · status · Payment Pending
- 110 · text · does not confirm a booking paid with the wrong amount
- 111 · status · Payment Pending
- 118 · text · ignores a single declined card
- 119 · status · Payment Pending

## src/__tests__/workflows.test.ts

Routes: standalone, runtime-selected or unreferenced

- 12 · guest_name · Jane Doe
- 13 · email · jane@example.com
- 20 · text · homestay request rules
- 21 · text · accepts a normal request
- 26 · text · past check-in
- 27 · text · check-out before check-in
- 28 · text · too many guests
- 29 · text · filled honeypot
- 30 · text · rejects %s
- 34 · text · accepts a room assignment without a price
- 39 · text · requires room assignment to confirm and keeps finished states closed
- 40 · text · Payment Pending
- 42 · text · Checked Out
- 42 · text · No Show
- 48 · text · administrator safeguards
- 66 · text · stops admins removing themselves
- 74 · text · keeps the last administrator
- 80 · text · allows removing one of several administrators
- 87 · text · error messages
- 88 · text · shows user-facing messages and hides internal ones
- 89 · text · Too many
- 89 · text · Too many
- 90 · text · relation does not exist

## src/app/(admin)/admin/applications/ApplicationsTable.tsx

Routes: /admin/applications

- 1 · text · use client
- 75 · text · Actions
- 85 · label · Read essay
- 87 · text · Read essay by
- 91 · label · Set status
- 114 · label · Applications
- 128 · searchLabel · Search applications
- 129 · searchPlaceholder · Search by name or email
- 133 · label · Application status
- 134 · allLabel · All statuses
- 140 · title · No applications yet.
- 141 · title · No applications match these filters.
- 149 · text · Essay by
- 151 · text · , applied
- 161 · text · Application rejected
- 163 · text · Reject
- 168 · text · Marked as reviewed
- 170 · text · Mark as reviewed
- 175 · text · Application accepted
- 177 · text · Accept

## src/app/(admin)/admin/applications/page.tsx

Routes: /admin/applications

- 20 · title · Applications
- 56 · title · Applications
- 57 · description · Dormitory and scholarship applications from students. Read each essay, then decide.

## src/app/(admin)/admin/audit/AuditTable.tsx

Routes: /admin/audit

- 1 · text · use client
- 18 · text · —
- 21 · text · —
- 60 · label · Audit log
- 69 · title · No changes have been recorded yet.

## src/app/(admin)/admin/audit/page.tsx

Routes: /admin/audit

- 11 · title · Audit log
- 28 · text · id, user_id, entity, action, changes, created_at
- 38 · title · Audit log
- 38 · description · Who changed what, newest first.
- 40 · what · The audit log
- 45 · text · Deleted account

## src/app/(admin)/admin/bookings/page.tsx

Routes: /admin/bookings

- 13 · title · Bookings
- 34 · text · id, name, capacity
- 35 · text · status, check_out
- 43 · text · Checked In
- 49 · title · Bookings
- 50 · description · Homestay requests, from first message to check-out.
- 54 · label · Booking figures
- 57 · label · New requests
- 63 · label · In review
- 64 · text · Availability Review
- 68 · text · Pending Confirmation
- 71 · label · Payments to confirm
- 72 · text · Pending Confirmation
- 79 · label · Arriving
- 84 · label · Staying now
- 85 · text · Checked In
- 88 · label · Leaving today

## src/app/(admin)/admin/dashboard/page.tsx

Routes: /admin/dashboard

- 9 · title · Dashboard
- 23 · title · Dashboard
- 27 · what · The dashboard

## src/app/(admin)/admin/donations/page.tsx

Routes: /admin/donations

- 18 · title · Donations
- 40 · text · amount, status, method, created_at
- 50 · title · Donations
- 51 · description · Every gift, from checkout to receipt. Bank and KHQR transfers need checking against the statement.
- 55 · label · Donation figures
- 57 · label · Received this month
- 59 · label · Transfers to verify
- 65 · label · Awaiting payment
- 66 · text · Pending Payment
- 69 · label · By card, all time
- 70 · label · By KHQR, all time

## src/app/(admin)/admin/donors/page.tsx

Routes: /admin/donors

- 10 · title · Donors
- 26 · title · Donors
- 27 · description · People and organisations recognised as YAD donors on the website.
- 28 · label · Add donor

## src/app/(admin)/admin/error.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 14 · text · This staff page couldn't be loaded
- 17 · text · Try loading the page again, or choose another section from the menu.
- 20 · text · Try again

## src/app/(admin)/admin/events/page.tsx

Routes: /admin/events

- 10 · title · Events
- 31 · title · Events
- 32 · description · Events shown on the website, from planning to completion.
- 33 · label · Add event
- 37 · label · Event figures
- 39 · label · All events
- 40 · label · Dated from today

## src/app/(admin)/admin/homestays/page.tsx

Routes: /admin/homestays

- 11 · title · Homestays
- 36 · title · Homestays
- 37 · description · Rooms guests can book, and whether each one is free.
- 38 · label · Add room

## src/app/(admin)/admin/inquiries/InquiriesTable.tsx

Routes: /admin/inquiries

- 1 · text · use client
- 37 · label · Mark as reviewed
- 38 · label · Mark as contacted
- 39 · label · Mark as closed
- 74 · header · Interested in
- 82 · text · No message
- 93 · text · Actions
- 103 · label · Read
- 105 · text · Read message from
- 109 · label · Set status
- 126 · label · Inquiries
- 140 · searchLabel · Search inquiries
- 141 · searchPlaceholder · Search by name or email
- 145 · label · Inquiry status
- 146 · allLabel · All statuses
- 152 · title · No inquiries yet.
- 153 · title · No inquiries match these filters.
- 161 · text · Message from
- 163 · text · Sent
- 163 · text · from
- 168 · text · Interested in
- 170 · text · Status
- 176 · text · No message was written.
- 181 · text · Reply by email

## src/app/(admin)/admin/inquiries/page.tsx

Routes: /admin/inquiries

- 11 · title · Inquiries
- 28 · title · Inquiries
- 29 · description · Messages sent through the Get involved form. Reply, then mark each one.

## src/app/(admin)/admin/layout.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 11 · template · %s | YAD staff
- 11 · default · YAD staff
- 12 · robots · noindex, nofollow
- 39 · text · Staff sidebar counts could not be loaded

## src/app/(admin)/admin/loading.tsx

Routes: standalone, runtime-selected or unreferenced

- 9 · aria-label · Loading the page
- 38 · text · Loading…

## src/app/(admin)/admin/media/ImportLinkedImages.tsx

Routes: /admin/media

- 1 · text · use client
- 31 · text · The copy didn't run. Try again.
- 38 · message · Not copied yet
- 45 · text · Every image is in our storage.
- 46 · text · still shown from other websites
- 50 · text · Copying… this can take a minute
- 50 · text · Copy images into our storage
- 60 · text · copied,
- 60 · text · could not be copied
- 61 · text · . Upload those again from each record's form.
- 74 · text · ·
- 74 · text · · from

## src/app/(admin)/admin/media/page.tsx

Routes: /admin/media

- 9 · title · Image storage | YAD Admin
- 18 · title · Image storage
- 19 · description · Images shown from other websites can disappear without warning. Copy them into our own storage.

## src/app/(admin)/admin/members/page.tsx

Routes: /admin/members

- 9 · title · Members
- 30 · title · Members
- 31 · description · Founders, residents and alumni shown on the team pages.
- 32 · label · Add member

## src/app/(admin)/admin/partners/page.tsx

Routes: /admin/partners

- 9 · title · Partners
- 24 · title · Partners
- 25 · description · Sponsors, NGOs and other organisations YAD works with.
- 26 · label · Add partner

## src/app/(admin)/admin/programs/ProgramFormModal.tsx

Routes: /admin/programs

- 1 · text · use client
- 20 · text · Enter a program title
- 21 · text · Enter a short description
- 22 · text · Enter a category
- 24 · text · Choose a start date
- 26 · error · Enter a number
- 26 · text · Enter 0 or more
- 31 · title · Program title
- 32 · description · Description
- 35 · start_date · Start date
- 36 · end_date · End date
- 37 · beneficiaries_count · People reached
- 57 · text · Changes saved
- 57 · text · Program added
- 73 · text · Add program
- 74 · text · Save changes
- 74 · text · Add program
- 79 · name · title
- 89 · name · description
- 100 · description · For example: education, health
- 105 · name · category
- 111 · name · status
- 112 · text · Upcoming
- 113 · text · Active
- 114 · text · Completed
- 115 · text · Archived
- 128 · name · start_date
- 142 · name · end_date
- 156 · name · beneficiaries_count
- 166 · name · image

## src/app/(admin)/admin/programs/ProgramsTable.tsx

Routes: /admin/programs

- 1 · text · use client
- 61 · text · Couldn't delete this program. Refresh the page and try again.
- 65 · text · Program deleted
- 69 · text · Couldn't delete this program. Check your connection and try again.
- 94 · text · —
- 99 · header · People reached
- 105 · text · Actions
- 112 · label · Edit
- 116 · label · Delete program
- 127 · label · Programs
- 140 · searchLabel · Search programs
- 141 · searchPlaceholder · Search by program title
- 145 · label · Program status
- 146 · allLabel · All statuses
- 152 · title · No programs yet.
- 152 · label · Add program
- 153 · title · No programs match these filters.
- 168 · text · this program
- 169 · description · The program is removed from the website and from staff records. This can't be undone.
- 170 · confirmText · Delete program

## src/app/(admin)/admin/programs/page.tsx

Routes: /admin/programs

- 10 · title · Programs
- 28 · title · Programs
- 29 · description · YAD's programs and the people they reach.
- 30 · label · Add program

## src/app/(admin)/admin/reports/ReportsTable.tsx

Routes: /admin/reports

- 1 · text · use client
- 39 · header · File size
- 46 · text · Actions
- 55 · label · View PDF
- 58 · text · View PDF for
- 58 · text · (opens in a new tab)
- 63 · label · Edit details
- 64 · label · Delete report
- 74 · label · Reports
- 84 · searchLabel · Search reports
- 84 · searchPlaceholder · Search by title
- 86 · title · No reports yet.
- 86 · label · Add report
- 87 · title · No reports match this search.

## src/app/(admin)/admin/reports/components/DeleteModal.tsx

Routes: /admin/reports

- 1 · text · use client
- 21 · text · Couldn't delete this report. Refresh the page and try again.
- 24 · text · Report deleted
- 28 · text · Couldn't delete this report. Check your connection and try again.
- 42 · text · report and its PDF are removed from the website. This can't be undone.
- 43 · confirmText · Delete report

## src/app/(admin)/admin/reports/components/EditModal.tsx

Routes: /admin/reports

- 1 · text · use client
- 13 · title · Title
- 19 · successMessage · Changes saved
- 30 · submitLabel · Save changes
- 37 · name · title
- 46 · name · year

## src/app/(admin)/admin/reports/components/UploadForm.tsx

Routes: /admin/reports

- 1 · text · use client
- 11 · title · Title
- 11 · file · PDF file
- 18 · successMessage · Report added
- 32 · title · Add report
- 33 · description · The PDF appears on the public reports page.
- 34 · submitLabel · Add report
- 42 · description · For example: Annual impact and financial report 2025
- 45 · name · title
- 50 · name · year
- 63 · description · PDF only, up to 20 MB.
- 66 · name · file

## src/app/(admin)/admin/reports/page.tsx

Routes: /admin/reports

- 12 · title · Reports
- 28 · text · [AdminReportsPage] Failed to fetch reports:
- 35 · title · Reports
- 36 · description · Annual, financial and impact reports published on the website.
- 37 · label · Add report

## src/app/(admin)/admin/users/page.tsx

Routes: /admin/users

- 10 · title · Users
- 26 · title · Users
- 27 · description · Accounts that can sign in, and what each one can reach.
- 28 · label · Add user

## src/app/(admin)/admin/volunteers/VolunteersTable.tsx

Routes: /admin/volunteers

- 1 · text · use client
- 52 · header · Asked on
- 60 · text · Actions
- 69 · label · Approve
- 70 · text · Request approved
- 73 · label · Mark as completed
- 82 · label · Decline request
- 87 · label · Set status
- 105 · label · Volunteer requests
- 118 · searchLabel · Search volunteer requests
- 119 · searchPlaceholder · Search by email or event
- 123 · label · Request status
- 124 · allLabel · All statuses
- 130 · title · No volunteer requests yet.
- 131 · title · No volunteer requests match these filters.
- 138 · text · Request declined
- 141 · text · this request
- 142 · text · The request to volunteer at
- 142 · text · this event
- 142 · text · is marked as rejected.
- 143 · confirmText · Decline request

## src/app/(admin)/admin/volunteers/page.tsx

Routes: /admin/volunteers

- 11 · title · Volunteers
- 28 · title · Volunteers
- 29 · description · People who asked to volunteer at an event. Approve or decline each request.
- 41 · what · Volunteer requests

## src/app/(main)/about/financials/page.tsx

Routes: /about/financials

- 15 · title · Financial Transparency | YAD Cambodia
- 16 · description · Review our annual reports, fund allocations, and financial transparency.
- 25 · text · Annual reports could not be loaded. Please try again later.
- 38 · text · FY
- 47 · rel · noopener noreferrer
- 50 · text · Download PDF
- 54 · text · PDF unavailable
- 66 · text · description
- 68 · text · Reports Coming Soon
- 70 · text · We are currently finalizing our audited financial reports for the recent fiscal years.
- 73 · text · *Historical Annual General Reports for 2015 and 2017 are available upon request for legacy transparency.
- 111 · text · Transparency
- 116 · text · Financial Transparency.
- 120 · text · We believe in radical transparency. Track how every dollar is invested to empower Cambodian youth.
- 132 · text · Annual Reports
- 136 · text · Download our comprehensive annual reports to see detailed breakdowns of our financials, impact metrics, and stories from the field.

## src/app/(main)/about/governance/[slug]/page.tsx

Routes: /about/governance/[slug]

- 21 · title · Member Not Found
- 25 · text · | Youth Action for Development
- 26 · text · Learn more about
- 26 · text · at Youth Action for Development.
- 29 · title · Member Not Found
- 55 · text · Error fetching member:
- 73 · text · arrow_back
- 75 · text · Back to Leadership & Governance

## src/app/(main)/about/governance/page.tsx

Routes: /about/governance

- 7 · title · Leadership & Governance | YAD Cambodia
- 9 · description · Meet the dedicated team and board members driving youth empowerment at YAD Cambodia.
- 22 · text · Our Leadership
- 27 · text · Governance & Teams.
- 31 · text · YAD is guided by a dedicated team of professionals and a volunteer Board of Directors committed to transparency, accountability, and sustainable impact.
- 41 · text · Commitment to Transparency
- 43 · text · Our Board of Directors meets quarterly to review programmatic impact, financial health, and strategic direction. We adhere to global NGO standards for financial reporting and operational integrity.

## src/app/(main)/about/page.tsx

Routes: /about

- 9 · title · About Our Mission
- 11 · description · Learn about Youth Advancement for Development (YAD) and our mission to empower Cambodian youth through education, technology, and community support.
- 13 · title · About Our Mission | YAD Cambodia
- 15 · description · Learn about Youth Advancement for Development (YAD) and our mission to empower Cambodian youth through education, technology, and community support.
- 22 · name · Home
- 23 · name · About Our Mission

## src/app/(main)/about/team/alumni/[slug]/page.tsx

Routes: /about/team/alumni/[slug]

- 21 · title · Member Not Found
- 25 · text · | Youth Action for Development
- 26 · text · Learn more about
- 26 · text · at Youth Action for Development.
- 29 · title · Member Not Found
- 55 · text · Error fetching member:
- 73 · text · arrow_back
- 75 · text · Back to Alumni

## src/app/(main)/about/team/alumni/page.tsx

Routes: /about/team/alumni

- 7 · title · Alumni Mentors | YAD Cambodia
- 8 · description · Meet the former residents who return to guide the next generation at YAD Cambodia.
- 21 · text · Extended Network
- 26 · text · Alumni Mentors.
- 30 · text · Former residents who return to guide the next generation, committed to transparency, accountability, and sustainable impact.
- 40 · text · Commitment to Transparency
- 42 · text · Our Board of Directors meets quarterly to review programmatic impact, financial health, and strategic direction. We adhere to global NGO standards for financial reporting and operational integrity.

## src/app/(main)/about/team/resident/[slug]/page.tsx

Routes: /about/team/resident/[slug]

- 21 · title · Member Not Found
- 25 · text · | Youth Action for Development
- 26 · text · Learn more about
- 26 · text · at Youth Action for Development.
- 29 · title · Member Not Found
- 55 · text · Error fetching member:
- 73 · text · arrow_back
- 75 · text · Back to Residents

## src/app/(main)/about/team/resident/page.tsx

Routes: /about/team/resident

- 7 · title · Residents | YAD Cambodia
- 8 · description · Meet the dedicated university students living and learning at YAD Cambodia.
- 21 · text · Our Community
- 26 · text · The Residents.
- 30 · text · YAD is guided by a dedicated team of professionals and a volunteer Board of Directors committed to transparency, accountability, and sustainable impact.
- 40 · text · Commitment to Transparency
- 42 · text · Our Board of Directors meets quarterly to review programmatic impact, financial health, and strategic direction. We adhere to global NGO standards for financial reporting and operational integrity.

## src/app/(main)/apply/layout.tsx

Routes: /apply

- 4 · title · Student Applications | YAD
- 6 · description · Apply for dormitory programs, scholarships, and youth development initiatives at YAD Cambodia.

## src/app/(main)/apply/page.tsx

Routes: /apply

- 1 · text · use client
- 35 · text · Failed to submit application
- 42 · text · Your application could not be submitted. Your answers are still here. Please try again.
- 55 · text · Application Submitted
- 58 · text · Thank you for applying to YAD Cambodia.
- 62 · text · check_circle
- 64 · text · We've received your application!
- 67 · text · Our team will review your application and get back to you within 2-3 weeks.
- 70 · text · Return home
- 81 · text · Student Applications
- 84 · text · Apply for our dormitory programs, scholarships, and youth development initiatives.
- 96 · text · Application Form
- 101 · text · First Name
- 105 · name · firstName
- 110 · placeholder · John
- 115 · text · Last Name
- 119 · name · lastName
- 124 · placeholder · Doe
- 129 · text · Email Address
- 133 · name · email
- 138 · placeholder · john.doe@example.com
- 143 · text · Phone Number
- 147 · name · phone
- 152 · placeholder · +855 12 345 678
- 159 · text · Current Education Level
- 163 · name · educationLevel
- 168 · text · Select your level...
- 169 · value · High School
- 169 · text · High School
- 170 · text · Undergraduate (University)
- 171 · text · Postgraduate
- 172 · text · Vocational Training
- 173 · text · Other
- 179 · text · Why do you want to join YAD Cambodia?
- 182 · text · Please tell us about your goals, background, and how you hope to contribute to our community. (Min. 100 words)
- 187 · name · essay
- 193 · placeholder · I want to join YAD because...
- 205 · text · Submit Application

## src/app/(main)/contact/ContactForm.tsx

Routes: /contact

- 1 · text · use client
- 41 · text · Failed to send message.
- 45 · text · Message sent successfully! We'll be in touch soon.
- 48 · text · Failed to send message. Please try again.
- 59 · text · First Name
- 59 · text · *
- 68 · placeholder · John
- 79 · text · Last Name
- 79 · text · *
- 88 · placeholder · Doe
- 101 · text · Email Address
- 101 · text · *
- 111 · placeholder · john@example.com
- 123 · text · Subject
- 123 · text · *
- 134 · text · Select a topic
- 135 · text · Partnership Inquiry
- 136 · text · Volunteering
- 137 · text · Donations
- 138 · text · Media & Press
- 139 · text · Other
- 150 · text · Message
- 150 · text · *
- 160 · placeholder · How can we help you?
- 177 · text · Send Message

## src/app/(main)/contact/page.tsx

Routes: /contact

- 7 · title · Contact Us
- 9 · description · Get in touch with YAD Cambodia. Reach out for partnerships, inquiries, or more information about our NGO programs in Phnom Penh.
- 11 · title · Contact Us | YAD Cambodia
- 13 · description · Get in touch with YAD Cambodia. Reach out for partnerships, inquiries, or more information about our NGO programs in Phnom Penh.
- 20 · name · Home
- 21 · name · Contact Us
- 32 · text · Reach Out
- 36 · text · Get in Touch.
- 40 · text · We are always looking for new partners, volunteers, and supporters who share our vision of empowering Cambodian youth. Reach out to us using the form below.
- 52 · text · Our Office
- 59 · text · location_on
- 63 · text · Headquarters
- 66 · text · #123 Street 456, Sangkat Toul Tom Poung 1
- 67 · text · Khan Chamkarmon, Phnom Penh
- 69 · text · Cambodia
- 75 · text · mail
- 78 · text · Email
- 84 · text · info@yadkh.org
- 90 · text · phone
- 93 · text · Phone
- 99 · text · +855 12 345 678
- 110 · text · Business Hours
- 114 · text · Monday - Friday
- 115 · text · 8:00 AM - 5:00 PM (ICT)
- 118 · text · Saturday - Sunday
- 119 · text · Closed
- 128 · text · Send a Message

## src/app/(main)/donors/[id]/page.tsx

Routes: /donors/[id]

- 18 · text · name, description
- 24 · title · Donor Not Found
- 29 · text · - YAD Supporter
- 30 · text · Read about
- 30 · text · 's support for YAD Cambodia.
- 58 · text · arrow_back
- 59 · text · Back to All Donors
- 65 · text · volunteer_activism
- 75 · text · Portrait of
- 82 · text · person
- 91 · text · verified
- 92 · text · Verified Supporter
- 102 · text · Global Supporter
- 108 · text · &ldquo;
- 108 · text · &rdquo;
- 115 · text · Donation Date
- 123 · text · Ongoing Support
- 128 · text · Contribution
- 130 · text · favorite
- 130 · text · $
- 143 · text · Join
- 143 · text · in Making a Difference
- 146 · text · Your support helps us continue our mission of empowering Cambodian youth through education and community development.
- 155 · text · Become a Donor Today

## src/app/(main)/donors/page.tsx

Routes: /donors

- 9 · title · Our Donors - YAD Cambodia
- 11 · description · Recognizing the generous individuals and organizations that make our mission possible.
- 30 · text · Our Supporters
- 37 · text · Empowering change, together.
- 44 · text · We extend our deepest gratitude to the generous individuals, families, and organizations who believe in our mission and make our work in Cambodia possible.
- 54 · text · Become a Donor
- 65 · alt · Cambodian students and supporters
- 89 · text · volunteer_activism
- 94 · text · Portrait of
- 123 · text · volunteer_activism
- 127 · text · Be the First!
- 130 · text · Our public donor showcase is currently empty. Your generous contribution can help kickstart our mission and inspire others to give.
- 141 · text · Transparency & Trust.
- 147 · text · security
- 150 · text · Secure Donations
- 153 · text · All transactions are fully encrypted and securely processed.
- 158 · text · pie_chart
- 161 · text · Direct Impact
- 164 · text · 100% of public donations go directly to funding our community projects.
- 169 · text · lock_person
- 172 · text · Privacy Respected
- 175 · text · You have full control over whether your donation is displayed publicly or kept anonymous.

## src/app/(main)/event/page.tsx

Routes: /event

- 9 · title · Events - Youth Advancement for Development
- 11 · description · Join us in creating sustainable change across Cambodia. Discover upcoming opportunities to get involved.
- 26 · text · Learn More

## src/app/(main)/get-involved/page.tsx

Routes: /get-involved

- 7 · title · Get Involved
- 9 · description · Join YAD in empowering youth for sustainable development. Fund, mentor, or partner with us to create waves of positive change.

## src/app/(main)/get-involved/volunteer/page.tsx

Routes: /get-involved/volunteer

- 8 · title · Volunteer With Us | YAD Programs
- 10 · description · Volunteer with Youth Advancement for Development (YAD) in Cambodia. Teach, build, and explore while staying at our central Phnom Penh homestay.
- 15 · name · Home
- 16 · name · Get Involved
- 17 · name · Volunteer
- 27 · text · Volunteer With Us
- 31 · text · Join us for a life-changing experience in Cambodia. Whether you have two weeks or two months, your time volunteering directly supports our youth empowerment programs.
- 40 · text · What You Will Do
- 44 · text · Learn about the YAD programs and visit our community schools
- 45 · text · Work on construction and painting projects to improve facilities
- 46 · text · Teach courses on health, hygiene, and English
- 47 · text · Volunteer with community events
- 48 · text · Take a Khmer cooking class with our DLTC students
- 49 · text · Participate in community exercise classes at the Riverside
- 54 · text · Cultural Excursions
- 58 · text · During your time with us, we plan several excursions to must-see sights around Cambodia. In Phnom Penh, participants have the option to visit the breathtaking Royal Palace, the National Museum, and important historical sites like the Choeung Ek Killing Field and S-21 Toul Sleng Museum. We will introduce you to local cuisine and market shopping.
- 64 · text · Cambodia prides itself on its temples, and we are happy to share our spectacular history during visits to Wat Phnom and Angkor Wat in Siem Reap. You&apos;ll have the option to experience a rural Khmer village homestay to immerse yourself in the culture!
- 73 · text · night_shelter
- 74 · text · Accommodation Details
- 77 · text · Air-conditioning or fan options
- 78 · text · Mattress, pillow, clean sheets provided
- 79 · text · Storage units for belongings
- 80 · text · Access to Tuk-Tuk transportation
- 81 · text · Great location in the middle of Phnom Penh
- 82 · text · Local staff and volunteers to assist you
- 86 · text · Nightly Cost
- 90 · text · Single Room:
- 90 · text · $7–$9
- 93 · text · Double Room:
- 93 · text · $10–$12
- 96 · text · Group Dorm:
- 96 · text · $8 per person
- 101 · text · Daily Dining
- 105 · text · Breakfast:
- 105 · text · $2.00
- 108 · text · Lunch:
- 108 · text · $3.50
- 111 · text · Dinner:
- 111 · text · $2.00
- 116 · text · Apply to Volunteer
- 119 · text · All proceeds go towards funding YAD and helping the youth of Cambodia.

## src/app/(main)/impact/page.tsx

Routes: /impact

- 10 · title · Our Impact & Stories
- 12 · description · Explore YAD's real-time impact dashboard, interactive Cambodia map, student journey infographic, and inspiring stories of young Cambodian leaders driving sustainable development.
- 14 · title · Our Impact & Stories | YAD Cambodia
- 16 · description · Explore YAD's real-time impact dashboard, interactive Cambodia map, and inspiring stories of young Cambodian leaders driving sustainable development.
- 23 · name · Home
- 24 · name · Our Impact

## src/app/(main)/news/page.tsx

Routes: /news

- 9 · title · News & Updates
- 11 · description · Read the latest news, success stories, and updates from Youth Advancement for Development (YAD) Cambodia.
- 13 · title · News & Updates | YAD Cambodia
- 15 · description · Read the latest news, success stories, and updates from Youth Advancement for Development (YAD) Cambodia.
- 22 · name · Home
- 23 · name · News & Updates
- 35 · text · Latest Updates
- 41 · text · News & Stories
- 46 · text · Stay up to date with the impact of our programs, upcoming events, and stories from the youth leaders of Cambodia.
- 60 · text · Coming Soon
- 66 · text · Our Stories, Loading...
- 71 · text · We are actively building a space to share the powerful stories of our students, volunteers, and the communities we serve. Sign up below to be the first to know when we launch.
- 82 · text · Subscribe for Updates
- 84 · text · arrow_downward
- 93 · text · Return Home

## src/app/(main)/page.tsx

Routes: /

- 15 · title · YAD | Youth Advancement for Development — NGO in Cambodia
- 17 · description · Youth Advancement for Development (YAD) is an independent Cambodian NGO focused on youth empowerment, housing, leadership training, and community education.
- 19 · title · YAD | Youth Advancement for Development — NGO in Cambodia
- 21 · description · Youth Advancement for Development (YAD) is an independent Cambodian NGO focused on youth empowerment, housing, leadership training, and community education.
- 33 · name · What is Youth Advancement for Development (YAD)?
- 36 · text · Youth Advancement for Development (YAD), previously known as the Attitude Centre for Education (ACE), is an independent Cambodian NGO that provides education, housing, training, and work experience to disadvantaged youth in Cambodia.
- 41 · name · What programs does YAD Cambodia offer?
- 44 · text · YAD offers comprehensive Dormitory & Leadership Training, Porridge for Hope nutrition programs, and Community Schools teaching Life Skills and English in slum communities.
- 49 · name · How can I volunteer or donate to YAD?
- 52 · text · You can support YAD's mission by visiting our Donate or Get Involved pages. We welcome international donors, volunteers, and those looking to stay at our Homestay.
- 57 · name · Where is YAD located?
- 60 · text · YAD is headquartered in Phnom Penh, Cambodia, but our impact and mobile education programs reach underprivileged communities across multiple provinces.
- 65 · name · Why is youth empowerment important in Cambodia?
- 68 · text · Empowering youth is critical for Cambodia's future leaders. By providing housing, education, and life skills, we help students secure meaningful employment and uplift their communities.

## src/app/(main)/partner/page.tsx

Routes: /partner

- 9 · title · Our Partners - Youth Advancement for Development
- 10 · description · Driving Change Through Strategic Partnerships.
- 20 · text · Local Organizations

## src/app/(main)/privacy/page.tsx

Routes: /privacy

- 6 · title · Privacy Policy | YAD Cambodia
- 7 · description · Learn how Youth Advancement for Development (YAD) protects and manages your data.
- 19 · text · Legal
- 23 · text · Privacy Policy.
- 27 · text · Effective Date:
- 38 · text · 1. Information We Collect
- 41 · text · Youth Advancement for Development ("YAD", "we", "our", or "us") respects your privacy. We collect personal information you provide to us directly, such as when you volunteer, donate, sign up for our newsletter, or contact us. This may include your name, email address, phone number, and payment information (processed securely by our payment partners).
- 51 · text · 2. How We Use Your Information
- 54 · text · We use the information we collect to process donations, send updates about our programs, coordinate volunteer activities, and improve our services. We do not sell, rent, or lease your personal data to third parties.
- 62 · text · 3. Data Security
- 65 · text · We implement appropriate technical and organizational security measures to protect your personal information against accidental or unlawful destruction, loss, alteration, and unauthorized disclosure or access.
- 73 · text · 4. Your Rights
- 76 · text · Depending on your location, you may have the right to access, correct, or delete your personal data. If you wish to exercise these rights or unsubscribe from our communications, please contact us.
- 84 · text · 5. Contact Us
- 87 · text · If you have any questions about this Privacy Policy, please contact us at:
- 89 · text · Email:
- 89 · text · info@yadkh.org
- 91 · text · Address:
- 91 · text · Phnom Penh, Cambodia

## src/app/(main)/programs/community-schools/page.tsx

Routes: /programs/community-schools

- 9 · title · Community Schools | YAD Programs
- 11 · description · Learn about YAD's Community Schools and Slum Education programs bringing English and Life Skills to marginalized areas in Cambodia.
- 16 · name · Home
- 17 · name · Programs
- 18 · name · Community Schools
- 28 · text · Programs
- 31 · text · Community Schools & Slum Education
- 35 · text · Taking education directly to where it&apos;s needed most. We provide vital English and Life Skills education to children in poverty-stricken urban slum communities.
- 44 · text · Bridging the Gap
- 48 · text · Our mobile tutoring units and pop-up classrooms ensure no child is left behind due to geographical or economic barriers. By teaching critical Life Skills and foundational English directly within slum communities, we advance the abilities and opportunities of Cambodia&apos;s most vulnerable youth.
- 56 · text · school
- 57 · text · Program Centers
- 60 · text · We operate out of multiple dedicated community supports across Phnom Penh, including:
- 65 · text · Rudi Boa Center
- 68 · text · Wat Than Heimberg Center
- 71 · text · Youth Leaders Centre (YLC)
- 77 · text · Mobile Tutoring Units
- 80 · text · Reaching over 500 children weekly in marginalized areas with basic literacy and numeracy programs. Our goal is to integrate 80% of participating children into formal schooling systems within 12 months.
- 90 · alt · Community education session in progress
- 97 · text · Providing accessible learning resources to marginalized areas.

## src/app/(main)/programs/dltc/page.tsx

Routes: /programs/dltc

- 9 · title · Dormitory & Leadership Training Centre (DLTC) | YAD Programs
- 11 · description · Learn about YAD's Dormitory & Leadership Training Centre (DLTC) providing housing, scholarships, and life skills training to marginalized Cambodian youth.
- 16 · name · Home
- 17 · name · Programs
- 18 · name · DLTC
- 28 · text · Programs
- 31 · text · Dormitory and Leadership Training Centre (DLTC)
- 35 · text · The DLTC is a core program of Youth Advancement for Development (YAD) supporting marginalized Cambodian youths from remote provinces and urban slum communities.
- 44 · text · Program Overview
- 48 · text · Currently supporting
- 48 · text · 18 talented students
- 48 · text · , the DLTC provides far more than just a place to sleep. We offer comprehensive housing, scholarships, and an immersive environment focused on leadership and life skills to ensure successful university access and graduation.
- 55 · text · Support for Poor Students
- 58 · text · Dormitory housing at the DLTC in central Phnom Penh
- 59 · text · Bicycles for transport to and from classes
- 60 · text · University Scholarships
- 64 · text · Activities and Services
- 67 · text · A leadership training based, self-governance model for all residents
- 69 · text · Weekly leadership seminars on conflict resolution, mental health, and job seeking
- 71 · text · Extensive life skills training and programs
- 72 · text · English and computer classes
- 73 · text · Expert Guest speakers
- 81 · alt · Students waving from balconies of the DLTC building
- 88 · text · One of the YAD programs, Dormitory and Leadership Training Centre

## src/app/(main)/programs/page.tsx

Routes: /programs

- 9 · title · Our Programs
- 11 · description · Explore YAD's core NGO programs in Cambodia: Dormitory & Youth Training, Digital Innovation, and Slum Community Education.
- 13 · title · Our Programs | YAD Cambodia
- 15 · description · Explore YAD's core NGO programs in Cambodia: Dormitory & Youth Training, Digital Innovation, and Slum Community Education.
- 22 · name · Home
- 23 · name · Our Programs

## src/app/(main)/programs/porridge-for-hope/page.tsx

Routes: /programs/porridge-for-hope

- 9 · title · Porridge for Hope | YAD Programs
- 11 · description · Discover YAD's Porridge for Hope program, a nutrition initiative combating malnutrition in Cambodian children since 2016.
- 16 · name · Home
- 17 · name · Programs
- 18 · name · Porridge for Hope
- 28 · text · Programs
- 31 · text · Porridge for Hope
- 35 · text · Combating malnutrition and strengthening communities through consistent nutritional support since 2016.
- 44 · text · Nutrition & Food Security
- 48 · text · The Porridge for Hope program has had enormous success and greatly improved the lives of many individuals in the community. Targeting primarily children aged 5 years and under (alongside older children at other centres), this initiative ensures vital nutritional milestones are met.
- 57 · text · local_dining
- 59 · text · Program Delivery
- 63 · text · Frequency:
- 63 · text · Twice a month
- 66 · text · Reach:
- 66 · text · More than 100 children per session
- 69 · text · Locations:
- 69 · text · Youth Leaders Centre (YLC) and other YAD community centres
- 76 · text · Community Integration
- 79 · text · In a beautiful display of cross-program integration, the porridge is lovingly cooked and served by the university residents of our Dormitory and Leadership Training Centre (DLTC), allowing them to give back directly to the community.
- 89 · alt · Over 100 children receiving porridge at the Youth Leaders Centre
- 96 · text · Children from the community receiving their bi-monthly nutrition support.

## src/app/(main)/report/page.tsx

Routes: /report

- 10 · title · Radical Transparency & Annual Reports
- 12 · description · Explore YAD's annual reports and independent third-party audits. We are committed to an open-book policy.
- 14 · title · Radical Transparency | YAD Cambodia
- 16 · description · Explore YAD's annual reports and independent third-party audits. We are committed to an open-book policy.
- 25 · name · Home
- 26 · name · Radical Transparency
- 34 · text · [RadicalTransparencyPage] Failed to fetch reports:

## src/app/(main)/services/page.tsx

Routes: /services

- 9 · title · Our Services
- 10 · description · Explore the YAD Homestay in Phnom Penh, compare room rates and request a stay.
- 20 · name · Home
- 21 · name · Our Services
- 27 · aria-label · Homestay details
- 34 · text · Accommodation With Purpose
- 38 · text · Whether you are a short-term visitor, a volunteer, or looking for a long-term stay in Phnom Penh, our central location offers comfortable living alongside our community. By staying with us, you directly fund our youth empowerment programs.
- 44 · text · What&apos;s Included
- 47 · text · Free Wi-Fi access
- 48 · text · Clean drinking water
- 49 · text · Hot water
- 50 · text · Room cleaning once a week
- 51 · text · Access to Tuk-Tuk transportation networks
- 55 · text · Authentic Khmer Dining
- 58 · text · Guests at the homestay have the chance to try authentic, home-style Khmer food cooked by our university residents from the DLTC program. Residents are also happy to teach guests Khmer cooking techniques!
- 64 · text · Breakfast / Lunch / Dinner:
- 64 · text · $2.00 USD per meal
- 73 · text · bed
- 75 · text · Single Rooms
- 81 · text · king_bed
- 83 · text · Double Rooms
- 89 · text · bunkbed
- 91 · text · Group &amp; Dormitory
- 101 · text · Current Rates
- 109 · text · Short Term (Nightly)
- 114 · text · Room Type
- 115 · text · Price (USD)
- 120 · text · Single Room (Fan / Air-con)
- 121 · text · $7.00 / $9.00
- 124 · text · Double Room (Fan / Air-con)
- 125 · text · $10.00 / $12.00
- 128 · text · Group (Min 5 people)
- 129 · text · $6.00 per person
- 138 · text · Long Term (Monthly)
- 143 · text · Room Type
- 144 · text · Price (USD)
- 149 · text · Single Room (Fan / Air-con)
- 150 · text · $120.00 / $180.00
- 153 · text · Double Room (Fan / Air-con)
- 154 · text · $150.00 / $210.00
- 161 · text · *Rates are subject to change. Please contact us to confirm current availability and pricing.

## src/app/(main)/terms/page.tsx

Routes: /terms

- 6 · title · Terms of Service | YAD Cambodia
- 8 · description · Terms and conditions for using the Youth Advancement for Development (YAD) website.
- 20 · text · Legal
- 24 · text · Terms of Service.
- 28 · text · Effective Date:
- 39 · text · 1. Acceptance of Terms
- 42 · text · By accessing and using the Youth Advancement for Development ("YAD") website, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website.
- 50 · text · 2. Use of Content
- 53 · text · All content on this website, including text, graphics, logos, and images, is the property of YAD Cambodia or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or modify any content without explicit written permission.
- 62 · text · 3. Donations
- 65 · text · All donations made through our website are voluntary and non-refundable. By donating, you confirm that you are authorized to use the payment method provided. We use secure third-party processors and do not store your full financial information.
- 74 · text · 4. Limitation of Liability
- 77 · text · YAD provides this website on an "as is" and "as available" basis. We make no warranties, expressed or implied, regarding the website's operation or the information contained within it. We will not be liable for any damages arising from the use of this site.
- 86 · text · 5. Changes to Terms
- 89 · text · We reserve the right to modify these Terms of Service at any time. Any changes will be posted on this page with an updated effective date. Your continued use of the site constitutes acceptance of the modified terms.

## src/app/(portal)/portal/bookings/page.tsx

Routes: /portal/bookings

- 13 · text · Loading bookings...

## src/app/(portal)/portal/components/PortalHeader.tsx

Routes: /portal/bookings, /portal/dashboard, /portal/donations, /portal/volunteer

- 1 · text · use client
- 29 · text · group
- 32 · text · YAD
- 32 · text · Portal
- 37 · aria-label · Member portal
- 43 · text · Overview
- 50 · text · My Bookings
- 57 · text · My Donations
- 64 · text · Volunteer
- 72 · title · Back to Website
- 75 · text · public
- 76 · text · Website
- 81 · title · Sign Out
- 85 · text · logout
- 86 · text · Sign Out
- 93 · aria-label · Portal navigation
- 112 · text · Overview
- 120 · text · My Bookings
- 128 · text · My Donations
- 136 · text · Volunteer
- 143 · text · Back to Website
- 149 · text · Sign Out

## src/app/(portal)/portal/dashboard/page.tsx

Routes: /portal/dashboard

- 12 · text · Good morning
- 13 · text · Good afternoon
- 14 · text · Good evening

## src/app/(portal)/portal/donations/page.tsx

Routes: /portal/donations

- 22 · text · Loading donations...

## src/app/(portal)/portal/error.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 15 · text · Portal Error:
- 22 · text · warning
- 24 · text · Something went wrong
- 26 · text · We encountered an unexpected error while loading this page. Our team has been notified.
- 30 · text · Try again
- 37 · text · Return to Dashboard

## src/app/(portal)/portal/layout.tsx

Routes: /portal/bookings, /portal/dashboard, /portal/donations, /portal/volunteer

- 5 · title · User Portal | YAD
- 6 · robots · noindex, nofollow

## src/app/(portal)/portal/volunteer/page.tsx

Routes: /portal/volunteer

- 21 · text · use server

## src/app/api/cron/media-cleanup/route.ts

Routes: standalone, runtime-selected or unreferenced

- 14 · error · CRON_SECRET is not set
- 22 · text · Listing abandoned uploads failed
- 23 · error · Listing failed
- 30 · text · Removing abandoned uploads failed

## src/app/api/newsletter/route.ts

Routes: standalone, runtime-selected or unreferenced

- 13 · text · A valid email address is required.
- 18 · CHECK_YOUR_EMAIL · Check your email to confirm your subscription.
- 27 · error · Too many requests. Please try again later.
- 34 · error · Valid email address is required.
- 47 · text · token, confirmed_at
- 55 · subject · Confirm your YAD Cambodia newsletter subscription
- 58 · heading · Please confirm your subscription
- 59 · text · If you did not ask for this, ignore this email and nothing will be sent.
- 61 · label · Confirm subscription
- 70 · text · Newsletter signup failed
- 71 · error · Internal Server Error

## src/app/api/stripe/webhook/route.ts

Routes: standalone, runtime-selected or unreferenced

- 41 · text · Missing signature or webhook secret
- 45 · text · Unknown verification error
- 46 · text · Stripe webhook signature verification failed
- 47 · text · Webhook Error: invalid signature
- 69 · text · Failed to record Stripe event in ledger
- 74 · text · Stripe webhook processing failed
- 79 · error · Processing failed
- 103 · text · Stripe dispute opened — manual review required
- 108 · text · Payment dispute opened
- 109 · text · . Respond in the Stripe dashboard before the deadline.
- 121 · text · Checkout session without valid metadata
- 131 · text · status, donor_name, amount
- 139 · text · Donation amount mismatch — not marking completed
- 169 · text · status, amount
- 173 · text · Checked In
- 173 · text · Checked Out
- 176 · text · Booking amount mismatch — not confirming
- 193 · subject · Your homestay booking is confirmed — YAD Cambodia
- 196 · heading · Booking confirmed
- 197 · text · We received your payment of USD
- 239 · text · Partial refund recorded

## src/app/auth/callback/route.ts

Routes: standalone, runtime-selected or unreferenced

- 19 · text · Supabase Auth Error during code exchange:
- 25 · text · Unhandled Server Error in callback route:

## src/app/auth/forgot-password/page.tsx

Routes: /auth/forgot-password

- 5 · title · Reset your password
- 9 · title · Reset your password

## src/app/auth/login/page.tsx

Routes: /auth/login

- 9 · text · Just a moment...

## src/app/auth/register/page.tsx

Routes: /auth/register

- 9 · text · Just a moment...

## src/app/auth/reset-password/page.tsx

Routes: /auth/reset-password

- 7 · title · Choose a new password
- 16 · title · Choose a new password
- 21 · text · This reset link is no longer valid.
- 23 · text · Request a new one
- 25 · text · .

## src/app/donate/flow/layout.tsx

Routes: /donate/flow

- 6 · title · Secure Checkout | YAD
- 7 · description · Make a secure donation to Youth Advancement for Development (YAD) Cambodia.
- 20 · text · YAD Cambodia
- 27 · text · Back to donations

## src/app/donate/flow/page.tsx

Routes: /donate/flow

- 1 · text · use client
- 30 · text · Please fill in all fields and provide consent.
- 46 · text · Failed to create donation draft
- 52 · text · Something went wrong. Please try again.
- 70 · text · Donation details
- 73 · text · Registration number:
- 81 · text · Read our financial reports
- 87 · text · Select Amount
- 99 · text · $
- 105 · text · Enter an amount from $1 to $100,000 USD.
- 109 · text · Custom Amount
- 112 · text · $
- 117 · placeholder · Custom Amount
- 130 · text · Your Information
- 135 · text · First Name
- 135 · text · *
- 140 · placeholder · Jane
- 149 · text · Last Name
- 149 · text · *
- 154 · placeholder · Doe
- 163 · text · Email Address
- 163 · text · *
- 168 · placeholder · jane.doe@example.com
- 187 · text · I understand this donation is made to Youth Advancement for Development (YAD) Cambodia, a registered Cambodian NGO.
- 200 · text · Proceed to Secure Checkout
- 201 · text · lock
- 211 · text · Summary
- 215 · text · Total
- 218 · text · USD

## src/app/donate/page.tsx

Routes: /donate

- 9 · title · Donate
- 11 · description · Invest in Cambodia's future leaders. Your contribution funds safe housing, digital literacy, and community education.

## src/app/error.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 34 · text · warning
- 39 · text · Something Went Wrong
- 43 · text · Something didn&apos;t work as expected. Our team has been notified. Please try again.
- 53 · text · refresh
- 55 · text · Try Again

## src/app/global-error.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 28 · text · warning
- 33 · text · Something Went Wrong
- 37 · text · We encountered an unexpected problem. Please try refreshing the page.
- 45 · text · refresh
- 47 · text · Refresh Page

## src/app/layout.tsx

Routes: all layouts

- 53 · default · YAD — Youth Advancement for Development Cambodia
- 54 · template · %s | YAD Cambodia
- 57 · description · YAD is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, dormitory programs, and community development in slums.
- 58 · applicationName · YAD Cambodia
- 63 · text · NGO Cambodia
- 64 · text · Youth Development Cambodia
- 65 · text · Education NGO Cambodia
- 66 · text · Cambodia Tech
- 67 · text · YAD Cambodia
- 68 · text · Youth Empowerment
- 69 · text · Cambodia Community Programs
- 70 · text · Nonprofit Organization Cambodia
- 72 · name · YAD Cambodia
- 73 · creator · YAD Cambodia
- 74 · publisher · Youth Advancement for Development
- 76 · title · YAD — Youth Advancement for Development Cambodia
- 78 · description · YAD is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, and community development.
- 80 · siteName · YAD Cambodia
- 86 · title · YAD — Youth Advancement for Development Cambodia
- 88 · description · YAD is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, and community development.
- 109 · title · YAD Cambodia
- 146 · name · Youth Action for Development (YAD)
- 150 · description · Empowering Cambodian youth through education and community development.
- 162 · name · Youth Action for Development (YAD)
- 169 · fontFamily · var(--font-plus-jakarta-sans), system-ui, sans-serif

## src/app/loading.tsx

Routes: standalone, runtime-selected or unreferenced

- 6 · text · Just a moment...

## src/app/newsletter/ManageSubscription.tsx

Routes: /newsletter

- 1 · text · use client
- 21 · text · Something went wrong.
- 26 · text · Your subscription is confirmed. Thank you.
- 27 · text · You have been unsubscribed.
- 36 · text · Confirm my subscription

## src/app/newsletter/page.tsx

Routes: /newsletter

- 5 · title · Newsletter
- 16 · text · Confirm subscription
- 20 · text · Please use the link from your email.

## src/app/not-found.tsx

Routes: standalone, runtime-selected or unreferenced

- 13 · text · explore_off
- 18 · text · 404
- 22 · text · Page Not Found
- 26 · text · This page has moved or doesn&apos;t exist yet. Let&apos;s get you back on track.
- 37 · text · home
- 39 · text · Return Home

## src/app/opengraph-image.tsx

Routes: standalone, runtime-selected or unreferenced

- 5 · alt · YAD — Youth Advancement for Development
- 20 · background · linear-gradient(to bottom right, #f0fdf4, #ffffff)
- 34 · alt · YAD Logo
- 47 · text · Youth Advancement for Development

## src/app/payment/PaymentSelectorClient.tsx

Routes: /payment

- 1 · text · use client
- 39 · text · Choose Payment Method
- 57 · text · credit_card
- 62 · text · International Card
- 68 · text · Pay securely using Credit/Debit card (Visa, Mastercard, etc.), Google Pay, or Apple Pay.
- 75 · text · VISA
- 80 · text · MC
- 85 · text · G-Pay
- 90 · text · Apple
- 109 · text · qr_code_scanner
- 114 · text · Bakong KHQR & Local Bank
- 120 · text · Pay via Cambodian banks (ABA, Wing, ACLEDA, etc.) by scanning the KHQR code or performing a bank transfer.
- 127 · text · KHQR
- 132 · text · ABA
- 137 · text · Bakong
- 148 · text · credit_card
- 151 · text · Proceed to Secure Card Payment
- 154 · text · You will be redirected to our dedicated card checkout page where you can pay securely using Visa, Mastercard, Google Pay, or Apple Pay.
- 164 · text · Continue to Card Payment
- 165 · text · arrow_forward
- 172 · text · account_balance
- 175 · text · Proceed to Cambodian Local Payment
- 178 · text · You will be presented with our official local payment details, and be able to input your bank transfer reference ID to verify your payment.
- 188 · text · Continue to Local Payment
- 189 · text · arrow_forward
- 201 · text · Payment Summary
- 206 · text · Description
- 210 · text · Name
- 215 · text · Email
- 222 · text · Total Amount
- 224 · text · $
- 230 · text · verified_user
- 232 · text · Secure & Trusted
- 234 · text · We use state-of-the-art encryption to keep your transaction details fully secure.

## src/app/payment/components/PaymentSummary.tsx

Routes: /payment/local, /payment/stripe

- 16 · text · Payment Summary
- 21 · text · Description
- 25 · text · Name
- 30 · text · Email
- 37 · text · Total Amount
- 39 · text · $

## src/app/payment/local/LocalPaymentClient.tsx

Routes: /payment/local

- 1 · text · use client
- 42 · text · Please enter your transaction ID or reference number.
- 59 · text · Failed to submit verification
- 64 · text · Something went wrong. Please check details and try again.
- 78 · text · Cambodian Local Payment
- 84 · text · arrow_back
- 85 · text · Back to options
- 106 · text · Scan KHQR Code
- 118 · text · Bank Transfer Details
- 138 · text · Verify Your Payment
- 141 · text · Please perform the transfer first. To complete your verification, copy the transaction reference details and paste your bank transaction ID below:
- 150 · text · Required Transfer Description / Memo
- 161 · text · Copy Description
- 169 · text · Bank Transaction ID / Reference Number
- 169 · text · *
- 173 · placeholder · e.g. 123456 or FT26152...
- 180 · text · Copy this code from your bank app receipt screen after completing the transfer.
- 194 · text · Submitting for Verification...
- 198 · text · Confirm & Submit Payment
- 199 · text · verified
- 212 · text · info
- 214 · text · What Happens Next?
- 216 · text · After submitting your Transaction ID, our financial team will verify it. This process typically takes under 2 hours. You will receive an official confirmation email once confirmed.

## src/app/payment/local/components/BankAccountDetails.tsx

Routes: /payment/local

- 19 · text · account_balance
- 22 · text · Bank Transfer
- 25 · text · Perform a direct local bank transfer
- 34 · text · Bank Name
- 40 · title · Copy Bank Name
- 51 · text · Account Name
- 57 · title · Copy Account Name
- 68 · text · Account Number
- 76 · title · Copy Account Number

## src/app/payment/local/components/KHQR.tsx

Routes: /payment/local

- 14 · text · KHQR
- 20 · text · KHQR payment code for
- 27 · text · Enter this amount
- 28 · text · USD

## src/app/payment/local/page.tsx

Routes: /payment/local

- 8 · title · Local Cambodian Payment | YAD Cambodia
- 9 · description · Complete your payment via Bakong KHQR or local bank transfer.

## src/app/payment/page.tsx

Routes: /payment

- 8 · title · Secure Payment Options | YAD Cambodia
- 9 · description · Select your preferred payment method to complete your payment.

## src/app/payment/stripe/StripePaymentClient.tsx

Routes: /payment/stripe

- 1 · text · use client
- 27 · text · International Card Payment
- 33 · text · arrow_back
- 34 · text · Back to options
- 40 · text · Please enter your credit or debit card details below. All transaction information is securely encrypted and processed by Stripe.
- 52 · text · verified_user
- 54 · text · Stripe Secure
- 56 · text · Your payment is processed by Stripe, meeting PCI-DSS Level 1 compliance standards.

## src/app/payment/stripe/page.tsx

Routes: /payment/stripe

- 7 · title · Secure Card Payment | YAD Cambodia
- 8 · description · Complete your payment securely via international credit or debit card.

## src/app/payment/success/page.tsx

Routes: /payment/success

- 9 · title · Payment Confirmation | YAD Cambodia
- 10 · description · Your transaction details and verification status.
- 47 · text · Error retrieving Stripe session inside generic success page:
- 60 · text · Pending Confirmation
- 61 · text · Pending Confirmation
- 102 · text · Donation Pending Verification
- 104 · text · Thank You for Your Impact!
- 105 · text · Payment status unavailable
- 110 · text · We have received your local payment details for a donation of
- 111 · text · $
- 111 · text · .
- 114 · text · Our finance team will verify the transfer shortly.
- 119 · text · Thank you
- 122 · text · ,
- 125 · text · ! Your contribution of
- 126 · text · $
- 126 · text · will provide safe housing and education support for a student in Cambodia.
- 130 · text · We could not verify a payment from this link. If you paid, contact YAD before attempting another payment.
- 139 · text · Booking Payment Pending
- 141 · text · Booking Payment Successful!
- 142 · text · Booking status unavailable
- 147 · text · We have received your bank transfer reference details for a booking amount of
- 148 · text · $
- 148 · text · .
- 151 · text · Your booking status will be updated to "Confirmed" once our team approves the transfer.
- 157 · text · Thank you
- 160 · text · ,
- 163 · text · ! Your homestay reservation payment of
- 164 · text · $
- 164 · text · is complete. Your reservation is now officially confirmed.
- 168 · text · We could not verify a booking payment from this link. Contact YAD to check your reservation.
- 182 · text · Back to Homepage
- 191 · text · Go to Bookings Dashboard

## src/app/twitter-image.tsx

Routes: standalone, runtime-selected or unreferenced

- 5 · alt · YAD — Youth Advancement for Development
- 20 · background · linear-gradient(to bottom right, #f0fdf4, #ffffff)
- 34 · alt · YAD Logo
- 47 · text · Youth Advancement for Development

## src/features/Entities/auth/components/ForgotPasswordForm.tsx

Routes: /auth/forgot-password

- 1 · text · use client
- 21 · text · Something went wrong.
- 29 · text · If an account exists for that address, we have emailed a link to choose a new password.
- 34 · text · Email address
- 35 · name · email
- 43 · text · Send reset link
- 48 · text · Back to sign in

## src/features/Entities/auth/components/LoginForm.tsx

Routes: /auth/login

- 1 · text · use client
- 65 · text · opacity-0 pointer-events-none
- 68 · text · Placeholder error
- 99 · text · An unexpected error occurred.
- 100 · text · Login failed
- 102 · text · Logged in successfully!
- 118 · text · Failed to login with Google.
- 119 · text · Failed to login with Google.
- 139 · transform · translate(200 200) scale(1.1)
- 145 · text · Welcome to YAD Cambodia
- 148 · text · Join our community to empower youth, volunteer for meaningful projects, and manage your homestays. Together, we can make a difference.
- 160 · text · login
- 163 · text · Welcome Back
- 166 · text · Sign in to your YAD account
- 173 · label · Email Address
- 175 · placeholder · user@example.com
- 183 · label · Password
- 185 · placeholder · ••••••••
- 195 · text · Forgot password?
- 207 · text · error
- 208 · text · Placeholder error
- 221 · text · Sign In
- 222 · text · arrow_forward
- 238 · text · Or continue with
- 252 · alt · Google logo
- 257 · text · Google
- 269 · text · Don't have an account?
- 274 · text · Register

## src/features/Entities/auth/components/RegisterForm.tsx

Routes: /auth/register

- 1 · text · use client
- 63 · text · opacity-0 pointer-events-none
- 97 · text · An unexpected error occurred.
- 98 · text · Registration failed
- 100 · text · Account created successfully!
- 116 · text · Failed to login with Google.
- 117 · text · Failed to login with Google.
- 137 · transform · translate(200 200) scale(1.1)
- 143 · text · Join YAD Cambodia
- 146 · text · Become a part of our community. Volunteer for projects, donate to causes you care about, and manage your homestays easily.
- 157 · text · person_add
- 160 · text · Create an Account
- 163 · text · Sign up to get started
- 174 · text · Please correct the errors below before submitting.
- 180 · label · First Name
- 181 · placeholder · Sokha
- 187 · label · Last Name
- 188 · placeholder · Chen
- 196 · label · Email Address
- 198 · placeholder · user@example.com
- 206 · label · Password
- 208 · placeholder · ••••••••
- 216 · label · Confirm Password
- 218 · placeholder · ••••••••
- 231 · text · error
- 245 · text · Sign Up
- 246 · text · how_to_reg
- 262 · text · Or continue with
- 276 · alt · Google logo
- 281 · text · Google
- 293 · text · Already have an account?
- 298 · text · Log In

## src/features/Entities/auth/components/ResetPasswordForm.tsx

Routes: /auth/reset-password

- 1 · text · use client
- 25 · text · Something went wrong.
- 28 · text · Password changed
- 36 · text · New password
- 38 · name · password
- 46 · text · Repeat new password
- 48 · name · confirmPassword
- 61 · text · Change password

## src/features/Entities/bookings/BookingSection.tsx

Routes: /services

- 1 · text · use client
- 38 · text · We couldn't send your request.
- 49 · text · Request a homestay
- 52 · text · Send your preferred dates and guest details. Our team will check availability and reply by email.
- 58 · text · Thank you. We received your request and will email you.
- 64 · text · Check-in date
- 66 · name · check_in
- 74 · text · Check-out date
- 75 · name · check_out
- 78 · text · First name
- 79 · name · firstName
- 82 · text · Last name
- 83 · name · lastName
- 86 · text · Email address
- 87 · name · email
- 90 · text · Phone
- 91 · name · phone
- 94 · text · Guests
- 95 · name · guests_count
- 104 · text · Dietary needs or other requests
- 105 · name · special_request
- 114 · text · Send request

## src/features/Entities/bookings/components/BookingRowActions.tsx

Routes: /admin/bookings

- 1 · text · use client
- 28 · "Availability Review" · Availability Review
- 28 · label · Start review
- 28 · done · Review started
- 29 · "Payment Pending" · Payment Pending
- 29 · label · Reject transfer
- 29 · done · Transfer rejected
- 30 · label · Confirm payment
- 30 · done · Payment confirmed
- 31 · "Checked In" · Checked In
- 31 · label · Check in
- 31 · done · Guest checked in
- 32 · "Checked Out" · Checked Out
- 32 · label · Check out
- 32 · done · Guest checked out
- 33 · label · Cancel booking
- 33 · done · Booking cancelled
- 34 · "No Show" · No Show
- 34 · label · Mark as no-show
- 34 · done · Marked as no-show
- 38 · text · Choose a room
- 47 · text · Availability Review
- 62 · text · Couldn't update this booking. Refresh the page and try again.
- 66 · text · Booking updated
- 74 · successMessage · Stay confirmed.
- 85 · label · Confirm stay
- 112 · text · Update booking
- 113 · text · The booking for
- 114 · text · Update booking
- 123 · text · Confirm stay for
- 124 · text · unknown number of
- 125 · submitLabel · Confirm stay
- 130 · text · Add a room under Homestays before approving bookings.
- 133 · label · Room
- 137 · name · roomId
- 139 · text · Choose a room
- 143 · text · (sleeps
- 143 · text · )

## src/features/Entities/bookings/components/BookingsTable.tsx

Routes: /admin/bookings

- 1 · text · use client
- 65 · text · Not assigned
- 84 · text · Ref.
- 104 · text · Actions
- 115 · label · Bookings
- 131 · searchLabel · Search bookings
- 132 · searchPlaceholder · Search by guest name
- 136 · label · Booking status
- 137 · allLabel · All statuses
- 143 · title · No bookings yet.
- 144 · title · No bookings match these filters.

## src/features/Entities/bookings/components/UserBookingsTable.tsx

Routes: /portal/bookings

- 1 · text · use client
- 60 · text · Any Room
- 69 · text · -
- 88 · text · Checked In
- 90 · text · Payment Pending
- 92 · text · Pending Confirmation
- 94 · text · No Show
- 108 · text · Action
- 112 · text · Payment Pending
- 114 · text · Pay Now
- 125 · title · My Bookings
- 126 · description · Manage your homestay reservations and track your upcoming trips.
- 132 · searchPlaceholder · Search rooms or statuses...
- 143 · emptyMessage · You have no booking history matching this search.

## src/features/Entities/donations/components/DonateHero.tsx

Routes: /donate

- 1 · text · use client
- 37 · start · top top
- 38 · end · bottom top
- 48 · start · top top
- 49 · end · bottom top
- 59 · start · top top
- 60 · end · bottom top
- 82 · text · 100% of Donations Create Local Impact
- 91 · text · Their Potential. Your Catalyst.
- 103 · text · Transforming communities isn&apos;t just about charity; it&apos;s about structural investment. By funding education, secure housing, and digital literacy, you are directly engineering Cambodia&apos;s future leaders.
- 118 · alt · Students learning in a classroom, supported by community donations
- 120 · placeholder · blur

## src/features/Entities/donations/components/DonationImpact.tsx

Routes: /donate

- 10 · text · Your Impact
- 15 · text · $25
- 17 · text · Funds one month of nutritious meals for 5 children in our Porridge for Hope program.
- 22 · text · Most Common
- 24 · text · $50
- 26 · text · Provides 1 month of safe housing, leadership training, and university access at our Dormitory and Leadership Training Centre.
- 31 · text · $100
- 33 · text · Sponsors a Mobile Tutoring Unit, bringing basic literacy to over 100 children in marginalized urban slums.
- 42 · text · View Annual Reports for Financial Transparency
- 43 · text · arrow_forward

## src/features/Entities/donations/components/DonationOptions.tsx

Routes: /donate

- 1 · text · use client
- 17 · text · Direct Impact
- 22 · text · Fund the Framework.
- 28 · text · We don't deal in generic charity. We deal in highly targeted, structural interventions.
- 32 · text · When you donate to YAD, you aren't just giving money; you are activating specific, measurable resources that dismantle barriers to education.
- 39 · text · verified_user
- 40 · text · Secure SSL
- 43 · text · account_balance
- 44 · text · Tax Deductible
- 52 · text · Choose Your Impact Level
- 75 · text · Fund this tier
- 77 · text · arrow_right_alt
- 91 · text · Enter a Custom Amount

## src/features/Entities/donations/components/DonationRowActions.tsx

Routes: /admin/donations

- 1 · text · use client
- 19 · text · Anonymous donor
- 29 · text · Couldn't update this donation. Refresh the page and try again.
- 33 · text · Transfer verified
- 33 · text · Transfer rejected
- 44 · label · Verify
- 47 · label · View receipt (new tab)
- 50 · label · Reject transfer
- 65 · text · Only verify after finding reference
- 65 · text · (none given)
- 65 · text · on the bank statement. The donation is then marked as completed.
- 66 · text · The donation is marked as failed. Do this when the transfer is not on the bank statement.
- 68 · text · Verify transfer
- 68 · text · Reject transfer

## src/features/Entities/donations/components/DonationsTable.tsx

Routes: /admin/donations

- 1 · text · use client
- 44 · text · Pending Payment
- 67 · text · Has an account
- 85 · text · Ref.
- 103 · text · Actions
- 111 · text · Anonymous donor
- 113 · label · Receipt
- 116 · text · Receipt for
- 116 · text · anonymous donor
- 116 · text · (opens in a new tab)
- 125 · label · Donations
- 137 · searchLabel · Search donations
- 138 · searchPlaceholder · Search by donor name
- 142 · label · Payment method
- 143 · allLabel · All methods
- 148 · label · Donation status
- 149 · allLabel · All statuses
- 155 · title · No donations yet.
- 156 · title · No donations match these filters.

## src/features/Entities/donations/components/DonorFormModal.tsx

Routes: /admin/donors

- 1 · text · use client
- 36 · name · Donor name
- 37 · email · Email
- 39 · donation_date · Donation date
- 43 · description · About this donor
- 50 · text · Changes saved
- 50 · text · Donor added
- 64 · text · Add donor
- 65 · text · Save changes
- 65 · text · Add donor
- 70 · name · name
- 76 · name · email
- 85 · name · amount
- 94 · name · donation_date
- 103 · name · country
- 106 · name · status
- 107 · text · Active
- 108 · text · Archived
- 114 · name · is_public
- 117 · label · Show on the website
- 118 · description · The donor's name appears on the public donors page.
- 124 · description · Shown on the public donor page when the donor is public.
- 127 · name · photo
- 137 · name · description

## src/features/Entities/donations/components/DonorsTable.tsx

Routes: /admin/donors

- 1 · text · use client
- 55 · text · Couldn't delete this donor. Refresh the page and try again.
- 58 · text · Donor deleted
- 62 · text · Couldn't delete this donor. Check your connection and try again.
- 68 · text · —
- 95 · header · On website
- 97 · text · Hidden
- 106 · text · Actions
- 113 · label · Edit
- 117 · label · Delete donor
- 126 · label · Donors
- 137 · searchLabel · Search donors
- 137 · searchPlaceholder · Search by donor name
- 139 · title · No donors yet.
- 139 · label · Add donor
- 140 · title · No donors match this search.
- 155 · text · this donor
- 156 · description · The donor is removed from the website and from staff records. This can't be undone.
- 157 · confirmText · Delete donor

## src/features/Entities/donations/components/ProgressIndicator.tsx

Routes: /donate/flow, /payment/local, /payment, /payment/stripe

- 7 · label · Details
- 8 · label · Payment
- 32 · text · check

## src/features/Entities/donations/components/ShareDonationLink.tsx

Routes: /payment/success

- 1 · text · use client
- 13 · text · Donation page link copied.
- 17 · text · Select and copy the donation page link.
- 22 · text · Copy donation page link
- 24 · aria-label · Public donation page link

## src/features/Entities/donations/components/StripeEmbeddedCheckout.tsx

Routes: /payment/stripe

- 1 · text · use client
- 32 · text · Failed to create Stripe Embedded session
- 42 · text · error
- 43 · text · Payment Setup Failed
- 53 · text · Initializing secure checkout...

## src/features/Entities/donations/components/UserDonationsTable.tsx

Routes: /portal/donations

- 1 · text · use client
- 56 · text · Total Contributed
- 59 · text · $
- 67 · text · Donate Again
- 86 · text · $
- 124 · text · Receipt
- 135 · text · download
- 136 · text · Download
- 139 · text · N/A
- 149 · title · My Donations
- 150 · description · Track your past contributions and download tax receipts.
- 157 · searchPlaceholder · Search by status or method...
- 164 · emptyMessage · You haven't made any donations yet.

## src/features/Entities/events/components/EventCTA.tsx

Routes: /event

- 18 · text · Get Involved
- 25 · text · Ready to make an Impact?
- 31 · text · Whether you want to volunteer on the ground, lend your skills, or support our initiatives financially, there&apos;s a place for you in our movement.
- 41 · text · Join Our Next Event
- 49 · text · Become a Member

## src/features/Entities/events/components/EventFormModal.tsx

Routes: /admin/events

- 1 · text · use client
- 32 · name · Event name
- 33 · description · Description
- 38 · image_alt · Describe the image
- 45 · text · Changes saved
- 45 · text · Event added
- 59 · text · Add event
- 60 · text · Save changes
- 60 · text · Add event
- 65 · name · name
- 75 · name · description
- 82 · name · venue
- 87 · name · status
- 88 · text · Upcoming
- 89 · text · Ongoing
- 90 · text · Completed
- 91 · text · Cancelled
- 97 · description · Leave empty for no limit.
- 102 · name · capacity
- 114 · description · Shown on the events page.
- 117 · name · image
- 122 · description · For people who can't see the image. Leave empty if it adds nothing.
- 127 · name · image_alt

## src/features/Entities/events/components/EventGrid.tsx

Routes: /event

- 24 · text · object-cover transition-transform duration-700 group-hover:scale-105
- 28 · text · Upcoming
- 33 · text · Past Event
- 48 · text · schedule
- 51 · text · location_on
- 94 · text · Donate
- 100 · text · Capacity:
- 127 · text · Donate

## src/features/Entities/events/components/EventHero.tsx

Routes: /event

- 22 · text · Community Action
- 30 · text · Our Events.
- 38 · text · Join us in creating sustainable change across Cambodia. Discover upcoming opportunities to get involved or explore the impact of our recent community initiatives.
- 53 · alt · Volunteers in action
- 55 · placeholder · blur

## src/features/Entities/events/components/EventsTable.tsx

Routes: /admin/events

- 1 · text · use client
- 58 · text · Couldn't delete this event. Refresh the page and try again.
- 61 · text · Event deleted
- 65 · text · Couldn't delete this event. Check your connection and try again.
- 90 · header · Date and time
- 93 · text · No date yet
- 98 · text · No venue yet
- 103 · text · No limit
- 112 · text · Actions
- 119 · label · Edit
- 123 · label · Delete event
- 132 · label · Events
- 145 · searchLabel · Search events
- 146 · searchPlaceholder · Search by event name
- 150 · label · Event status
- 151 · allLabel · All statuses
- 157 · title · No events yet.
- 157 · label · Add event
- 158 · title · No events match these filters.
- 173 · text · this event
- 174 · description · The event is removed from the website and from staff records. This can't be undone.
- 175 · confirmText · Delete event

## src/features/Entities/homestays/components/HomestaysTable.tsx

Routes: /admin/homestays

- 1 · text · use client
- 64 · text · bed
- 72 · text · No photos
- 94 · text · Actions
- 101 · label · Edit
- 115 · label · Rooms
- 128 · searchLabel · Search rooms
- 129 · searchPlaceholder · Search by room name
- 133 · label · Room status
- 134 · allLabel · All statuses
- 141 · title · No rooms yet.
- 142 · label · Add room
- 144 · title · No rooms match these filters.

## src/features/Entities/homestays/components/RoomFormModal.tsx

Routes: /admin/homestays

- 1 · text · use client
- 14 · name · Room name
- 29 · text · Changes saved
- 29 · text · Room added
- 47 · text · Add room
- 48 · text · Save changes
- 48 · text · Add room
- 53 · name · name
- 59 · description · Guests, 1 to 20.
- 64 · name · capacity
- 75 · name · status
- 76 · text · Available
- 77 · text · Occupied
- 78 · text · Maintenance
- 83 · name · photos
- 89 · description · The first photo represents the room.

## src/features/Entities/members/components/MemberFormModal.tsx

Routes: /admin/members

- 1 · text · use client
- 37 · first_name · First name
- 38 · last_name · Last name
- 39 · email · Email
- 40 · type · Member type
- 42 · role · Role shown on the card
- 43 · bio · Short bio
- 44 · biography · Story in English
- 45 · khmer_biography · Story in Khmer
- 53 · twitter · X (Twitter)
- 65 · text · Changes saved
- 65 · text · Member added
- 85 · placeholder · https://
- 96 · text · Add member
- 97 · text · Save changes
- 97 · text · Add member
- 101 · title · Basic details
- 106 · name · first_name
- 114 · name · last_name
- 123 · name · email
- 131 · name · type
- 132 · text · Founder
- 133 · text · Resident
- 134 · text · Alumni
- 140 · name · status
- 143 · text · Active
- 144 · text · Inactive
- 145 · text · Pending
- 146 · text · Archived
- 150 · description · For example: board member, program lead
- 151 · name · role
- 154 · name · photos
- 160 · description · The first photo is shown on the member card and at the top of the profile. The others appear through the story.
- 171 · title · Profile
- 172 · description · One or two sentences for the member card.
- 173 · name · bio
- 181 · name · biography
- 186 · description · The same photo markers work here.
- 189 · name · khmer_biography
- 196 · name · quote
- 201 · name · vision
- 206 · description · Separate entries with commas.
- 209 · name · education
- 213 · description · Separate entries with commas.
- 216 · name · experience
- 220 · description · Separate entries with commas.
- 223 · name · achievements
- 229 · title · Social links

## src/features/Entities/members/components/MemberProfile.tsx

Routes: /about/governance/[slug], /about/team/alumni/[slug], /about/team/resident/[slug]

- 1 · text · use client
- 43 · text · at YAD
- 72 · text · &ldquo;
- 72 · text · &rdquo;
- 81 · text · Vision
- 90 · text · Experience
- 108 · rel · noopener noreferrer
- 113 · text · open_in_new
- 115 · text · (opens in a new tab)
- 128 · text · My Story
- 141 · text · English
- 154 · text · ខ្មែរ
- 178 · text · Photos
- 201 · text · school
- 203 · text · Education
- 213 · text · check
- 226 · text · emoji_events
- 229 · text · Achievements
- 239 · text · stars

## src/features/Entities/members/components/MembersTable.tsx

Routes: /admin/members

- 1 · text · use client
- 56 · text · Couldn't delete this member. Refresh the page and try again.
- 59 · text · Member deleted
- 63 · text · Couldn't delete this member. Check your connection and try again.
- 78 · text · —
- 88 · text · Actions
- 95 · label · Edit
- 99 · label · Delete member
- 108 · label · Members
- 126 · searchLabel · Search members
- 127 · searchPlaceholder · Search by name or email
- 131 · label · Member type
- 132 · allLabel · All types
- 137 · label · Member status
- 138 · allLabel · All statuses
- 144 · title · No members yet.
- 144 · label · Add member
- 145 · title · No members match these filters.
- 152 · text · this member
- 153 · description · The member is removed from the team pages and from staff records. This can't be undone.
- 154 · confirmText · Delete member

## src/features/Entities/members/components/OrgChartTree.tsx

Routes: /about/governance

- 13 · aria-label · Co-founders and board members
- 27 · aria-label · Founding team

## src/features/Entities/members/components/PhotoStory.tsx

Routes: /about/governance/[slug], /about/team/alumni/[slug], /about/team/resident/[slug]

- 1 · text · use client
- 33 · text · Photo of
- 42 · text · View larger:
- 76 · text · mb-6 whitespace-pre-line
- 97 · text · (max-width: 768px) 50vw, 504px
- 115 · text · (max-width: 768px) 100vw, 460px
- 133 · text · Larger photo

## src/features/Entities/members/components/TeamMemberCard.tsx

Routes: /about/governance, /about/team/alumni, /about/team/resident

- 27 · text · Portrait of

## src/features/Entities/partners/components/PartnerCTA.tsx

Routes: /partner

- 18 · text · Join Our Coalition
- 25 · text · Become a Partner.
- 31 · text · Are you ready to invest in the next generation of leaders? Join our coalition and help us scale our proven development programs across communities that need them most.
- 41 · text · Partner Inquiry

## src/features/Entities/partners/components/PartnerFormModal.tsx

Routes: /admin/partners

- 1 · text · use client
- 31 · name · Organisation name
- 32 · contact_person · Contact person
- 33 · email · Email
- 35 · partnership_type · Partnership type
- 44 · text · Changes saved
- 44 · text · Partner added
- 57 · text · Add partner
- 58 · text · Save changes
- 58 · text · Add partner
- 63 · name · name
- 73 · name · contact_person
- 82 · name · email
- 91 · name · phone
- 93 · placeholder · 012 345 678
- 102 · description · For example: sponsor, NGO partner, university
- 107 · name · partnership_type
- 115 · description · The whole logo is kept, with its transparent background.
- 118 · name · logo
- 124 · name · notes

## src/features/Entities/partners/components/PartnerGrid.tsx

Routes: /partner

- 1 · text · use client
- 17 · text · All Partners
- 20 · text · All Partners
- 35 · text · Global Network, Local Impact.
- 40 · text · Our network spans international NGOs, local grassroots organizations, and corporate partners committed to youth advancement.
- 74 · rel · noopener noreferrer

## src/features/Entities/partners/components/PartnerHero.tsx

Routes: /partner

- 22 · text · Corporate & Community Alliances
- 30 · text · Driving change through partnerships.
- 38 · text · We collaborate with visionary organizations globally and locally to amplify our impact across Cambodia. Together, we are building sustainable futures for young changemakers.
- 53 · alt · Partner collaborations and community impact
- 55 · placeholder · blur

## src/features/Entities/partners/components/PartnersTable.tsx

Routes: /admin/partners

- 1 · text · use client
- 52 · text · Couldn't delete this partner. Refresh the page and try again.
- 56 · text · Partner deleted
- 60 · text · Couldn't delete this partner. Check your connection and try again.
- 83 · text · —
- 90 · text · —
- 94 · text · Actions
- 101 · label · Edit
- 106 · label · Delete partner
- 116 · label · Partners
- 129 · searchLabel · Search partners
- 130 · searchPlaceholder · Search by name, contact or email
- 133 · title · No partners yet.
- 133 · label · Add partner
- 134 · title · No partners match this search.
- 149 · text · this partner
- 150 · description · The partner is removed from the website and from staff records. This can't be undone.
- 151 · confirmText · Delete partner

## src/features/Entities/users/components/UserFormModal.tsx

Routes: /admin/users

- 1 · text · use client
- 25 · email · Email
- 25 · password · Temporary password
- 29 · ROLE_HELP · Administrators can use every staff page. Managers can edit events, programs, members and partners, and view donations and bookings. Users only see their own portal.
- 36 · text · Access changed
- 36 · text · User added
- 49 · text · Change access for
- 49 · text · Add user
- 51 · text · The person signs in with this email and the temporary password.
- 53 · text · Change access
- 53 · text · Add user
- 60 · name · email
- 70 · name · password
- 85 · name · role
- 86 · text · Administrator
- 87 · text · Manager
- 88 · text · User

## src/features/Entities/users/components/UsersTable.tsx

Routes: /admin/users

- 1 · text · use client
- 56 · text · Couldn't delete this user. Refresh the page and try again.
- 59 · text · User deleted
- 63 · text · Couldn't delete this user. Check your connection and try again.
- 85 · header · Last signed in
- 90 · text · Actions
- 97 · label · Change access
- 99 · text · Change access for
- 101 · label · Delete user
- 110 · label · Users
- 123 · searchLabel · Search users
- 124 · searchPlaceholder · Search by email or access
- 127 · title · No users yet.
- 127 · label · Add user
- 128 · title · No users match this search.
- 143 · text · this user
- 144 · description · The account is removed and the person can no longer sign in. This can't be undone.
- 145 · confirmText · Delete user

## src/features/Static/about/AboutHero.tsx

Routes: /about

- 18 · text · Who We Are
- 26 · text · Youth Advancement for development
- 34 · text · Previously known as the Attitude Centre for Education (ACE), YAD is an independent Cambodian NGO dedicated to nurturing the next generation of leaders. We provide education, housing, training, and work experience to disadvantaged youth.
- 49 · alt · Cambodian youth engaging in educational activities
- 51 · placeholder · blur

## src/features/Static/about/CorePurpose.tsx

Routes: /about

- 1 · text · use client
- 26 · start · top top
- 65 · alt · Students in classroom
- 77 · text · Core Purpose.
- 82 · text · Driving sustainable change through three foundational pillars of youth empowerment.

## src/features/Static/about/OurStory.tsx

Routes: /about

- 1 · text · use client
- 14 · label · The Origin
- 15 · title · Attitude Centre for Education
- 18 · description · Our journey began with a simple but profound mission: teaching Life Skills and English to children in poverty-stricken communities. Operating as an independent Cambodian NGO, we focused entirely on bringing accessible education to urban slums where traditional schooling was out of reach.
- 19 · stat · 30
- 20 · statLabel · first students
- 21 · text · Life Skills
- 21 · text · English Literacy
- 21 · text · Urban Slum Outreach
- 25 · label · The Expansion
- 26 · title · Advanced Centre for Empowerment
- 29 · description · As our impact grew, so did our vision. Rebranding to the Advanced Centre for Empowerment, we launched three pillars serving university students, malnourished children, and international volunteers.
- 30 · stat · 400+
- 31 · statLabel · youth supported
- 32 · text · DLTC Dormitory
- 32 · text · Porridge for Hope
- 32 · text · Social Enterprise
- 36 · label · Present Day
- 37 · title · Youth Advancement for Development
- 40 · description · Today, we move forward under our new banner with modernised digital literacy and sustainable community development programmes, while remaining true to our core mission: to empower Cambodia's next generation of leaders.
- 41 · stat · 743+
- 42 · statLabel · students empowered
- 43 · text · Digital Literacy
- 43 · text · Leadership Training
- 43 · text · Career Placement
- 132 · text · Our evolution.
- 136 · text · From grassroots community education to a comprehensive empowerment network — our journey defined by a singular commitment.
- 178 · text · col-start-2 row-start-1
- 204 · transformOrigin · 24px 24px

## src/features/Static/about/TheoryOfChange.tsx

Routes: /about

- 1 · text · use client
- 12 · title · Donors & Partners
- 15 · text · Scholarship Funding
- 15 · text · Operational Grants
- 15 · text · In-kind Support
- 20 · title · YAD Programs
- 23 · text · DLTC Dormitory
- 23 · text · Porridge for Hope
- 23 · text · Community Schools
- 28 · title · Empowered Youth
- 31 · text · 94% Career Placement
- 31 · text · University Graduates
- 31 · text · Community Leaders
- 36 · title · A Better Cambodia
- 39 · text · Reduced Youth Poverty
- 39 · text · Civic Participation
- 39 · text · Systemic Change
- 92 · text · stroke-dashoffset 0.7s cubic-bezier(0.05, 0.7, 0.1, 1)
- 101 · text · opacity 0.3s ease
- 123 · text · Theory of Change
- 128 · text · How your support creates change.
- 132 · text · Every dollar donated follows a clear, measurable pathway from input to lasting societal impact. This is our accountability framework.
- 146 · text · transition-all duration-700
- 209 · text · stroke-dashoffset 0.7s ease
- 215 · text · opacity 0.3s ease
- 237 · text · Based on the Logical Framework Approach (LFA) — the international standard for NGO impact reporting.
- 244 · text · View Full Financials
- 245 · text · arrow_forward
- 251 · aria-label · YAD Theory of Change framework
- 254 · text · Stage
- 255 · text · Name
- 256 · text · Outputs

## src/features/Static/dashboard/components/AdminDashboard.tsx

Routes: /admin/dashboard

- 21 · label · Applications to review
- 26 · label · Volunteer requests to answer
- 29 · label · Inquiries to reply to
- 30 · label · New booking requests
- 33 · label · Bookings in review
- 38 · label · Booking payments to confirm
- 43 · label · Donation transfers to verify
- 49 · admin · an administrator
- 50 · manager · a manager
- 51 · user · a user
- 65 · text · Waiting on you
- 69 · text · in all
- 75 · text · Nothing is waiting. New applications, requests and transfers will appear here.
- 90 · text · Open
- 105 · text · joined as
- 110 · text · from
- 111 · text · an anonymous donor
- 111 · text · by
- 134 · what · Waiting work
- 137 · label · Figures
- 140 · label · Active members
- 145 · label · Active programs
- 150 · label · Received this month
- 165 · text · Recent activity
- 169 · text · No donations or new accounts yet.

## src/features/Static/dashboard/components/UserDashboard.tsx

Routes: /portal/dashboard

- 30 · text · ,
- 30 · text · !
- 33 · text · Welcome to your personal YAD Cambodia portal. Manage your homestay bookings, track your donation history, and find new opportunities to volunteer with our community.
- 45 · text · Prepare for your upcoming stay
- 51 · text · Review your booking
- 59 · title · Homestays
- 63 · actionText · Manage Bookings
- 68 · text · Upcoming Stay
- 74 · text · calendar_today
- 81 · text · You don't have any upcoming bookings. Plan your next stay with us!
- 88 · title · Donations
- 92 · actionText · View History
- 97 · text · Recent Contribution
- 106 · text · info
- 107 · text · Status:
- 113 · text · You haven't made any donations yet. Your support helps empower the youth of Cambodia.
- 121 · title · Volunteer
- 125 · actionText · Find Opportunities
- 130 · text · Latest Engagement
- 139 · text · check_circle
- 140 · text · Status:
- 146 · text · Join our volunteer network and make a direct impact in the community.

## src/features/Static/financials/charts/AllocationDonut.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 50 · transition · opacity 0.2s
- 61 · text · 100%
- 63 · text · of your donation
- 76 · text · %
- 83 · aria-label · Donation allocation breakdown
- 86 · text · Category
- 87 · text · Percentage
- 88 · text · Description
- 95 · text · %

## src/features/Static/financials/charts/CustomChartTooltip.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 38 · text · :

## src/features/Static/financials/charts/EfficiencyBars.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 25 · text · $
- 36 · text · s cubic-bezier(0.05, 0.7, 0.1, 1)
- 46 · text · Cost-per-outcome metrics reflect direct program delivery costs, excluding shared overhead.
- 50 · aria-label · Program cost-per-outcome
- 53 · text · Program
- 54 · text · Cost (USD)
- 61 · text · $

## src/features/Static/financials/charts/GrowthBarChart.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 21 · studentsServed · Students Served
- 85 · value · Program Launch
- 105 · aria-label · Year-over-year growth data
- 108 · text · Year
- 109 · text · Students Served
- 110 · text · Graduates

## src/features/Static/getInvole/GetInvolvedHero.tsx

Routes: /get-involved

- 1 · text · use client
- 21 · text · Action & Engagement
- 29 · text · Get involved with YAD
- 37 · text · Volunteer your time, partner with a program or help fund education and housing for young people in Cambodia.
- 45 · text · Explore ways to help
- 59 · alt · Volunteers engaged in community work
- 61 · placeholder · blur

## src/features/Static/getInvole/QuickFormSection.tsx

Routes: /get-involved

- 1 · text · use client
- 25 · text · Submission failed
- 38 · text · Submission Received
- 41 · text · Your interest has been registered. Our operations team will review your profile and respond within 48 hours to discuss deployment or partnership.
- 49 · text · Submit Another Request
- 61 · text · Take Action
- 65 · text · Initiate Contact
- 69 · text · Provide your operational details below. Our team will evaluate your profile and match your capabilities with our highest-priority systemic needs.
- 85 · text · First Name
- 89 · name · firstName
- 104 · text · Last Name
- 108 · name · lastName
- 125 · text · Email Address
- 129 · name · email
- 142 · text · Primary Objective
- 146 · name · interest
- 148 · text · Fund Projects
- 154 · name · interest
- 160 · text · Field Volunteer
- 164 · name · interest
- 166 · text · Partnership
- 177 · text · Operational Context (Optional)
- 181 · name · message
- 198 · text · An unexpected error occurred. Please try again.
- 213 · text · Submit Dispatch
- 228 · d · M4 12a8 8 0 018-8v8H4z
- 230 · text · Transmitting...

## src/features/Static/homepage/CommunityVoices.tsx

Routes: /

- 1 · text · use client
- 28 · toggleActions · play none none reverse
- 40 · text · format_quote
- 93 · text · &quot;
- 93 · text · &quot;
- 116 · text · Community Voices
- 120 · text · Hear from the Future Leaders.
- 126 · text · Real stories from the students and alumni whose lives have been transformed through our strategic interventions.
- 145 · text · Read more student stories
- 147 · text · arrow_right_alt

## src/features/Static/homepage/HeroCollage.tsx

Routes: /

- 1 · text · use client
- 24 · text · (min-width: 1024px)

## src/features/Static/homepage/HomeCTA.tsx

Routes: /

- 20 · text · Invest in Potential
- 24 · text · Whether you choose to fund a scholarship, mentor a student, or partner with our initiatives, your involvement is the catalyst for lasting change.
- 29 · text · Fund a Future
- 37 · text · Get Involved

## src/features/Static/homepage/HomeHero.tsx

Routes: /

- 35 · text · Youth Advancement for Development
- 39 · text · Young hands,
- 42 · text · bright
- 52 · d · M3 13 C 40 4, 80 18, 120 9 S 180 6, 197 11
- 60 · text · tomorrows.
- 65 · text · Safe housing, education and life skills for young people from remote provinces and urban slum communities, so they can build the future they imagine.
- 71 · text · Donate
- 77 · text · Explore our programs
- 104 · text · motion-safe:hover:scale-[1.04] motion-safe:hover:rotate-0
- 115 · placeholder · blur
- 136 · text · សង្ឃឹម
- 138 · text · · hope
- 151 · d · M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M13.6 50.4l5.7-5.7M44.7 19.3l5.7-5.7
- 162 · d · M24 42S2 29 2 14.5C2 7.6 7.4 2 14 2c4.3 0 7.9 2.3 10 5.8C26.1 4.3 29.7 2 34 2c6.6 0 12 5.6 12 12.5C46 29 24 42 24 42z
- 172 · d · M3 15c8-10 14-10 19 0s11 10 19 0 11-10 19 0 11 10 17 0

## src/features/Static/homepage/MeasurableImpactSection.tsx

Routes: /

- 1 · text · use client
- 13 · label · Children Reached Weekly
- 15 · description · Through nutrition and community education programs across urban slum communities.
- 18 · storyHook · Meet Sreymom, one of 500+ children we reach every week →
- 23 · label · Years of Impact
- 24 · description · Building youth leadership across Cambodia since 2014.
- 31 · label · Youth Empowered
- 32 · description · With housing, scholarships, and life skills training.
- 35 · storyHook · Follow one student's complete journey through YAD →
- 41 · name · Dormitory & Leadership
- 42 · name · Community Schools
- 43 · name · Porridge for Hope
- 55 · text · Scale of Impact
- 60 · text · When you engage with YAD, you are directly investing in a sustainable cycle of youth empowerment and profound societal transformation. The numbers reflect individual lives forever changed.
- 71 · text · Student Distribution
- 104 · text · Student Distribution

## src/features/Static/homepage/PartnerLogos.tsx

Routes: /

- 10 · text · Trusted by international organizations and local partners

## src/features/Static/homepage/ProgramCards.tsx

Routes: /

- 16 · text · Strategic Interventions
- 20 · text · Three Pillars of Lasting Change.
- 26 · text · Each program is meticulously designed to dismantle a specific systemic barrier preventing Cambodia&apos;s youth from reaching their absolute potential.
- 75 · text · Explore
- 80 · text · arrow_right_alt

## src/features/Static/homepage/VisionSection.tsx

Routes: /

- 13 · text · Empowering Youth for a Better Tomorrow.
- 18 · text · Our mission is to empower a new generation of young leaders and advance the abilities of Cambodia&apos;s future changemakers.
- 33 · text · Our Mission
- 36 · text · To empower a new generation of young leaders
- 39 · text · Youth Advancement for Development (YAD), previously known as the Attitude Centre for Education (ACE), is an independent Cambodian NGO that provides education, housing, training, and work experience to disadvantaged youth in Cambodia.
- 44 · text · From teaching Life Skills and English to slum children to providing accommodation, Leadership Skills, and university support, our work advances the abilities and opportunities of Cambodia&apos;s future leaders.
- 54 · text · Core Initiatives
- 59 · text · apartment
- 63 · text · Dormitory & Leadership Training
- 66 · text · Provides safe housing, scholarships, and extensive life skills training for promising and talented university students from remote provinces.
- 74 · text · restaurant
- 78 · text · Porridge for Hope & Schools
- 81 · text · Combats malnutrition and brings basic education directly to poverty-stricken communities, reaching hundreds of children weekly.
- 89 · text · diversity_3
- 93 · text · Young Professionals & Volunteers
- 96 · text · Develops workforce readiness and fosters international cross-cultural exchange through our sustainable Homestay enterprise.

## src/features/Static/homepage/infographics/EnhancedStatCard.tsx

Routes: /

- 1 · text · use client
- 100 · text · transition-opacity duration-700
- 118 · text · opacity-100 translate-x-0
- 118 · text · opacity-0 -translate-x-4
- 130 · text · % from last year
- 140 · text · mt-4 transition-all duration-500 delay-1000
- 141 · text · opacity-100 translate-y-0
- 141 · text · opacity-0 translate-y-2
- 146 · text · arrow_forward

## src/features/Static/homepage/infographics/WaffleChart.tsx

Routes: /

- 1 · text · use client
- 54 · text · opacity 0.4s ease
- 63 · text · Each square =
- 63 · text · students
- 79 · aria-label · Student distribution by program
- 82 · text · Program
- 83 · text · Students

## src/features/Static/impact/CambodiaImpactMap/CambodiaImpactMap.tsx

Routes: /impact

- 1 · text · use client
- 18 · text · refresh
- 20 · text · Loading Map
- 66 · text · Where We Work
- 71 · text · Reaching Youth Across Cambodia.
- 75 · text · From the capital to remote provinces, YAD builds pathways to education and opportunity for Cambodia&apos;s most vulnerable youth.
- 81 · text · Select a location
- 91 · text · All locations
- 135 · text · View location data as a table
- 137 · aria-label · Location data
- 140 · aria-label · YAD Cambodia impact locations
- 145 · text · Location
- 148 · text · Students reached
- 151 · text · Programs
- 154 · text · Key metric
- 179 · text · Locations
- 180 · text · Active
- 184 · text · Total Students
- 187 · text · +
- 192 · text · Programs Active
- 195 · text · Types

## src/features/Static/impact/CambodiaImpactMap/CambodiaMapClient.tsx

Routes: /impact

- 1 · text · use client

## src/features/Static/impact/CambodiaImpactMap/ImpactNode.tsx

Routes: /impact

- 1 · text · use client
- 39 · text · students reached
- 58 · transition · fill 0.2s ease, r 0.2s ease

## src/features/Static/impact/CambodiaImpactMap/ProvinceStatsPanel.tsx

Routes: /impact

- 1 · text · use client
- 19 · text · Total Reach
- 24 · text · students across
- 24 · text · locations

## src/features/Static/impact/CambodiaImpactMap/ProvinceTooltip.tsx

Routes: /impact

- 1 · text · use client
- 29 · text · students

## src/features/Static/impact/DonorCalculator.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client
- 13 · label · One mentorship package for a student
- 16 · description · Pairing a student with a working professional for career guidance and life skills coaching.
- 20 · label · One month of safe dormitory housing
- 23 · description · Safe shelter, meals, utilities, and a supportive community for one student for an entire month.
- 27 · label · One semester of academic mentorship
- 30 · description · A full semester of guided academic support, tutoring, and professional development.
- 34 · label · Half a year of full scholarship
- 37 · description · Six months of tuition, housing, and mentorship — a transformative investment in one student's future.
- 41 · label · Career placement support for 3 graduates
- 44 · description · Complete career preparation including resume workshops, interview training, and employer connections.
- 48 · label · A full scholarship year for one student
- 51 · description · The complete YAD experience: housing, tuition, mentorship, and career placement for an entire year.
- 85 · text · Impact Calculator
- 89 · text · See What Your Donation Funds
- 92 · text · Move the slider or type an amount to see exactly how your contribution transforms lives.
- 99 · text · $
- 101 · text · USD
- 113 · text · linear-gradient(to right,
- 115 · aria-label · Donation amount slider
- 119 · text · $5
- 120 · text · $1,000
- 134 · text · Your $
- 134 · text · covers:
- 146 · text · $
- 146 · text · more unlocks:
- 164 · text · Donate $
- 164 · text · Now

## src/features/Static/impact/GlobalFootprint.tsx

Routes: /impact

- 15 · label · Community events recorded
- 18 · label · Program types on the map
- 25 · label · Current residents in our dormitory program
- 27 · text · Community Schools
- 29 · label · Mapped locations with community schools
- 43 · text · Our Global Footprint
- 54 · text · Cambodia
- 61 · text · Locations on our impact map
- 81 · text · Programs by location
- 84 · aria-label · Program types listed on the impact map

## src/features/Static/impact/ImpactHero.tsx

Routes: /impact

- 1 · text · use client
- 20 · text · Impact Report 2026
- 28 · text · Measuring what Matters.
- 36 · text · Beyond the numbers, our true impact is measured in trajectories changed. We believe in radical transparency and rigorous evaluation of every dollar spent and every life touched.
- 51 · alt · Students learning and building their future
- 53 · placeholder · blur

## src/features/Static/impact/ImpactPathCard.tsx

Routes: /get-involved

- 1 · text · use client
- 59 · text · opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out pointer-events-none
- 77 · text · arrow_right_alt

## src/features/Static/impact/ImpactPaths.tsx

Routes: /get-involved

- 18 · text · Take Action
- 23 · text · Choose Your Impact Path.

## src/features/Static/impact/ImpactPreview.tsx

Routes: /

- 14 · alt · Cambodian youth collaborating
- 24 · text · Real-World Impact
- 28 · text · Our Impact in Action
- 32 · text · Witness the energy of Cambodia&apos;s next generation. Through our modern learning spaces, we provide the tools for digital literacy and leadership training that spark real-world change.
- 37 · text · groups
- 39 · text · Youth Empowered This Year

## src/features/Static/impact/RadicalTransparency.tsx

Routes: /report

- 10 · text · KB PDF
- 11 · text · MB PDF
- 26 · text · Accountability
- 31 · text · Radical Transparency
- 37 · text · Trust is the currency of systemic change. We are committed to an open-book policy, ensuring that our partners, donors, and the communities we serve have full visibility into our operations.
- 42 · text · Every year, we publish comprehensive breakdowns of our program expenditures alongside independent third-party audits.
- 53 · text · Annual reports could not be loaded. Please try again later.
- 57 · text · No reports have been published yet. Check back soon.
- 70 · rel · noopener noreferrer
- 82 · text · Published
- 92 · rel · noopener noreferrer
- 96 · text · download
- 102 · text · (
- 102 · text · )
- 104 · text · PDF unavailable
- 112 · text · info
- 113 · text · Audits are conducted annually by independent third parties

## src/features/Static/impact/StudentJourney/StageCard.tsx

Routes: /impact

- 7 · name · student-journey-stage

## src/features/Static/impact/StudentJourney/StudentJourneySection.tsx

Routes: /impact

- 26 · text · The Student Pipeline
- 32 · text · Journey of a Student.
- 35 · text · Follow six stages from a student’s first meeting with YAD to graduation and career support.

## src/features/Static/impact/VoicesOfImpact.tsx

Routes: /impact

- 16 · text · Frontline Stories
- 21 · text · Voices of Impact
- 26 · text · Meet the young changemakers turning potential into reality. These are unfiltered stories from the frontlines of development in Cambodia.
- 37 · text · Read All Dispatches
- 39 · text · arrow_right_alt
- 52 · alt · Young Cambodian woman smiling in a community program
- 61 · text · Community Action
- 64 · text · Sophea's Journey: Leading the Tech Workshop
- 67 · text · How one student mobilized her peers to transform a forgotten classroom into a thriving digital literacy hub that now trains over fifty students weekly.
- 71 · text · By Elena Rostova • 5 min read
- 82 · alt · Students using computers
- 90 · text · Innovation
- 93 · text · Coding the Future in Rural Provinces
- 96 · text · A new curriculum designed by alumni is bringing advanced digital skills to areas previously disconnected from the tech economy.
- 104 · alt · Community gathering
- 112 · text · Education
- 115 · text · Slum Schools See Record Attendance
- 118 · text · How combining nutrition programs with education is breaking the cycle of child labor in urban slums.

## src/features/Static/programs/components/DigitalInnovation.tsx

Routes: /programs

- 14 · alt · Digital Innovation Lab
- 24 · text · code
- 26 · text · Tech Skills
- 38 · text · Digital Innovation
- 44 · text · Bridging the Digital Divide.
- 51 · text · Bridging the digital divide by providing access to modern technology and vital digital literacy skills. Our fully equipped IT labs serve as hubs for coding, digital marketing, and essential computer skills training.
- 61 · text · 3 Fully equipped IT laboratories across the region.
- 62 · text · Comprehensive curriculum including basic IT to advanced programming.
- 63 · text · Partnered with local tech firms for direct internship pipelines.
- 67 · text · check_circle
- 74 · text · The curriculum is currently unavailable for download.

## src/features/Static/programs/components/DormitoryProgram.tsx

Routes: /programs

- 17 · alt · Students gathered in the dormitory common area
- 25 · text · Dormitory Hub
- 26 · text · Leadership Training Center
- 33 · text · 120
- 35 · text · Current Residents
- 38 · text · Promising students from remote provinces provided with safe, full-time accommodation.
- 44 · text · 45+
- 46 · text · Training Modules
- 49 · text · Comprehensive curriculum covering leadership, digital literacy, and civic engagement.
- 60 · text · Infrastructure for Leaders
- 65 · text · More Than Just Housing.
- 72 · text · For promising students from remote, underserved provinces, the barrier to higher education isn't just tuition—it's the severe lack of safe, affordable accommodation in the capital.
- 77 · text · Our Dormitory and Youth Training Center solves this infrastructure gap. But we don't stop at housing. We pair this stable living environment with an intensive leadership curriculum, ensuring these students graduate not just with degrees, but with the capacity to lead.
- 89 · text · Explore the Facility
- 91 · text · arrow_right_alt

## src/features/Static/programs/components/ProgramsHero.tsx

Routes: /programs

- 1 · text · use client
- 22 · text · Core Initiatives
- 30 · text · Systems of Change.
- 38 · text · Our core programs are not isolated efforts; they are an interconnected ecosystem designed to dismantle the specific barriers preventing Cambodian youth from reaching their absolute potential.
- 50 · text · Explore The Framework
- 64 · alt · Students participating in an educational program
- 66 · placeholder · blur

## src/features/Static/programs/components/SlumEducation.tsx

Routes: /programs

- 15 · text · Field Operations
- 20 · text · Taking the Classroom to the Crisis.
- 27 · text · In urban slums, geography and economics conspire to keep children out of formal education. Waiting for them to come to school is not a strategy; we must take the school to them.
- 32 · text · Our mobile tutoring programs deploy directly into marginalized communities, providing the critical literacy and numeracy foundations required to transition these students back into the formal educational system.
- 40 · text · "We don't just teach reading; we teach them that they have the right to be read to, the right to learn, and the right to a future."
- 44 · text · — Lead Field Educator
- 55 · alt · A community education session in a local neighborhood
- 63 · text · Phnom Penh, Cambodia
- 64 · text · Mobile Tutoring Unit Beta
- 71 · text · 500+
- 73 · text · Weekly Attendance
- 76 · text · Children reached consistently every week across four distinct urban zones.
- 81 · text · 80%
- 83 · text · Integration Rate
- 86 · text · Our goal for integrating participating children into formal schooling systems within 12 months.

## src/features/Static/service/ServicesHero.tsx

Routes: /services

- 19 · text · Social Enterprise
- 27 · text · Our Services
- 35 · text · Stay at the YAD Homestay in Phnom Penh. Explore room options, share Khmer meals and request your preferred dates.
- 46 · text · Request a stay
- 54 · text · Explore the homestay
- 68 · alt · Traditional wooden Cambodian home elevated on stilts
- 70 · placeholder · blur

## src/features/Static/volunteer/components/VolunteerPortal.tsx

Routes: /portal/volunteer

- 1 · text · use client
- 47 · text · Application Received. Thank you.
- 49 · text · Failed to register interest. Please try again.
- 57 · title · Field Deployment
- 58 · description · Review active volunteer commitments and explore upcoming tactical field operations.
- 64 · text · Active Opportunities
- 77 · text · Open Deployment
- 89 · text · location_on
- 100 · text · Register Interest
- 108 · text · search_off
- 110 · text · No active deployments.
- 119 · text · My Active Deployments
- 143 · text · Status:
- 156 · text · location_on
- 166 · text · You have no active deployment records.

## src/lib/email/donation-receipt.ts

Routes: /admin/donations

- 14 · subject · Your donation receipt — YAD Cambodia
- 26 · text · YAD Cambodia General Fund
- 27 · orgName · Youth Advancement for Development (YAD) Cambodia

## src/lib/email/notify.ts

Routes: /admin/applications, /admin/bookings, /apply, /contact, /get-involved, /services, /payment/local

- 13 · text · [YAD admin]

## src/lib/email/send.ts

Routes: /admin/applications, /admin/bookings, /admin/donations, /apply, /contact, /get-involved, /services, /newsletter, /payment/local

- 12 · DEFAULT_FROM · YAD Cambodia <noreply@yadcambodia.org>
- 25 · text · Email skipped: RESEND_API_KEY is not set
- 26 · error · Missing RESEND_API_KEY
- 41 · text · Email delivery failed
- 46 · text · Email delivery threw
- 47 · text · Unknown email error

## src/lib/email/templates/DonationReceiptEmail.tsx

Routes: /admin/donations

- 41 · text · Your donation receipt from
- 44 · text · Thank you for your generosity!
- 46 · text · Dear
- 46 · text · ,
- 48 · text · We have received your donation to
- 48 · text · . Your generosity directly funds youth empowerment programs in Cambodia.
- 53 · text · Donation Receipt
- 56 · text · Amount:
- 59 · text · Date:
- 62 · text · Transaction ID:
- 66 · text · This email serves as your official donation receipt.
- 69 · text · Tax deductibility varies by country — please consult your tax advisor.
- 69 · text · does not issue tax receipts for international jurisdictions.
- 79 · text · Registration Number:
- 83 · text · yadcambodia.org
- 97 · fontFamily · -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif
- 102 · padding · 40px 20px
- 106 · boxShadow · 0 2px 8px rgba(0, 0, 0, 0.05)

## src/lib/email/templates/NewsletterWelcomeEmail.tsx

Routes: /newsletter

- 23 · text · Welcome to YAD Cambodia updates!
- 26 · text · You're on the list!
- 28 · text · Hello,
- 30 · text · Thank you for subscribing to the Youth Advancement for Development (YAD) Cambodia newsletter.
- 35 · text · Expect updates on our programs, events, and the direct impact we are making in communities across Cambodia. We're excited to share our journey with you!
- 40 · text · If you have any questions or want to get involved right away, feel free to reply directly to this email or visit our website.
- 47 · text · This email was sent to
- 47 · text · .
- 48 · text · Youth Advancement for Development Cambodia
- 51 · text · yadcambodia.org
- 55 · text · Unsubscribe
- 69 · fontFamily · -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif
- 74 · padding · 40px 20px
- 78 · boxShadow · 0 2px 8px rgba(0, 0, 0, 0.05)

## src/lib/email/templates/NoticeEmail.tsx

Routes: /admin/applications, /admin/bookings, /apply, /contact, /get-involved, /services, /payment/local

- 24 · fontFamily · Arial, sans-serif
- 38 · padding · 12px 24px
- 47 · text · YAD Cambodia

## src/lib/email/templates/VolunteerConfirmationEmail.tsx

Routes: /contact, /get-involved

- 26 · text · We've received your volunteer interest!
- 29 · text · Thank You for Your Interest!
- 31 · text · Hi
- 31 · text · ,
- 33 · text · We've received your volunteer interest submission on
- 33 · text · . Thank you for wanting to make an impact with Youth Advancement for Development (YAD) Cambodia!
- 38 · text · Our team will review your application and contact you within 5–7 business days to discuss next steps and how you can get involved.
- 43 · text · In the meantime, follow us on our social channels to see what we've been up to:
- 48 · text · Facebook
- 50 · text · •
- 52 · text · Instagram
- 54 · text · •
- 56 · text · LinkedIn
- 63 · text · Youth Advancement for Development Cambodia
- 66 · text · yadcambodia.org
- 80 · fontFamily · -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif
- 85 · padding · 40px 20px
- 89 · boxShadow · 0 2px 8px rgba(0, 0, 0, 0.05)

## src/lib/rateLimit.ts

Routes: /admin/applications, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /apply, /contact, /get-involved, /services, /auth/forgot-password, /auth/login, /auth/register, /auth/reset-password, /donate/flow, /newsletter, /payment/local

- 32 · text · Invalid rate limit window:
- 45 · text · Unknown time unit:

## src/lib/site-url.ts

Routes: /services, /auth/forgot-password, /auth/login, /auth/register, /auth/reset-password, /newsletter

- 11 · text · NEXT_PUBLIC_SITE_URL is not configured

## src/lib/stripe.ts

Routes: /payment/stripe, /payment/success

- 4 · text · STRIPE_SECRET_KEY is missing in environment variables

## src/providers/AuthProvider.tsx

Routes: all layouts

- 1 · text · use client
- 47 · text · Error fetching user role:
- 54 · text · Failed to fetch session in AuthProvider:
- 75 · text · Error fetching user role on state change:
- 84 · text · Failed to handle auth state change in AuthProvider:

## src/proxy.ts

Routes: standalone, runtime-selected or unreferenced

- 16 · text · default-src 'self'
- 17 · text · script-src 'self' 'nonce-
- 18 · text · style-src 'self' 'unsafe-inline' https://fonts.googleapis.com
- 19 · text · font-src 'self' data: https://fonts.gstatic.com
- 20 · text · img-src 'self' data: blob: https:
- 21 · text · connect-src 'self' https://api.stripe.com https://checkout.stripe.com https://*.supabase.co wss://*.supabase.co https://*.ingest.sentry.io https://*.ingest.us.sentry.io
- 22 · text · frame-src 'self' https://js.stripe.com https://checkout.stripe.com https://hooks.stripe.com
- 23 · text · worker-src 'self' blob:
- 24 · text · object-src 'none'
- 25 · text · base-uri 'self'
- 26 · text · form-action 'self'
- 27 · text · frame-ancestors 'none'

## src/server/actions/apply.actions.ts

Routes: /admin/applications, /apply

- 1 · text · use server
- 34 · text · [ApplicationAction] Insert Error:
- 35 · text · Failed to submit application. Please try again.
- 38 · text · New student application
- 40 · text · Review it under Admin > Applications.

## src/server/actions/auth.actions.ts

Routes: /auth/forgot-password, /auth/login, /auth/register, /auth/reset-password

- 1 · text · use server
- 22 · TOO_MANY · Too many attempts. Please wait a few minutes and try again.
- 40 · text · Login failed
- 41 · error · Invalid email or password. Please try again.
- 57 · text · Registration failed
- 58 · text · already registered
- 62 · text · An account with this email already exists.
- 63 · text · Failed to register. Please try again.
- 78 · text · Password reset email failed
- 93 · error · This reset link has expired. Request a new one.
- 97 · text · Password update failed
- 98 · error · We couldn't change your password. Try a different one.
- 109 · text · Logout failed
- 127 · error · Failed to generate Google login URL.
- 129 · text · Google login failed
- 130 · error · Failed to initialize Google login. Please try again.

## src/server/actions/booking.actions.ts

Routes: /admin/bookings, /services

- 1 · text · use server
- 44 · text · We couldn't send your request. Please try again.
- 50 · subject · We received your homestay request — YAD Cambodia
- 53 · heading · Your homestay request
- 56 · text · Our team will check availability and email you about your stay.
- 60 · text · New homestay request
- 62 · text · Review it under Admin > Bookings.
- 75 · text · check_in, check_out
- 78 · text · Booking not found.
- 92 · text · That room is already booked for some of these dates.
- 103 · text · Availability Review
- 109 · text · That room was just booked for these dates.
- 113 · text · This booking has already been processed.
- 120 · subject · Your homestay booking is confirmed
- 123 · heading · Your homestay is confirmed
- 126 · text · We look forward to welcoming you.
- 141 · text · A booking cannot move from
- 158 · text · This booking changed. Refresh the page and retry.
- 168 · subject · Your homestay booking is confirmed — YAD Cambodia
- 171 · heading · Booking confirmed
- 172 · text · We have verified your payment. We look forward to welcoming you.

## src/server/actions/contact.actions.ts

Routes: /contact, /get-involved

- 1 · text · use server
- 31 · text · We couldn't send your message. Please try again.
- 37 · subject · We've received your volunteer interest — YAD Cambodia
- 50 · subject · We've received your message — YAD Cambodia
- 53 · heading · Thank you for contacting us
- 54 · text · We have your message and will reply soon.
- 60 · text · New website inquiry
- 62 · text · Read it under Admin > Inquiries.

## src/server/actions/dashboard.actions.ts

Routes: /admin/dashboard

- 1 · text · use server
- 32 · text · amount, status, method, created_at
- 36 · text · Dashboard queue counts could not be loaded

## src/server/actions/donate.actions.ts

Routes: /donate/flow

- 1 · text · use server
- 29 · text · We couldn't start your donation. Please try again.

## src/server/actions/donation.actions.ts

Routes: /admin/donations

- 1 · text · use server
- 25 · text · email, donor_name, amount
- 28 · text · This donation is no longer awaiting verification.

## src/server/actions/donor.actions.ts

Routes: /admin/donors

- 1 · text · use server
- 67 · text · This donor no longer exists.

## src/server/actions/event.actions.ts

Routes: /admin/events

- 1 · text · use server
- 73 · text · This event no longer exists.

## src/server/actions/impact.actions.ts

Routes: /impact

- 1 · text · use server
- 45 · text · Failed to fetch impact stats

## src/server/actions/inquiry.actions.ts

Routes: /admin/inquiries

- 1 · text · use server

## src/server/actions/media-import.actions.ts

Routes: /admin/media

- 1 · text · use server
- 28 · text · id, first_name, last_name, photos, avatar_url
- 29 · text · id, name, avatar_url
- 30 · text · id, name, logo_url
- 31 · text · id, name, image_url
- 32 · text · id, title, image_url
- 76 · text · photos, avatar_url
- 137 · text · Couldn't copy this image.

## src/server/actions/media.actions.ts

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs, /admin/reports

- 1 · text · use server
- 37 · text · Uploads are unavailable. Please try again.

## src/server/actions/member.actions.ts

Routes: /admin/members

- 1 · text · use server
- 111 · text · This member no longer exists.
- 150 · text · photos, avatar_url

## src/server/actions/newsletter.actions.ts

Routes: /newsletter

- 1 · text · use server
- 11 · text · This link is not valid.
- 34 · text · email, confirmed_at
- 38 · text · This link has expired. Please subscribe again.
- 49 · subject · Welcome to YAD Cambodia updates

## src/server/actions/partner.actions.ts

Routes: /admin/partners

- 1 · text · use server
- 52 · text · This partner no longer exists.

## src/server/actions/payment.actions.ts

Routes: /payment/local

- 1 · text · use server
- 25 · text · Pending Payment
- 26 · text · Payment Pending
- 28 · NOT_ACCEPTED · This payment can no longer be submitted. Please contact us if you have paid.
- 45 · error · Too many attempts. Please try again later.
- 50 · error · Please check the transaction reference and try again.
- 56 · error · This payment method is not available.
- 77 · status · Pending Confirmation
- 90 · text · Transfer awaiting verification
- 92 · text · Check it under Admin >
- 96 · text · Failed to submit local payment
- 97 · error · We couldn't submit your payment details. Please try again.

## src/server/actions/portal.actions.ts

Routes: /portal/bookings, /portal/dashboard, /portal/donations, /portal/volunteer

- 1 · text · use server
- 16 · text · id, status, check_in, rooms(name)
- 23 · text · amount, status, created_at
- 30 · text · status, events(name)
- 112 · error · Please log in to sign up.
- 113 · error · No event selected.
- 122 · text · Error signing up for event:
- 126 · text · You have already signed up for this event.
- 127 · text · Failed to register interest. Please try again.

## src/server/actions/program.actions.ts

Routes: /admin/programs

- 1 · text · use server
- 79 · text · This program no longer exists.

## src/server/actions/report.actions.ts

Routes: /admin/reports

- 1 · text · use server
- 33 · text · Validation failed.
- 35 · text · [ReportAction] uploadReport error:
- 60 · text · Validation failed.
- 62 · text · [ReportAction] updateReport error:
- 63 · text · Failed to update report.
- 83 · text · [ReportAction] deleteReport error:
- 84 · text · Failed to delete report.

## src/server/actions/room.actions.ts

Routes: /admin/homestays

- 1 · text · use server
- 38 · text · This room no longer exists.

## src/server/actions/stripe.actions.ts

Routes: /payment/stripe

- 1 · text · use server
- 17 · text · Pending Payment
- 19 · text · Payment Pending
- 25 · text · NEXT_PUBLIC_SITE_URL is not configured
- 41 · error · Invalid payment request.
- 53 · text · amount, status, email
- 56 · error · Donation not found.
- 58 · error · This donation can no longer be paid.
- 66 · text · amount, status
- 69 · error · Booking not found.
- 71 · error · This booking can no longer be paid.
- 77 · error · Invalid payment amount.
- 93 · text · Donation to YAD Cambodia
- 93 · text · Booking Payment
- 94 · text · Payment for
- 119 · text · Error creating Stripe embedded session
- 120 · error · We couldn't start the payment. Please try again.

## src/server/actions/user.actions.ts

Routes: /admin/users

- 1 · text · use server

## src/server/actions/volunteer.actions.ts

Routes: /admin/volunteers

- 1 · text · use server
- 22 · text · id, user_id, status, created_at, event_id, events ( name )
- 39 · text · [VolunteerAction] Fetch error:
- 53 · text · Unknown User
- 55 · text · Unknown Event
- 82 · text · [VolunteerAction] Update error:

## src/server/errors.ts

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /apply, /contact, /get-involved, /services, /donate/flow, /newsletter

- 16 · fallback · An unexpected error occurred. Please try again.

## src/server/media/apply.ts

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs

- 58 · text · Photos must be uploaded, not linked. Please add the photo again.

## src/server/media/legacy.ts

Routes: /admin/media

- 30 · text · Only https links can be copied.
- 31 · text · Links with passwords are refused.
- 34 · text · Links to network addresses are refused.
- 37 · text · The site in this link can't be found.
- 39 · text · Links to internal addresses are refused.
- 52 · text · This isn't a valid link.
- 64 · text · The link redirects too often.
- 71 · text · The image is no longer available at this link (it may have expired).
- 72 · text · The site answered with an error (
- 76 · text · The image is too large.
- 79 · text · The image couldn't be downloaded.
- 88 · text · The image is too large.

## src/server/media/process.ts

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports

- 53 · text · This file isn't a JPEG, PNG, WebP or AVIF image.
- 62 · text · This image couldn't be read. Try saving it again or use another.
- 64 · text · Animated images aren't supported.
- 69 · text · This image is too small. Use one at least
- 69 · text · pixels on each side.
- 94 · text · This file isn't a PDF.

## src/server/media/storage.ts

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports

- 47 · text · That upload isn't valid. Please choose the file again.
- 51 · text · That upload has expired. Please choose the file again.
- 53 · text · This file is too large.
- 59 · text · Could not remove a processed upload
- 91 · text · Image storage failed
- 92 · text · The image couldn't be saved. Please try again.
- 115 · text · Could not delete replaced images

## src/server/permissions/index.ts

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /about/financials, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors, /event, /get-involved, /partner, /report, /services, /donate/flow, /newsletter

- 6 · message · Forbidden: Insufficient permissions
- 19 · text · Unauthorized: You must be logged in
- 39 · text · Forbidden: Requires one of roles:

## src/server/repositories/donations.ts

Routes: /admin/donations

- 15 · text · Pending Payment

## src/server/repositories/donors.ts

Routes: /admin/donors, /about/financials, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /donors, /event, /partner, /report

- 25 · text · All Statuses

## src/server/repositories/events.ts

Routes: /admin/events, /about/financials, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /donors, /event, /partner, /report

- 25 · text · All Statuses
- 55 · text · date, capacity

## src/server/repositories/members.ts

Routes: /admin/members, /about/financials, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /donors, /event, /partner, /report

- 29 · text · All Roles
- 34 · text · All Statuses

## src/server/repositories/partners.ts

Routes: /admin/partners, /about/financials, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /donors, /event, /partner, /report

- 27 · text · All Types

## src/server/repositories/rooms.ts

Routes: /admin/homestays

- 25 · text · All Statuses

## src/server/services/attention.service.ts

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 33 · text · Availability Review
- 34 · text · Pending Confirmation

## src/server/services/audit.service.ts

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /apply, /services

- 24 · text · Failed to write audit log
- 26 · text · Failed to write audit log

## src/server/services/donation-metrics.ts

Routes: /admin/dashboard, /admin/donations

- 23 · text · Pending Payment

## src/server/services/donors.service.ts

Routes: /admin/donors, /about/financials, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /donors, /event, /partner, /report

- 35 · text · id, name, amount, donation_date, description, avatar_url, country, created_at

## src/server/services/events.service.ts

Routes: /admin/events

- 61 · text · Invalid state transition from

## src/server/services/payment-target.service.ts

Routes: /payment/local, /payment, /payment/stripe, /payment/success

- 40 · text · id, donor_name, email, amount, status
- 43 · text · Donation not found
- 49 · text · Anonymous Donor
- 52 · description · Donation to YAD Cambodia
- 61 · text · id, guest_name, amount, status
- 65 · text · Booking not found
- 74 · description · Homestay Booking Reservation
- 80 · text · Failed to load payment target

## src/server/services/reports.service.ts

Routes: /admin/reports

- 65 · text · [ReportsService] Storage upload error:
- 66 · text · Failed to upload file to storage. Please try again.
- 91 · text · [ReportsService] DB insert error:
- 93 · text · Failed to save report record. The uploaded file has been removed.
- 131 · text · Report not found.
- 148 · text · [ReportsService] Storage deletion failed for path "

## src/server/services/users.service.ts

Routes: /admin/audit, /admin/dashboard, /admin/users, /admin/volunteers

- 15 · text · Failed to fetch users:
- 26 · text · user_id, role
- 27 · text · Failed to fetch user roles:
- 64 · text · An account with this email already exists.
- 65 · text · Failed to create the user.
- 74 · text · Failed to assign role to user.
- 82 · text · You cannot remove your own admin access or account.
- 88 · text · The last administrator cannot be removed.
- 95 · text · Failed to update user role.
- 101 · text · Failed to delete user.

## src/server/validators/apply.schema.ts

Routes: /admin/applications, /apply

- 5 · text · First name is required
- 6 · text · Last name is required
- 7 · text · Invalid email address
- 8 · text · Phone is required
- 9 · text · Education level is required
- 10 · text · Essay is required
- 15 · text · Invalid application ID

## src/server/validators/auth.schema.ts

Routes: /auth/forgot-password, /auth/login, /auth/register, /auth/reset-password

- 4 · text · Invalid email address
- 5 · text · Password is required
- 12 · text · Invalid email address
- 13 · text · Password must be at least 8 characters
- 15 · text · First name is required
- 16 · text · Last name is required
- 19 · message · Passwords don't match
- 26 · text · Invalid email address
- 31 · text · Password must be at least 8 characters
- 35 · message · Passwords don't match

## src/server/validators/booking.schema.ts

Routes: /admin/bookings, /services

- 17 · text · Invalid date
- 18 · text · Invalid date
- 26 · text · Name is required
- 27 · text · Invalid email
- 28 · text · Phone is required
- 38 · message · Check-in date cannot be in the past
- 42 · message · Check-out must be after check-in
- 51 · text · Choose a room
- 56 · text · Availability Review
- 57 · text · Payment Pending
- 58 · text · Pending Confirmation
- 61 · text · Checked In
- 62 · text · Checked Out
- 64 · text · No Show
- 71 · text · Availability Review
- 72 · "Availability Review" · Availability Review
- 73 · "Payment Pending" · Payment Pending
- 74 · "Pending Confirmation" · Pending Confirmation
- 74 · text · Payment Pending
- 75 · text · Checked In
- 76 · text · Checked In
- 76 · text · No Show
- 77 · "Checked In" · Checked In
- 77 · text · Checked Out
- 78 · "Checked Out" · Checked Out
- 80 · "No Show" · No Show
- 85 · text · Payment Pending
- 86 · text · Pending Confirmation
- 89 · text · Checked In

## src/server/validators/contact.schema.ts

Routes: /contact, /get-involved

- 5 · text · First name is required
- 6 · text · Last name is required
- 7 · text · Invalid email address
- 11 · error · Please select a valid area of interest.
- 14 · text · Message must be under 2000 characters

## src/server/validators/donate.schema.ts

Routes: /donate/flow

- 6 · text · Minimum donation is $1
- 7 · text · Please contact us for gifts above $100,000
- 8 · text · First name is required
- 9 · text · Last name is required
- 10 · text · Invalid email address

## src/server/validators/donor.schema.ts

Routes: /admin/donors

- 10 · text · Name is required
- 11 · text · Invalid email
- 22 · text · Invalid donor ID
- 27 · text · Invalid donor ID

## src/server/validators/event.schema.ts

Routes: /admin/events

- 11 · text · Name is required
- 17 · text · Keep the description under 200 characters
- 21 · text · Invalid event ID
- 26 · text · Invalid event ID

## src/server/validators/honeypot.ts

Routes: /admin/applications, /admin/bookings, /apply, /contact, /get-involved, /services

- 4 · text · Submission rejected

## src/server/validators/inquiry.schema.ts

Routes: /admin/inquiries

- 14 · text · Invalid inquiry ID

## src/server/validators/media.schema.ts

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/media, /admin/members, /admin/partners, /admin/programs, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident

- 14 · text · Wait for the upload to finish.
- 18 · text · Choose the file again.
- 31 · text · Keep the description under 200 characters
- 53 · message · The photo list couldn't be read.
- 57 · text · Add up to
- 60 · text · Wait for the upload to finish.

## src/server/validators/member.schema.ts

Routes: /admin/members

- 13 · text · First name is required
- 14 · text · Last name is required
- 15 · text · Invalid email
- 37 · text · Invalid member ID
- 42 · text · Invalid member ID

## src/server/validators/partner.schema.ts

Routes: /admin/partners

- 18 · text · Name is required
- 21 · text · Invalid email
- 31 · text · Invalid partner ID
- 35 · text · Invalid partner ID

## src/server/validators/program.schema.ts

Routes: /admin/programs

- 11 · text · Title is required
- 12 · text · Description is required
- 13 · text · Category is required
- 31 · text · Invalid program ID
- 36 · text · Invalid program ID

## src/server/validators/report.schema.ts

Routes: /admin/reports

- 6 · text · Title is required
- 6 · text · Title must be under 200 characters
- 8 · error · Year must be a number
- 9 · text · Year must be an integer
- 10 · text · Year must be 2000 or later
- 11 · text · Year cannot be more than
- 17 · error · Choose the PDF file
- 18 · text · Wait for the upload to finish.
- 21 · text · Choose the PDF file
- 29 · text · Title is required
- 29 · text · Title must be under 200 characters
- 31 · error · Year must be a number
- 32 · text · Year must be an integer
- 33 · text · Year must be 2000 or later
- 34 · text · Year cannot be more than

## src/server/validators/room.schema.ts

Routes: /admin/homestays

- 6 · text · Room name is required

## src/server/validators/user.schema.ts

Routes: /admin/users

- 7 · text · Invalid email address
- 8 · text · Password must be at least 8 characters
- 13 · text · Invalid user ID
- 18 · text · Invalid user ID

## src/server/validators/volunteer.schema.ts

Routes: /admin/volunteers

- 14 · text · Invalid volunteer ID

## src/shared/components/admin/AdminHeader.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 1 · text · use client
- 19 · text · Staff portal
- 29 · label · Open menu
- 38 · text · Staff portal /
- 47 · text · public
- 49 · text · View website
- 50 · text · View website

## src/shared/components/admin/AdminLayoutClient.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 1 · text · use client
- 28 · text · (min-width: 64rem)

## src/shared/components/admin/AdminSidebar.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 1 · text · use client
- 66 · aria-label · Staff navigation
- 70 · text · translate-x-0 shadow-md
- 82 · text · spa
- 84 · text · YAD staff
- 87 · label · Close menu
- 91 · aria-label · Sections
- 127 · text · waiting
- 146 · text · logout
- 148 · text · Sign out

## src/shared/components/admin/data/FilterBar.tsx

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /portal/bookings, /portal/donations

- 1 · text · use client
- 138 · text · Clear filters

## src/shared/components/admin/data/StatusBadge.tsx

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/programs, /admin/users, /admin/volunteers

- 34 · text · size-1.5 shrink-0 rounded-full

## src/shared/components/admin/feedback/ConfirmationDialog.tsx

Routes: /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 1 · text · use client

## src/shared/components/admin/feedback/LoadError.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 15 · text · couldn't be loaded.
- 17 · text · Check your connection and try again. If it keeps happening, tell an administrator.
- 21 · text · Try again

## src/shared/components/admin/forms/FormErrorSummary.tsx

Routes: /admin/bookings, /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users

- 28 · text · Fix this field to save:
- 29 · text · Fix these
- 29 · text · fields to save:

## src/shared/components/admin/forms/FormField.tsx

Routes: /admin/bookings, /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users

- 54 · text · *
- 55 · text · (required)
- 58 · text · (optional)
- 69 · text · error

## src/shared/components/admin/forms/MediaFields.tsx

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs, /admin/reports

- 1 · text · use client
- 12 · UPLOAD_FAILED · The upload didn't finish. Check your connection and try again.
- 138 · text · image
- 154 · text · Replace image
- 154 · text · Choose image
- 158 · text · Remove
- 166 · text · The image will be removed when you save.
- 168 · text · ) is ready to save.
- 169 · text · Or drop an image here.
- 239 · text · Choose another file
- 239 · text · Choose file
- 245 · text · ) is ready to save.
- 246 · text · Or drop the file here.
- 317 · text · You can add up to
- 342 · text · Photo moved to position
- 361 · text · Up to
- 361 · text · photos, JPEG, PNG, WebP or AVIF, each under
- 362 · text · MB.
- 392 · text · Main photo
- 393 · text · · Uploading…
- 399 · text · Describe the photo for people who can't see it
- 416 · text · Make main photo
- 416 · text · Move up
- 425 · text · Move down
- 433 · text · Photo removed. It will be deleted when you save.
- 436 · text · Remove
- 455 · text · photos added
- 455 · text · Add more photos
- 455 · text · Add photos

## src/shared/components/admin/forms/SpecialInputs.tsx

Routes: /admin/donors

- 1 · text · use client
- 26 · text · Currency
- 35 · text · USD
- 36 · text · KHR
- 41 · text · USD
- 71 · text · cursor-pointer py-1.5
- 82 · text · (
- 82 · text · )
- 93 · text · Remove

## src/shared/components/admin/forms/StaffFormDialog.tsx

Routes: /admin/bookings, /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users

- 1 · text · use client
- 77 · text · Cancel

## src/shared/components/admin/forms/useStaffForm.ts

Routes: /admin/bookings, /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users

- 1 · text · use client

## src/shared/components/admin/nav.ts

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 30 · label · Overview
- 31 · name · Dashboard
- 34 · label · Programs
- 36 · name · Events
- 37 · name · Programs
- 39 · name · Applications
- 45 · name · Reports
- 49 · label · People
- 51 · name · Donors
- 52 · name · Members
- 53 · name · Partners
- 55 · name · Volunteers
- 62 · name · Inquiries
- 68 · name · Users
- 72 · label · Operations
- 75 · name · Donations
- 81 · name · Bookings
- 86 · name · Homestays
- 87 · name · Audit log
- 88 · name · Image storage
- 110 · text · Staff portal

## src/shared/components/admin/ui/AddRecordButton.tsx

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users

- 1 · text · use client
- 14 · text · add

## src/shared/components/admin/ui/IconButton.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /portal/bookings, /portal/donations

- 18 · top · bottom-full left-1/2 mb-1.5 -translate-x-1/2
- 19 · bottom · top-full left-1/2 mt-1.5 -translate-x-1/2
- 20 · left · right-full top-1/2 mr-1.5 -translate-y-1/2

## src/shared/components/admin/ui/Menu.tsx

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 1 · text · use client
- 208 · rel · noopener noreferrer
- 262 · text · expand_more

## src/shared/components/admin/ui/RowActions.tsx

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers

- 1 · text · use client
- 45 · rel · noopener noreferrer
- 69 · text · More actions for

## src/shared/components/animations/AnimatedCounter.tsx

Routes: /impact, /

- 1 · text · use client
- 45 · toggleActions · play none none none

## src/shared/components/animations/HorizontalScrollSection.tsx

Routes: /

- 1 · text · use client
- 34 · start · top top

## src/shared/components/animations/ImageRevealMask.tsx

Routes: /about/governance, /about/team/alumni, /about/team/resident, /impact, /, /programs

- 1 · text · use client
- 36 · toggleActions · play none none reverse

## src/shared/components/animations/RevealOnScroll.tsx

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /donors, /event, /get-involved, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate

- 1 · text · use client
- 62 · toggleActions · play none none reverse

## src/shared/components/animations/StaggerGroup.tsx

Routes: /about/governance/[slug], /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /donors, /event, /get-involved, /impact, /, /partner

- 1 · text · use client
- 62 · toggleActions · play none none reverse

## src/shared/components/animations/TextReveal.tsx

Routes: /about/financials, /about/governance, /about, /about/team/alumni, /about/team/resident, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate

- 1 · text · use client
- 46 · toggleActions · play none none reverse

## src/shared/components/layout/Footer.tsx

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate

- 23 · text · Privacy
- 29 · text · Terms
- 35 · text · Contact
- 62 · alt · YAD Logo
- 69 · text · YAD
- 79 · rel · noopener noreferrer
- 87 · rel · noopener noreferrer
- 98 · text · Explore
- 102 · label · Home
- 103 · label · About Us
- 104 · label · Programs
- 105 · label · Our Impact
- 122 · text · Get Involved
- 126 · label · Our Services
- 127 · label · Events
- 128 · label · Partners
- 129 · label · Volunteer
- 146 · text · Contact Us
- 152 · rel · noopener noreferrer
- 159 · text · YAD Cambodia
- 162 · text · View on Google Maps &rarr;
- 175 · text · (+855) 99 332 289
- 187 · text · info@yadkh.org
- 201 · text · •

## src/shared/components/layout/Navbar.tsx

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate

- 1 · text · use client
- 38 · text · material-symbols-outlined transition-transform duration-300
- 40 · text · expand_more
- 47 · text · grid-rows-[1fr] opacity-100 mt-2 mb-2
- 47 · text · grid-rows-[0fr] opacity-0
- 59 · text · py-2.5 px-4 rounded-md transition-colors
- 156 · aria-label · Main navigation
- 166 · alt · YAD Logo
- 172 · text · YAD
- 196 · text · expand_more
- 203 · text · opacity-0 invisible
- 203 · text · opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible
- 246 · text · account_circle
- 248 · text · My Account
- 253 · text · expand_more
- 258 · text · opacity-0 invisible
- 258 · text · opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible
- 264 · text · Access
- 277 · text · dashboard
- 277 · text · Dashboard
- 288 · text · logout
- 288 · text · Sign Out
- 296 · text · Log In
- 307 · text · Fund a Future
- 318 · aria-label · Toggle navigation menu
- 340 · aria-label · Site navigation
- 350 · text · Menu
- 354 · aria-label · Close navigation menu
- 356 · text · close
- 394 · text · Hi,
- 401 · text · dashboard
- 401 · text · Portal
- 407 · text · logout
- 407 · text · Sign Out
- 417 · text · Log In
- 423 · text · Register
- 433 · text · Fund a Future

## src/shared/components/layout/PageTransition.tsx

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms

- 1 · text · use client

## src/shared/components/layout/SkipToContent.tsx

Routes: all layouts

- 1 · text · use client
- 23 · text · Skip to main content

## src/shared/components/seo/OrganizationSchema.tsx

Routes: /

- 6 · name · Youth Advancement for Development
- 7 · text · YAD Cambodia
- 17 · description · Youth Advancement for Development (YAD) is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, dormitory programs, and community development.
- 18 · foundingDate · 2020
- 21 · addressLocality · Phnom Penh
- 27 · telephone · +855-99-332-289
- 28 · contactType · customer support
- 29 · email · jc.acekh@gmail.com
- 39 · name · Cambodia
- 41 · text · Youth Empowerment
- 41 · text · Digital Innovation
- 41 · text · Community Development
- 44 · name · Programs and Services
- 50 · name · Dormitory & Youth Training
- 58 · name · Digital Innovation
- 66 · name · Slum Community Education

## src/shared/components/seo/WebSiteSchema.tsx

Routes: /

- 7 · name · YAD Cambodia
- 9 · description · Youth Advancement for Development (YAD) is a leading NGO in Cambodia focused on youth empowerment, digital innovation, and community education.
- 19 · "query-input" · required name=search_term_string

## src/shared/components/ui/Button.tsx

Routes: all layouts

- 57 · baseClasses · inline-flex items-center justify-center whitespace-nowrap transition-[color,background-color,border-color,opacity,transform] duration-[var(--motion-feedback)] ease-in-out motion-reduce:transition-none motion-safe:active:scale-[0.97] active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background forced-colors:focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50

## src/shared/components/ui/CookieConsent.tsx

Routes: all layouts

- 1 · text · use client
- 55 · text · Cookie preferences
- 57 · text · Choose whether to allow optional cookies, which let us record how pages are used with text and images hidden. See our
- 63 · text · Privacy Policy
- 65 · text · .
- 74 · text · Decline Optional
- 81 · text · Accept All

## src/shared/components/ui/DataTable.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /portal/bookings, /portal/donations

- 1 · text · use client
- 54 · INTERACTIVE · a, button, input, select, textarea, label, [role='menuitem'], [role='menu']
- 60 · emptyMessage · No records yet.
- 69 · label · Results table
- 127 · text · Nothing matches this search.
- 130 · text · Clear filters
- 164 · text · view_column
- 166 · text · Columns
- 173 · text · Show columns
- 178 · text · Show columns
- 227 · text · max-md:sticky max-md:left-0 max-md:z-[1]
- 266 · title · No results on this page.
- 270 · text · Go to a results page
- 306 · text · min-w-32 max-w-72 wrap-anywhere max-md:sticky max-md:left-0 max-md:z-[1] max-md:bg-surface-container-lowest max-md:group-hover:bg-surface-container-low
- 325 · text · Showing
- 327 · text · –
- 330 · text · of
- 335 · text · Rows per page
- 354 · aria-label · Results pages
- 356 · label · Previous page
- 361 · text · Page
- 361 · text · of
- 364 · label · Next page

## src/shared/components/ui/Dialog.tsx

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /about/governance/[slug], /about/team/alumni/[slug], /about/team/resident/[slug]

- 1 · text · use client
- 55 · text · close
- 57 · text · Close
- 77 · text · min-h-0 flex-1 overflow-y-auto px-6 py-5

## src/shared/components/ui/ExitIntentToast.tsx

Routes: all layouts

- 1 · text · use client
- 28 · aria-label · Close message
- 30 · text · close
- 35 · text · Support YAD’s education programs
- 43 · text · Donate

## src/shared/components/ui/FormInput.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /portal/bookings, /portal/donations, /auth/forgot-password, /auth/reset-password, /donate/flow, /donate

- 28 · text · pl-12 pr-4

## src/shared/components/ui/FormSelect.tsx

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /services, /portal/bookings, /portal/donations

- 24 · text · expand_more

## src/shared/components/ui/FormTextarea.tsx

Routes: /admin/donors, /admin/events, /admin/members, /admin/partners, /admin/programs, /services

- 16 · text · min-h-24 py-2 leading-relaxed

## src/shared/components/ui/Honeypot.tsx

Routes: /apply, /contact, /get-involved, /services

- 13 · text · Website
- 14 · name · website

## src/shared/components/ui/NewsletterSignup.tsx

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate

- 1 · text · use client
- 31 · text · Failed to subscribe.
- 35 · text · Check your email to confirm your subscription.
- 40 · text · Something went wrong. Please try again.
- 58 · text · Newsletter
- 61 · text · Join Our Movement
- 64 · text · Subscribe to our newsletter for updates on our impact, inspiring stories, and ways to get involved.
- 72 · text · check_circle
- 81 · text · Email Address
- 86 · placeholder · your.email@example.com
- 106 · text · Subscribe
- 121 · d · M4 12a8 8 0 018-8v8H4z
- 123 · text · Subscribing...
- 133 · text · opacity-0 pointer-events-none
- 137 · text · error

## src/shared/components/ui/OfflineBanner.tsx

Routes: all layouts

- 1 · text · use client
- 28 · text · You&apos;re offline. Reconnect before submitting a form or payment.

## src/shared/components/ui/SafeImage.tsx

Routes: /about/governance, /about/team/alumni, /about/team/resident, /event, /

- 1 · text · use client
- 25 · text · image

## src/shared/components/ui/SkeletonCard.tsx

Routes: standalone, runtime-selected or unreferenced

- 1 · text · use client

## src/shared/constants/about.ts

Routes: /about

- 4 · title · Education Access
- 5 · desc · Bridging the gap for underprivileged students through scholarships, learning materials, and accessible tutoring programs.
- 9 · title · Digital Literacy
- 10 · desc · Equipping youth with the technological skills required to thrive in the modern economy and solve local challenges.
- 14 · title · Community Leadership
- 15 · desc · Fostering a sense of civic duty by involving youth directly in local development and ecological projects.

## src/shared/constants/donations.ts

Routes: /donate

- 4 · title · Nutrition & Focus
- 10 · title · Digital Literacy Hub
- 12 · description · Funds the essential technology and software licenses for one student for an entire semester in our urban slum mobile classrooms.
- 16 · title · The Dormitory Scholarship
- 18 · description · Secures one month of safe housing, utilities, and comprehensive leadership training for a promising university student from a remote province.

## src/shared/constants/homepage.ts

Routes: /

- 10 · alt · Children and a volunteer join hands in the middle of a circle, seen from above
- 11 · label · Hands in, together
- 15 · alt · Young people smiling with certificates, balloons and heart-shaped hand gestures
- 16 · label · We did it!
- 20 · alt · Children and young adults standing side by side, smiling at the camera
- 21 · label · Big dreams
- 25 · alt · Two young women and a man laughing beside a boy who holds a bag of supplies
- 26 · label · Sharing hope
- 34 · label · Children Reached Weekly
- 35 · description · Through nutrition and community education programs.
- 40 · label · Years of Impact
- 41 · description · Building youth leadership across Cambodia.
- 47 · label · Youth Empowered
- 48 · description · With housing, scholarships, and life skills training.
- 55 · quote · The digital literacy program completely changed my trajectory. I now have the skills to build websites and help local businesses transition online.
- 57 · name · Sokhem
- 58 · role · Alumni, 2023 Cohort
- 62 · quote · Living in the YAD dormitory provided me the safe space and community I needed to focus entirely on my university studies.
- 64 · name · Charya
- 65 · role · Current Resident
- 73 · title · Dormitory & Leadership
- 75 · description · Housing, scholarships, and extensive life skills for promising students from remote provinces. We build the infrastructure necessary for the next generation of Cambodian leaders to thrive in university and beyond.
- 77 · imageAlt · Students in the YAD Dormitory & Leadership program
- 84 · title · Porridge for Hope
- 88 · imageAlt · Children in the Porridge for Hope nutrition program
- 95 · title · Community Schools
- 97 · description · Taking English and essential Life Skills education directly to urban slum communities, reaching children where access to formal public schooling is logistically or financially impossible.
- 99 · imageAlt · Community schools education session in Phnom Penh
- 107 · name · Partner 3

## src/shared/constants/impact.ts

Routes: /get-involved

- 7 · title · Fund the Future
- 9 · description · Your financial support directly fuels youth-led ecological projects, workshops, and community infrastructure.
- 10 · linkLabel · Make a Donation
- 22 · title · Mentor & Teach
- 24 · description · Share your expertise. We need passionate individuals to lead workshops on sustainability, tech, and leadership.
- 25 · linkLabel · Apply to Mentor
- 37 · title · Institutional Partnerships
- 39 · description · Align your organization with our mission. We collaborate with schools, corporations, and NGOs to scale our impact.
- 40 · linkLabel · Partner With Us

## src/shared/constants/infographic-tokens.ts

Routes: /about, /impact, /

- 91 · name · Student Programs
- 93 · description · Direct scholarship, dormitory, mentorship costs
- 97 · name · Operations
- 99 · description · Staff, facilities, administration
- 103 · name · Fundraising
- 105 · description · Communications and donor relations
- 124 · name · Full Scholarship Year
- 125 · name · Dormitory (monthly)
- 126 · name · Career Placement
- 127 · name · Mentorship Package
- 145 · name · Phnom Penh
- 146 · geoName · Phnom Penh
- 150 · keyMetric · 94% university placement
- 154 · name · Siem Reap
- 158 · text · Community Schools
- 159 · keyMetric · 340 children in English programs
- 163 · name · Battambang
- 167 · text · Porridge for Hope
- 168 · keyMetric · 500+ meals served monthly
- 172 · name · Kampong Cham
- 173 · geoName · Kâmpóng Cham
- 176 · text · Community Schools
- 177 · keyMetric · 3 active community schools
- 197 · title · Discovery
- 199 · description · YAD scouts identify promising youth in remote provinces and urban slum communities.
- 201 · statLabel · provinces reached
- 207 · title · Selection
- 209 · description · Rigorous interview process ensuring youth with highest potential and need are chosen.
- 211 · statLabel · applicants annually
- 217 · title · Safe Housing
- 219 · description · Students receive safe dormitory housing with meals, utilities, and a supportive community.
- 221 · statLabel · per month per student
- 223 · donorImpact · Your $42/month funds this stage
- 228 · title · Full Scholarship
- 230 · description · Complete tuition coverage at partnered universities, removing all financial barriers.
- 232 · statLabel · per year per student
- 234 · donorImpact · Your $847 funds a full year
- 239 · title · Mentorship
- 240 · description · 1-on-1 pairing with working professionals for career guidance and life skills.
- 242 · statLabel · mentor ratio
- 248 · title · Graduation & Career
- 249 · description · University completion with career placement support and alumni network access.
- 251 · statLabel · career placement rate

## src/shared/constants/media.ts

Routes: /admin/donors, /admin/events, /admin/homestays, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports

- 36 · text · Choose a PDF file.
- 37 · text · Choose a JPEG, PNG, WebP or AVIF image.
- 40 · text · Choose a file under

## src/shared/constants/navigation.ts

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate

- 4 · label · Home
- 7 · label · About Us
- 9 · label · Our Story
- 10 · label · Leadership & Governance
- 11 · label · Residents
- 12 · label · Alumni
- 13 · label · Financial Transparency
- 18 · label · Partners & Donors
- 20 · label · Partners
- 21 · label · Donors
- 27 · label · Our Work
- 29 · label · Core Programs
- 30 · label · Our Services
- 31 · label · Events
- 36 · label · Impact & Updates
- 38 · label · Our Impact
- 39 · label · News & Updates
- 40 · label · Transparency Reports
- 45 · label · Get Involved
- 47 · label · Ways to Help
- 48 · label · Volunteer
- 49 · label · Donate
- 50 · label · Partner With Us
- 51 · label · Contact Us
- 57 · label · Privacy Policy
- 58 · label · Terms of Service
- 59 · label · Annual Reports
- 60 · label · Contact Us
- 64 · label · Our Work
- 65 · label · Projects
- 66 · label · Impact
- 67 · label · About
- 68 · label · Contact

## src/shared/constants/partners.ts

Routes: /partner

- 2 · text · All Partners
- 3 · text · International NGOs
- 4 · text · Local Organizations
- 5 · text · Corporate Sponsors

## src/shared/constants/payment-methods.ts

Routes: /admin/dashboard, /admin/donations, /portal/donations

- 3 · label · Card (Stripe)
- 4 · label · KHQR
- 5 · label · Bank transfer
- 6 · label · Cash
- 7 · label · Other

## src/shared/constants/site.ts

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate

- 1 · SITE_NAME · YAD Cambodia
- 3 · SITE_TAGLINE · Youth Advancement for Development
- 5 · text · Youth Advancement for Development (YAD). All rights reserved.
- 6 · REGISTERED_TEXT · Registered NGO in Cambodia.

## src/shared/hooks/useExitIntent.ts

Routes: all layouts

- 1 · text · use client

## src/shared/hooks/useFocusTrap.ts

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate

- 8 · text · button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])

## src/shared/hooks/useInViewAnimation.ts

Routes: /about, /impact, /

- 1 · text · use client
- 42 · text · (prefers-reduced-motion: reduce)

## src/shared/hooks/useMagneticHover.ts

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate

- 18 · text · (pointer: coarse)

## src/shared/hooks/useNetworkStatus.ts

Routes: all layouts

- 1 · text · use client

## src/shared/hooks/useStatusChange.ts

Routes: /admin/applications, /admin/inquiries, /admin/volunteers

- 1 · text · use client
- 44 · text · Couldn't change the status. Refresh the page and try again.
- 49 · text · Marked as
- 53 · text · Couldn't change the status. Check your connection and try again.

## src/shared/hooks/useUrlParams.ts

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /portal/bookings, /portal/donations

- 1 · text · use client

## src/shared/lib/animations/lenis-provider.tsx

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms

- 1 · text · use client
- 41 · text · (pointer: coarse)

## src/shared/lib/animations/scroll-trigger-refresh.tsx

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms

- 1 · text · use client

## src/shared/lib/animations/use-reduced-motion.ts

Routes: /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate

- 1 · text · use client
- 9 · text · (prefers-reduced-motion: reduce)

## src/shared/lib/safe-action.ts

Routes: /admin/applications, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /apply, /contact, /get-involved, /services, /donate/flow, /newsletter

- 55 · error · Too many requests. Please try again later.
- 74 · text · Validation failed
- 81 · text · Validation failed
- 113 · text · [SafeAction] Unexpected error

## src/shared/lib/status.ts

Routes: /admin/applications, /admin/bookings, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/members, /admin/programs, /admin/users, /admin/volunteers

- 33 · "availability review" · availability review
- 34 · "payment pending" · payment pending
- 35 · "pending confirmation" · pending confirmation
- 38 · "checked in" · checked in
- 39 · "checked out" · checked out
- 41 · "no show" · no show
- 48 · "pending payment" · pending payment
- 66 · text · Not set

## src/shared/lib/supabase/admin.ts

Routes: /admin/applications, /admin/audit, /admin/bookings, /admin/dashboard, /admin/donations, /admin/donors, /admin/events, /admin/homestays, /admin/inquiries, /admin/media, /admin/members, /admin/partners, /admin/programs, /admin/reports, /admin/users, /admin/volunteers, /about/financials, /about/governance/[slug], /about/governance, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /partner, /report, /services, /portal/bookings, /portal/dashboard, /portal/donations, /portal/volunteer, /auth/forgot-password, /auth/login, /auth/register, /auth/reset-password, /donate/flow, /newsletter, /payment/local, /payment, /payment/stripe, /payment/success

- 8 · text · Missing Supabase URL or Service Role Key in environment variables.

## src/shared/types/supabase.ts

Routes: all layouts

- 450 · text · Pending Payment
- 477 · text · Pending Payment
- 504 · text · Pending Payment
- 589 · text · Availability Review
- 590 · text · Pending Confirmation
- 591 · text · Payment Pending
- 594 · text · Checked In
- 595 · text · Checked Out
- 597 · text · No Show
- 622 · text · Availability Review
- 623 · text · Pending Confirmation
- 624 · text · Payment Pending
- 627 · text · Checked In
- 628 · text · Checked Out
- 630 · text · No Show
- 655 · text · Availability Review
- 656 · text · Pending Confirmation
- 657 · text · Payment Pending
- 660 · text · Checked In
- 661 · text · Checked Out
- 663 · text · No Show

## messages/en.json

Routes: standalone, runtime-selected or unreferenced

- 0 · Hero.title · Empowering Cambodian Youth
- 0 · Hero.subtitle · Join us in our mission to provide education, housing, and leadership training to the next generation of Cambodian leaders.
- 0 · Hero.cta · Get Involved
- 0 · GlobalFootprint.title · Our Global Footprint
- 0 · GlobalFootprint.description · Tracking our collective journey towards a more sustainable and equitable future. Data updated quarterly.
- 0 · GlobalFootprint.communities · Communities Reached
- 0 · GlobalFootprint.communitiesDesc · Active local sustainability projects led by youth organizers.
- 0 · GlobalFootprint.youthHoused · Youth Housed
- 0 · GlobalFootprint.youthHousedDesc · Youth housed and supported through our dormitory program.
- 0 · GlobalFootprint.provinces · Provinces Reached
- 0 · GlobalFootprint.provincesDesc · Provinces reached with education and training programs.

## messages/km.json

Routes: standalone, runtime-selected or unreferenced

- 0 · Hero.title · ការពង្រឹងសមត្ថភាពយុវជនកម្ពុជា
- 0 · Hero.subtitle · ចូលរួមជាមួយពួកយើងក្នុងបេសកកម្មផ្តល់ការអប់រំ កន្លែងស្នាក់នៅ និងការបណ្តុះបណ្តាលភាពជាអ្នកដឹកនាំដល់យុវជនជំនាន់ក្រោយ។
- 0 · Hero.cta · ចូលរួម
- 0 · GlobalFootprint.title · ស្នាមជើងសកលរបស់យើង
- 0 · GlobalFootprint.description · តាមដានដំណើររួមរបស់យើងឆ្ពោះទៅរកអនាគតដែលមាននិរន្តរភាព និងសមធម៌ជាងមុន។ ទិន្នន័យត្រូវបានធ្វើបច្ចុប្បន្នភាពរៀងរាល់ត្រីមាស។
- 0 · GlobalFootprint.communities · សហគមន៍ដែលបានទៅដល់
- 0 · GlobalFootprint.communitiesDesc · គម្រោងនិរន្តរភាពក្នុងស្រុកសកម្មដែលដឹកនាំដោយអ្នករៀបចំយុវជន។
- 0 · GlobalFootprint.youthHoused · យុវជនបានស្នាក់នៅ
- 0 · GlobalFootprint.youthHousedDesc · យុវជនបានស្នាក់នៅនិងគាំទ្រតាមរយៈកម្មវិធីអន្តេវាសិកដ្ឋានរបស់យើង។
- 0 · GlobalFootprint.provinces · ខេត្តដែលបានទៅដល់
- 0 · GlobalFootprint.provincesDesc · ខេត្តដែលបានទៅដល់ជាមួយកម្មវិធីអប់រំនិងការបណ្តុះបណ្តាល។
