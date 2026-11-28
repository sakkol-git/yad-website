# Refactoring matrix and replacement copy

Source extracts retain their original spelling. Some rows cover coordinated edits to one section. Route dependencies describe static reachability. VERIFY rows require owner evidence before changing operational promises.

## C001 · General inquiries

**REPLACE · Critical.** /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate · `src/shared/components/layout/Footer.tsx`

Current source:

```text
180: href="mailto:info@yadkh.org"
187: info@yadkh.org
```

**Authority:** B · contact. **Gap and justification:** Published inbox differs from brochure.

**Proposed:** jc.acekh@gmail.com

**Dependencies:** See the route inventory for consumers of `src/shared/components/layout/Footer.tsx`. **Acceptance:** Visible general-inquiry address and mailto target match the brochure.

## C002 · General inquiries

**REPLACE · Critical.** /contact · `src/app/(main)/contact/page.tsx`

Current source:

```text
81: href="mailto:info@yadkh.org"
84: info@yadkh.org
```

**Authority:** B · contact. **Gap and justification:** Published inbox differs from brochure.

**Proposed:** jc.acekh@gmail.com

**Dependencies:** See the route inventory for consumers of `src/app/(main)/contact/page.tsx`. **Acceptance:** Visible general-inquiry address and mailto target match the brochure.

## C003 · Office directions

**REPLACE · Critical.** /contact · `src/app/(main)/contact/page.tsx`

Current source:

```text
66: #123 Street 456, Sangkat Toul Tom Poung 1<br />
67: Khan Chamkarmon, Phnom Penh
```

**Authority:** B · contact. **Gap and justification:** Visitors receive directions to a different district.

**Proposed:** #30, St. 261, Boeng Salang, Tuol Kouk, Phnom Penh, Cambodia

**Dependencies:** See the route inventory for consumers of `src/app/(main)/contact/page.tsx`. **Acceptance:** On each consuming route, inspect office directions in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C004 · Telephone

**REPLACE · Critical.** /contact · `src/app/(main)/contact/page.tsx`

Current source:

```text
96: href="tel:+85512345678"
99: +855 12 345 678
```

**Authority:** B · contact. **Gap and justification:** Display and dial link disagree with official number.

**Proposed:** +855 99 332 289 · tel:+85599332289

**Dependencies:** See the route inventory for consumers of `src/app/(main)/contact/page.tsx`. **Acceptance:** On each consuming route, inspect telephone in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C005 · Office hours

**VERIFY · High.** /contact · `src/app/(main)/contact/page.tsx`

Current source:

```text
115: <span>8:00 AM - 5:00 PM (ICT)</span>
119: <span>Closed</span>
```

**Authority:** B · contact. **Gap and justification:** Brochure supplies contact channels only.

**Proposed:** Contact us before visiting to confirm opening hours.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/contact/page.tsx`. Obtain the responsible owner’s evidence and approval. **Acceptance:** Record the owner, effective date and approved wording before publication.

## C006 · Organization identity

**REMOVE · High.** / · `src/shared/components/seo/OrganizationSchema.tsx`

Current source:

```text
18: foundingDate: "2020",
```

**Authority:** A · What We Do. **Gap and justification:** A decade of earlier work does not establish a registration year.

**Proposed:** Omit foundingDate until a registration record establishes it.

**Dependencies:** See the route inventory for consumers of `src/shared/components/seo/OrganizationSchema.tsx`. **Acceptance:** On each consuming route, inspect organization identity in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C007 · History timeline

**REPLACE · High.** /about · `src/features/Static/about/OurStory.tsx`

Current source:

```text
13: period: "2010 — 2014",
16: abbr: "ACE",
19: stat: "30",
24: period: "2015 — 2021",
27: abbr: "ACE 2.0",
30: stat: "400+",
35: period: "2022 — Now",
41: stat: "743+",
```

**Authority:** A · What We Do. **Gap and justification:** Exact eras, predecessor names and headcounts lack support.

**Proposed:** YAD grew out of a decade of work expanding educational access for children and young people in Cambodia. Today, dormitory residents develop leadership skills while serving as teaching assistants in local communities.

**Dependencies:** See the route inventory for consumers of `src/features/Static/about/OurStory.tsx`. **Acceptance:** On each consuming route, inspect history timeline in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C008 · Mission and identity

**UPDATE · High.** / · `src/features/Static/homepage/VisionSection.tsx`

Current source:

```text
18: Our mission is to empower a new generation of young leaders and advance the abilities
36: To empower a new generation of young leaders
39: Youth Advancement for Development (YAD), previously known as the Attitude Centre for
```

**Authority:** A · Our Mission. **Gap and justification:** Summary blurs vision with mission and adds an unverified predecessor.

**Proposed:** Youth Advancement for Development Organization (YAD) is an independent Cambodian NGO. We help rural young people pursue university education in Phnom Penh and support children through community learning and nutrition programs. Our mission is to expand access to education and build youth leadership through service in local communities.

**Dependencies:** See the route inventory for consumers of `src/features/Static/homepage/VisionSection.tsx`. **Acceptance:** On each consuming route, inspect mission and identity in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C009 · FAQ structured answers

**REPLACE · High.** / · `src/app/(main)/page.tsx`

Current source:

```text
44: text: "YAD offers comprehensive Dormitory & Leadership Training, Porridge for Hope nutrition programs, and Community Schools teaching Life Skills and English in slum communities.",
```

**Authority:** B · Objectives 1–3 and Other Initiative. **Gap and justification:** FAQ omits digital literacy and puts nutrition among core objectives.

**Proposed:** Our three objectives are dormitory and youth training, digital literacy for high school students, and community education for children and youth. YAD also runs the Porridge & Nutrition Support Program.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/page.tsx`. **Acceptance:** On each consuming route, inspect faq structured answers in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C010 · FAQ organization

**REPLACE · High.** / · `src/app/(main)/page.tsx`

Current source:

```text
36: text: "Youth Advancement for Development (YAD), previously known as the Attitude Centre for Education (ACE), is an independent Cambodian NGO that provides education, housing, training, and work experience to disadvantaged youth in Cambodia.",
```

**Authority:** A · What We Do. **Gap and justification:** Historic name lacks brochure evidence.

**Proposed:** Youth Advancement for Development Organization (YAD) is an independent Cambodian NGO. We help rural young people pursue university education in Phnom Penh and support children through community learning and nutrition programs.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/page.tsx`. **Acceptance:** On each consuming route, inspect faq organization in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C011 · FAQ location

**UPDATE · High.** / · `src/app/(main)/page.tsx`

Current source:

```text
60: text: "YAD is headquartered in Phnom Penh, Cambodia, but our impact and mobile education programs reach underprivileged communities across multiple provinces.",
```

**Authority:** B · contact. **Gap and justification:** Reach claim has no geographic register.

**Proposed:** YAD is based in Boeng Salang, Tuol Kouk, Phnom Penh, Cambodia.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/page.tsx`. **Acceptance:** On each consuming route, inspect faq location in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C012 · Community Leadership description

**REPLACE · High.** /about · `src/shared/constants/about.ts`

Current source:

```text
15: desc: "Fostering a sense of civic duty by involving youth directly in local development and ecological projects.",
```

**Authority:** A · Our Mission. **Gap and justification:** Brochure identifies community teaching as the service-learning mechanism.

**Proposed:** Dormitory residents build leadership skills by serving as teaching assistants in local communities.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/about.ts`. **Acceptance:** On each consuming route, inspect community leadership description in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C013 · Values beneath purpose cards

**ADD · High.** /about · `src/features/Static/about/CorePurpose.tsx`

Current source:

```text
82: Driving sustainable change through three foundational pillars of youth empowerment.
```

**Authority:** A · Our Core Values. **Gap and justification:** Purpose cards omit the official ACTIONS values.

**Proposed:** Our values guide how we work with students and communities: Aspiration, Collaboration, Thoughtfulness, Integrity, Opportunity, Nurturing and Sustainability.

**Dependencies:** See the route inventory for consumers of `src/features/Static/about/CorePurpose.tsx`. **Acceptance:** On each consuming route, inspect values beneath purpose cards in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C014 · Program cards

**STANDARDIZE · High.** / · `src/shared/constants/homepage.ts`

Current source:

```text
73: title: "Dormitory & Leadership",
84: title: "Porridge for Hope",
95: title: "Community Schools",
```

**Authority:** B · Objectives 1–3 and Other Initiative. **Gap and justification:** Grid substitutes nutrition for digital literacy.

**Proposed:** Dormitory and Youth Training Program (DYTP) — Safe housing and training for rural university students. | Digital Innovation & IT Literacy — Computer access, mentorship and life skills for high school students, particularly grades 10–12. | Community Children & Youth Education and Enrichment Initiative — English, computer classes, recreation and basic health education for children and youth in Phnom Penh. | Additional initiative: Porridge & Nutrition Support Program.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/homepage.ts`. **Acceptance:** On each consuming route, inspect program cards in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C015 · Reach counters

**REPLACE · Critical.** / · `src/shared/constants/homepage.ts`

Current source:

```text
34: label: "Children Reached Weekly",
47: label: "Youth Empowered",
```

**Authority:** A · Our Impact. **Gap and justification:** Frequency and aggregate differ from the population described.

**Proposed:** YAD’s brochure reports housing and support for 25 first-generation university students and educational opportunities for more than 500 children.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/homepage.ts`. **Acceptance:** On each consuming route, inspect reach counters in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C016 · Testimonials

**VERIFY · High.** / · `src/shared/constants/homepage.ts`

Current source:

```text
54: quote:
57: name: "Sokhem",
61: quote:
64: name: "Charya",
```

**Authority:** A · What We Do. **Gap and justification:** Brochure does not authenticate quotes or consent.

**Proposed:** Withhold these attributed quotations pending original statements and publication consent.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/homepage.ts`. Obtain the responsible owner’s evidence and approval. **Acceptance:** Record the owner, effective date and approved wording before publication.

## C017 · Logo strip

**REMOVE · High.** / · `src/shared/constants/homepage.ts`

Current source:

```text
107: name: "Partner 3",
```

**Authority:** B · Get Involved. **Gap and justification:** Placeholder has no identified partner or approved logo.

**Proposed:** Omit this logo and label.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/homepage.ts`. **Acceptance:** On each consuming route, inspect logo strip in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C018 · Program heading, breadcrumb, SEO and image context

**STANDARDIZE · High.** /programs/dltc · `src/app/(main)/programs/dltc/page.tsx`

Current source:

```text
9: title: "Dormitory & Leadership Training Centre (DLTC) | YAD Programs",
11: "Learn about YAD's Dormitory & Leadership Training Centre (DLTC) providing housing, scholarships, and life skills training to marginalized Cambodian youth.",
14: export default function DLTCPage() {
18: { name: "DLTC", url: "https://yadkh.org/programs/dltc" },
31: text="Dormitory and Leadership Training Centre (DLTC)"
35: The DLTC is a core program of Youth Advancement for Development (YAD) supporting
48: Currently supporting <strong>18 talented students</strong>, the DLTC provides far
58: <li>Dormitory housing at the DLTC in central Phnom Penh</li>
81: alt="Students waving from balconies of the DLTC building"
```

**Authority:** B · Objective 1. **Gap and justification:** Program is repeatedly identified as a centre.

**Proposed:** Dormitory and Youth Training Program (DYTP) | YAD Cambodia. Description: Safe, affordable housing, academic resources and leadership training for rural students pursuing university education in Phnom Penh.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/programs/dltc/page.tsx`. **Acceptance:** Visible heading and metadata use DYTP; preserve /programs/dltc, image descriptions and breadcrumb URL.

## C019 · Current enrolment

**REPLACE · Critical.** /programs/dltc · `src/app/(main)/programs/dltc/page.tsx`

Current source:

```text
48: Currently supporting <strong>18 talented students</strong>, the DLTC provides far
```

**Authority:** A · Our Impact. **Gap and justification:** Current count lacks a reporting date.

**Proposed:** The brochure describes safe housing and support for 25 first-generation university students.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/programs/dltc/page.tsx`. **Acceptance:** On each consuming route, inspect current enrolment in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C020 · Reach

**UPDATE · High.** /programs/community-schools · `src/app/(main)/programs/community-schools/page.tsx`

Current source:

```text
80: Reaching over 500 children weekly in marginalized areas with basic literacy and
```

**Authority:** A · Our Impact. **Gap and justification:** Opportunities are reported without a weekly interval.

**Proposed:** YAD’s brochure reports educational opportunities for more than 500 children in underserved communities.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/programs/community-schools/page.tsx`. **Acceptance:** On each consuming route, inspect reach in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C021 · Meal frequency

**UPDATE · High.** /programs/porridge-for-hope · `src/app/(main)/programs/porridge-for-hope/page.tsx`

Current source:

```text
96: Children from the community receiving their bi-monthly nutrition support.
```

**Authority:** B · Other Initiative. **Gap and justification:** Ambiguous frequency and photo caption imply a verified schedule.

**Proposed:** In its brochure, YAD describes preparing meals with partners once or twice a month for 80 to 150 children per gathering.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/programs/porridge-for-hope/page.tsx`. **Acceptance:** On each consuming route, inspect meal frequency in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C022 · Fundraising appeal

**REPLACE · High.** /get-involved · `src/shared/constants/impact.ts`

Current source:

```text
9: "Your financial support directly fuels youth-led ecological projects, workshops, and community infrastructure.",
```

**Authority:** B · Get Involved. **Gap and justification:** Donor purpose differs from stated work.

**Proposed:** Your gift supports YAD’s education, housing and community programs.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/impact.ts`. **Acceptance:** On each consuming route, inspect fundraising appeal in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C023 · Donation outcome claim

**REPLACE · Critical.** /donors · `src/app/(main)/donors/page.tsx`

Current source:

```text
164: 100% of public donations go directly to funding our community projects.
```

**Authority:** B · Get Involved. **Gap and justification:** Reference supports fundraising but gives no audited unit costs, allocation percentages or guaranteed outcomes.

**Proposed:** Your gift supports YAD’s education, housing and community programs.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/donors/page.tsx`. **Acceptance:** Keep amounts, currency, selection and checkout behavior. Suppress the unverified outcome at each amount.

## C024 · Donation outcome claim

**REPLACE · Critical.** /donate · `src/features/Entities/donations/components/DonateHero.tsx`

Current source:

```text
82: 100% of Donations Create Local Impact
```

**Authority:** B · Get Involved. **Gap and justification:** Reference supports fundraising but gives no audited unit costs, allocation percentages or guaranteed outcomes.

**Proposed:** Your gift supports YAD’s education, housing and community programs.

**Dependencies:** See the route inventory for consumers of `src/features/Entities/donations/components/DonateHero.tsx`. **Acceptance:** Keep amounts, currency, selection and checkout behavior. Suppress the unverified outcome at each amount.

## C025 · Donation outcome claim

**REPLACE · Critical.** /donate · `src/shared/constants/donations.ts`

Current source:

```text
6: "Provides bi-monthly nutrition support for one child, ensuring food security as the absolute foundation for cognitive development and learning.",
12: "Funds the essential technology and software licenses for one student for an entire semester in our urban slum mobile classrooms.",
18: "Secures one month of safe housing, utilities, and comprehensive leadership training for a promising university student from a remote province.",
```

**Authority:** B · Get Involved. **Gap and justification:** Reference supports fundraising but gives no audited unit costs, allocation percentages or guaranteed outcomes.

**Proposed:** Your gift supports YAD’s education, housing and community programs.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/donations.ts`. **Acceptance:** Keep amounts, currency, selection and checkout behavior. Suppress the unverified outcome at each amount.

## C026 · Donation outcome claim

**REPLACE · Critical.** runtime or unmounted source; confirm caller before release · `src/features/Static/impact/DonorCalculator.tsx`

Current source:

```text
12: threshold: 23,
13: label: "One mentorship package for a student",
19: threshold: 42,
20: label: "One month of safe dormitory housing",
26: threshold: 120,
27: label: "One semester of academic mentorship",
33: threshold: 250,
34: label: "Half a year of full scholarship",
40: threshold: 500,
41: label: "Career placement support for 3 graduates",
47: threshold: 847,
48: label: "A full scholarship year for one student",
```

**Authority:** B · Get Involved. **Gap and justification:** Reference supports fundraising but gives no audited unit costs, allocation percentages or guaranteed outcomes.

**Proposed:** Your gift supports YAD’s education, housing and community programs.

**Dependencies:** See the route inventory for consumers of `src/features/Static/impact/DonorCalculator.tsx`. **Acceptance:** Keep amounts, currency, selection and checkout behavior. Suppress the unverified outcome at each amount.

## C027 · Allocation

**REMOVE · Critical.** /about, /impact, / · `src/shared/constants/infographic-tokens.ts`

Current source:

```text
92: percentage: 80,
98: percentage: 15,
104: percentage: 5,
```

**Authority:** A · Our Impact. **Gap and justification:** Brochures do not substantiate this dataset. Annual growth, allocation, costs and geographic data carry explicit replacement TODOs.

**Proposed:** Omit these figures from charts, tooltips, screen-reader tables and captions until dated source data are approved.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/infographic-tokens.ts`. **Acceptance:** On each consuming route, inspect allocation in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C028 · Annual growth

**REMOVE · Critical.** /about, /impact, / · `src/shared/constants/infographic-tokens.ts`

Current source:

```text
113: { year: "2020", studentsServed: 134, graduates: 67 },
114: { year: "2021", studentsServed: 198, graduates: 112 },
115: { year: "2022", studentsServed: 287, graduates: 178 },
116: { year: "2023", studentsServed: 412, graduates: 254 },
117: { year: "2024", studentsServed: 581, graduates: 367 },
118: { year: "2025", studentsServed: 743, graduates: 489 },
```

**Authority:** A · Our Impact. **Gap and justification:** Brochures do not substantiate this dataset. Annual growth, allocation, costs and geographic data carry explicit replacement TODOs.

**Proposed:** Omit these figures from charts, tooltips, screen-reader tables and captions until dated source data are approved.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/infographic-tokens.ts`. **Acceptance:** On each consuming route, inspect annual growth in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C029 · Unit costs

**REMOVE · Critical.** /about, /impact, / · `src/shared/constants/infographic-tokens.ts`

Current source:

```text
124: { name: "Full Scholarship Year", cost: 847, icon: "school" },
125: { name: "Dormitory (monthly)", cost: 42, icon: "home" },
126: { name: "Career Placement", cost: 156, icon: "work" },
127: { name: "Mentorship Package", cost: 23, icon: "groups" },
```

**Authority:** A · Our Impact. **Gap and justification:** Brochures do not substantiate this dataset. Annual growth, allocation, costs and geographic data carry explicit replacement TODOs.

**Proposed:** Omit these figures from charts, tooltips, screen-reader tables and captions until dated source data are approved.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/infographic-tokens.ts`. **Acceptance:** On each consuming route, inspect unit costs in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C030 · Province-level outcomes

**REMOVE · Critical.** /about, /impact, / · `src/shared/constants/infographic-tokens.ts`

Current source:

```text
139: keyMetric: string;
150: keyMetric: "94% university placement",
159: keyMetric: "340 children in English programs",
168: keyMetric: "500+ meals served monthly",
177: keyMetric: "3 active community schools",
```

**Authority:** A · Our Impact. **Gap and justification:** Brochures do not substantiate this dataset. Annual growth, allocation, costs and geographic data carry explicit replacement TODOs.

**Proposed:** Omit these figures from charts, tooltips, screen-reader tables and captions until dated source data are approved.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/infographic-tokens.ts`. **Acceptance:** On each consuming route, inspect province-level outcomes in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C031 · Student journey KPI

**REMOVE · Critical.** /about, /impact, / · `src/shared/constants/infographic-tokens.ts`

Current source:

```text
187: statNumber: string;
200: statNumber: "25",
210: statNumber: "200+",
220: statNumber: "$42",
231: statNumber: "$847",
241: statNumber: "1:1",
250: statNumber: "94%",
```

**Authority:** A · Our Impact. **Gap and justification:** Brochures do not substantiate this dataset. Annual growth, allocation, costs and geographic data carry explicit replacement TODOs.

**Proposed:** Omit these figures from charts, tooltips, screen-reader tables and captions until dated source data are approved.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/infographic-tokens.ts`. **Acceptance:** On each consuming route, inspect student journey kpi in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C032 · Placement outcome

**REPLACE · High.** /about · `src/features/Static/about/TheoryOfChange.tsx`

Current source:

```text
31: items: ["94% Career Placement", "University Graduates", "Community Leaders"],
```

**Authority:** B · Objective 1. **Gap and justification:** No placement-rate cohort or denominator.

**Proposed:** Leadership practice, work experience and preparation for future careers

**Dependencies:** See the route inventory for consumers of `src/features/Static/about/TheoryOfChange.tsx`. **Acceptance:** On each consuming route, inspect placement outcome in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C033 · GlobalFootprint heading and description

**UPDATE · High.** runtime or unmounted source; confirm caller before release · `messages/en.json`

Current source:

```text
8: "title": "Our Global Footprint",
9: "description": "Tracking our collective journey towards a more sustainable and equitable future. Data updated quarterly.",
11: "communitiesDesc": "Active local sustainability projects led by youth organizers.",
```

**Authority:** A · Our Mission. **Gap and justification:** Geographic scope, project description and refresh promise exceed the reference.

**Proposed:** title = Our work in Cambodia; description = YAD supports education and youth leadership in Cambodia.; communitiesDesc = Communities taking part in education and youth development programs.

**Dependencies:** See the route inventory for consumers of `messages/en.json`. **Acceptance:** On each consuming route, inspect globalfootprint heading and description in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C034 · GlobalFootprint heading and description

**UPDATE · High.** runtime or unmounted source; confirm caller before release · `messages/km.json`

Current source:

```text
8: "title": "ស្នាមជើងសកលរបស់យើង",
9: "description": "តាមដានដំណើររួមរបស់យើងឆ្ពោះទៅរកអនាគតដែលមាននិរន្តរភាព និងសមធម៌ជាងមុន។ ទិន្នន័យត្រូវបានធ្វើបច្ចុប្បន្នភាពរៀងរាល់ត្រីមាស។",
11: "communitiesDesc": "គម្រោងនិរន្តរភាពក្នុងស្រុកសកម្មដែលដឹកនាំដោយអ្នករៀបចំយុវជន។",
```

**Authority:** A · Our Mission. **Gap and justification:** Khmer repeats the same scope and reporting claims.

**Proposed:** title = ការងាររបស់យើងនៅកម្ពុជា; description = YAD គាំទ្រការអប់រំ និងការអភិវឌ្ឍភាពជាអ្នកដឹកនាំរបស់យុវជននៅកម្ពុជា។; communitiesDesc = សហគមន៍ដែលចូលរួមក្នុងកម្មវិធីអប់រំ និងអភិវឌ្ឍយុវជន។

**Dependencies:** See the route inventory for consumers of `messages/km.json`. **Acceptance:** On each consuming route, inspect globalfootprint heading and description in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C035 · Room and meal services

**VERIFY · High.** /services · `src/app/(main)/services/page.tsx`

Current source:

```text
64: <strong>Breakfast / Lunch / Dinner:</strong> $2.00 USD per meal
```

**Authority:** B · Get Involved. **Gap and justification:** No tariff is established. Confirm with booking owner against stored rates.

**Proposed:** Contact YAD to confirm meal options and current prices.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/services/page.tsx`. Obtain the responsible owner’s evidence and approval. **Acceptance:** Record the owner, effective date and approved wording before publication.

## C036 · Refund terms

**VERIFY · High.** /terms · `src/app/(main)/terms/page.tsx`

Current source:

```text
65: All donations made through our website are voluntary and non-refundable. By
```

**Authority:** B · Get Involved. **Gap and justification:** Brochures do not establish refund policy. Finance and policy owners must confirm the actual rule.

**Proposed:** Retain existing terms pending signed policy review. Do not infer a refund entitlement.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/terms/page.tsx`. Obtain the responsible owner’s evidence and approval. **Acceptance:** Record the owner, effective date and approved wording before publication.

## C037 · Privacy contact

**VERIFY · High.** /privacy · `src/app/(main)/privacy/page.tsx`

Current source:

```text
89: <strong className="font-bold text-on-surface">Email:</strong> info@yadkh.org{" "}
```

**Authority:** B · contact. **Gap and justification:** Public inquiry email is established; designated privacy inbox is not.

**Proposed:** Retain the privacy contact pending confirmation by the privacy owner.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/privacy/page.tsx`. Obtain the responsible owner’s evidence and approval. **Acceptance:** Record the owner, effective date and approved wording before publication.

## C038 · Donation navigation

**STANDARDIZE · Medium.** /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate · `src/shared/constants/navigation.ts`

Current source:

```text
65: { href: "/programs", label: "Projects" },
```

**Authority:** B · Our Programs. **Gap and justification:** One destination has two names.

**Proposed:** Programs

**Dependencies:** See the route inventory for consumers of `src/shared/constants/navigation.ts`. **Acceptance:** On each consuming route, inspect donation navigation in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C039 · IT curriculum

**UPDATE · High.** /programs · `src/features/Static/programs/components/DigitalInnovation.tsx`

Current source:

```text
52: digital literacy skills. Our fully equipped IT labs serve as hubs for coding,
53: digital marketing, and essential computer skills training.
```

**Authority:** B · Objective 2. **Gap and justification:** Reference prioritizes access to computers and literacy for high school students. Specific advanced courses require a curriculum.

**Proposed:** High school students, particularly those in grades 10–12, gain access to computer labs, digital literacy training, mentorship and life skills.

**Dependencies:** See the route inventory for consumers of `src/features/Static/programs/components/DigitalInnovation.tsx`. **Acceptance:** On each consuming route, inspect it curriculum in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C040 · Machine-readable summary

**REPLACE · High.** runtime or unmounted source; confirm caller before release · `src/app/llms.txt`

Current source:

```text
4: Youth Advancement for Development (YAD) is a prominent non-governmental organization (NGO) based in Phnom Penh, Cambodia. YAD is dedicated to breaking the cycle of poverty and empowering the next generation of Cambodian youth through sustainable education, digital innovation, and community support.
11: 2. **Digital Innovation**: Teaching cutting-edge tech skills, coding bootcamps, and digital literacy to prepare youth for the modern economy.
12: 3. **Slum Community Education**: Bringing mobile classrooms and essential educational resources directly to high-risk, underprivileged communities.
21: Hundreds of students have successfully transitioned from high-risk environments into stable educational pathways, securing employment in the tech sector and becoming mentors for their communities.
```

**Authority:** A · What We Do; B · Objectives 1–3 and Other Initiative. **Gap and justification:** Unsupported reputation, curriculum and employment outcomes can spread through machine-readable summaries.

**Proposed:** Youth Advancement for Development Organization (YAD) is an independent Cambodian NGO. We help rural young people pursue university education in Phnom Penh and support children through community learning and nutrition programs. Our three objectives are dormitory and youth training, digital literacy for high school students, and community education for children and youth. YAD also runs the Porridge & Nutrition Support Program. Contact YAD at jc.acekh@gmail.com or +855 99 332 289.

**Dependencies:** See the route inventory for consumers of `src/app/llms.txt`. **Acceptance:** On each consuming route, inspect machine-readable summary in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C041 · Homepage impact cards and chart

**REPLACE · Critical.** / · `src/features/Static/homepage/MeasurableImpactSection.tsx`

Current source:

```text
11: value: 500,
16: sparklineData: [120, 180, 220, 300, 350, 420, 500],
17: yoyDelta: 34,
18: storyHook: "Meet Sreymom, one of 500+ children we reach every week →",
21: value: 10,
25: sparklineData: [1, 3, 4, 6, 7, 9, 10],
28: value: 1.2,
33: sparklineData: [89, 200, 380, 560, 750, 980, 1200],
34: yoyDelta: 28,
35: storyHook: "Follow one student's complete journey through YAD →",
41: { name: "Dormitory & Leadership", count: 480, colorKey: "primary" as const },
42: { name: "Community Schools", count: 340, colorKey: "secondary" as const },
43: { name: "Porridge for Hope", count: 380, colorKey: "tertiary" as const },
```

**Authority:** A · Our Impact. **Gap and justification:** Displayed counters, yearly deltas and chart series use illustrative data. Updating the shared constants alone will leave this visible.

**Proposed:** The YAD brochure describes housing and support for 25 first-generation university students and educational opportunities for more than 500 children.

**Dependencies:** See the route inventory for consumers of `src/features/Static/homepage/MeasurableImpactSection.tsx`. **Acceptance:** On each consuming route, inspect homepage impact cards and chart in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C042 · Residents and modules

**REPLACE · Critical.** /programs · `src/features/Static/programs/components/DormitoryProgram.tsx`

Current source:

```text
33: <div className="font-display-md text-5xl text-primary mb-2 tabular-nums">120</div>
44: <div className="font-display-md text-5xl text-primary mb-2 tabular-nums">45+</div>
```

**Authority:** B · Objective 1. **Gap and justification:** Overview says 120 residents while detail says 18; neither is dated. Module count lacks evidence.

**Proposed:** The program offers safe, affordable housing, internet access, a computer lab and a library. Residents take part in leadership workshops and gain work experience.

**Dependencies:** See the route inventory for consumers of `src/features/Static/programs/components/DormitoryProgram.tsx`. **Acceptance:** On each consuming route, inspect residents and modules in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C043 · Community indicators

**REPLACE · High.** /programs · `src/features/Static/programs/components/SlumEducation.tsx`

Current source:

```text
73: Weekly Attendance
81: <div className="font-display-md text-5xl text-secondary mb-2 tabular-nums">80%</div>
83: Integration Rate
```

**Authority:** B · Objective 3. **Gap and justification:** Neither weekly attendance nor school integration is quantified.

**Proposed:** Community centers offer English and computer classes, library activities, basic health and hygiene education, sport and recreation.

**Dependencies:** See the route inventory for consumers of `src/features/Static/programs/components/SlumEducation.tsx`. **Acceptance:** On each consuming route, inspect community indicators in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C044 · Reporting period

**UPDATE · High.** /impact · `src/features/Static/impact/ImpactHero.tsx`

Current source:

```text
20: Impact Report 2026
```

**Authority:** A · Our Impact. **Gap and justification:** Brochures carry no reporting year.

**Proposed:** Community impact

**Dependencies:** See the route inventory for consumers of `src/features/Static/impact/ImpactHero.tsx`. **Acceptance:** On each consuming route, inspect reporting period in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C045 · Named story

**VERIFY · High.** /impact · `src/features/Static/impact/VoicesOfImpact.tsx`

Current source:

```text
68: thriving digital literacy hub that now trains over fifty students weekly.
```

**Authority:** B · Objective 2. **Gap and justification:** A named account and measured activity need interview and consent records.

**Proposed:** Withhold the story pending contributor confirmation and dated attendance evidence.

**Dependencies:** See the route inventory for consumers of `src/features/Static/impact/VoicesOfImpact.tsx`. Obtain the responsible owner’s evidence and approval. **Acceptance:** Record the owner, effective date and approved wording before publication.

## C046 · Initiative descriptions

**REPLACE · High.** / · `src/features/Static/homepage/VisionSection.tsx`

Current source:

```text
78: Porridge for Hope & Schools
82: communities, reaching hundreds of children weekly.
```

**Authority:** B · Other Initiative. **Gap and justification:** Section conflates education reach with nutrition attendance.

**Proposed:** In its brochure, YAD describes preparing meals with partners once or twice a month for 80 to 150 children per gathering.

**Dependencies:** See the route inventory for consumers of `src/features/Static/homepage/VisionSection.tsx`. **Acceptance:** On each consuming route, inspect initiative descriptions in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C047 · Directions link

**VERIFY · High.** /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate · `src/shared/components/layout/Footer.tsx`

Current source:

```text
150: href="https://maps.app.goo.gl/5AhtYGNDRfVjH8cY8"
```

**Authority:** B · contact. **Gap and justification:** Short URL does not show the destination.

**Proposed:** Display “#30, St. 261, Boeng Salang, Tuol Kouk, Phnom Penh, Cambodia.” Link only to a map pin confirmed for that address.

**Dependencies:** See the route inventory for consumers of `src/shared/components/layout/Footer.tsx`. Obtain the responsible owner’s evidence and approval. **Acceptance:** Record the owner, effective date and approved wording before publication.

## C048 · Registration claim

**UPDATE · High.** /about/financials, /about/governance/[slug], /about/governance, /about, /about/team/alumni/[slug], /about/team/alumni, /about/team/resident/[slug], /about/team/resident, /apply, /contact, /donors/[id], /donors, /event, /get-involved, /get-involved/volunteer, /impact, /news, /, /partner, /privacy, /programs/community-schools, /programs/dltc, /programs, /programs/porridge-for-hope, /report, /services, /terms, /donate/flow, /donate · `src/shared/constants/site.ts`

Current source:

```text
6: export const REGISTERED_TEXT = "Registered NGO in Cambodia.";
```

**Authority:** A · What We Do. **Gap and justification:** Reference establishes independence and national identity but gives no registration record.

**Proposed:** Independent Cambodian NGO.

**Dependencies:** See the route inventory for consumers of `src/shared/constants/site.ts`. **Acceptance:** On each consuming route, inspect registration claim in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C049 · Program catalog

**STANDARDIZE · High.** / · `src/shared/components/seo/OrganizationSchema.tsx`

Current source:

```text
50: name: "Dormitory & Youth Training",
66: name: "Slum Community Education",
```

**Authority:** B · Objectives 1–3. **Gap and justification:** Structured service names diverge from headings.

**Proposed:** Dormitory and Youth Training Program (DYTP); Digital Innovation & IT Literacy; Community Children & Youth Education and Enrichment Initiative.

**Dependencies:** See the route inventory for consumers of `src/shared/components/seo/OrganizationSchema.tsx`. **Acceptance:** On each consuming route, inspect program catalog in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.

## C050 · Dormitory program references

**STANDARDIZE · High.** /get-involved/volunteer · `src/app/(main)/get-involved/volunteer/page.tsx`

Current source:

```text
48: <li>Take a Khmer cooking class with our DLTC students</li>
```

**Authority:** B · Objective 1. **Gap and justification:** Legacy acronym in program copy.

**Proposed:** Use “Dormitory and Youth Training Program (DYTP)” on first visible mention and “DYTP” thereafter. Keep existing technical identifiers and links.

**Dependencies:** See the route inventory for consumers of `src/app/(main)/get-involved/volunteer/page.tsx`. **Acceptance:** On each consuming route, inspect dormitory program references in rendered content and accessible text. Apply the proposed disposition to every cited occurrence; remove superseded claims from the same section.
