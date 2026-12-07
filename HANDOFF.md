## Latest image-quality revision

The active journey now uses the matching original 1920 × 1080 MP4, with 94 native frames at 24 fps. The prior 32-frame, 1280px crossfade pipeline is no longer used. The video is re-encoded intra-only for seeking, with no audio and no resizing; the layout limits enlargement and removes ghosted image blending. The same black theme and 3D perspective are retained. See VIDEO-QUALITY.md for final renderer behavior and actual verification results. This section supersedes the earlier image-sequence descriptions below.

## Current design update

The user subsequently requested a black premium theme and the return of the 3D scrolling effect. This explicit direction replaces the earlier light palette and opt-in-only placement. The journey now appears automatically after the hero and is linked as The journey in the header.

It combines actual CSS 3D transforms on multiple image/portal planes with the pre-rendered 32-frame office sequence. It is a perspective and cinematic image effect, not a live WebGL reconstruction of the offices. Desktop scrubbing works in both directions. Mobile loads one poster frame and uses lighter perspective movement; reduced motion shows a static, unpinned composition. Rendering stops when settled, offscreen or in a hidden tab. The current renderer crossfades two predecoded 1280px WebP image layers through the browser compositor, without canvas repainting. A local headless browser benchmark recorded a 50 ms 95th-percentile frame interval for the perspective section; performance depends on hardware and browser.

The black and charcoal palette uses ivory type and champagne accents throughout the existing full-length page. The property carousel, London meeting preselection, real contact links and reviewable WhatsApp enquiry remain in place. No messages were sent, and no publication was attempted.

# Savoir Privé × Mayfair — review notes

The redesigned page uses normal vertical scrolling. It contains the specified hero, live city clocks, partnership introduction, six verified listing snapshots, lifestyle imagery, London meeting information, an opt-in motion study, four service steps, a report request, FAQs, consultation and contact footer. The proposed local route is `/mayfair-international/`.

The old fullscreen image sequence is no longer the main page. The optional study loads its 32 frames only after activation, decodes before drawing, limits rendering to one megapixel and stops rendering when settled. Mobile and reduced-motion visitors see the static main composition. The original 32-frame sequence cannot supply the temporal detail of a full original video.

## Verified inputs and sources

- The Savoir Privé Properties connector supplied six current property records, their actual images, prices, bedrooms, sizes, links and public contact details. Snapshot date: 26 November 2026. Listings do not refresh automatically in the static preview.
- Savoir's official website supplied the dark Savoir logo. [Official Savoir website](https://savoirproperties.com/).
- The London skyline is existing photography published by [Mayfair International Realty](https://www.mayfairinternationalrealty.com/). It is labelled city photography and is not presented as the office exterior.
- The partnership headline, statement and London appointment conditions come from the user's supplied brief. The Mayfair lockup is a typographic preview awaiting the approved member artwork.
- RERA office number 25900 is published in the [Dubai Land Department directory](https://dubailand.gov.ae/en/eservices/licensed-real-estate-brokers/licensed-real-estate-brokers-list/?cardnum=95068&lang=en).

## Integrations and current behavior

- Real listing links, telephone, email and WhatsApp destinations are connected. No contact messages were sent during implementation or testing.
- Consultation fields validate name, email, international phone number and consent, then show an exact enquiry review. The visitor explicitly continues to WhatsApp and presses Send there. The page never claims CRM receipt, email confirmation or a booked appointment.
- No existing CRM, submission backend, approved PDF delivery or analytics installation was present in this workspace. The connector also reports online enquiries disabled. No backend submission or automatic email integration was verified.
- The market report button pre-fills a report request; it does not offer an invented PDF. The cover is explicitly marked as a concept. GBP is unavailable until an approved dated rate is configured; all displayed prices are AED.
- Event hooks use an existing `gtag` or `dataLayer` if a host supplies one. No analytics provider, cookies or visitor tracking was added. Events cover consultation preparation, WhatsApp continuation, report requests, London meeting requests, filters and phone/WhatsApp clicks. Actual report-download and currency-conversion events need their respective approved integrations.
- Mayfair wording, CRM/report/rate readiness and approval fields are in `site-settings.json`; public contact/listing snapshots are in `source-data.json`.

## Verification

Browser checks covered desktop at 1440 px, mobile at 390 px, and overflow at 320, 768 and 1024 px; native page scrolling; carousel next/previous, filtering and keyboard navigation; London preselection on the named route; invalid-form blocking; enquiry review without sending; report preselection; mobile menu/contact bar; optional forward/reverse scrubbing; reduced motion; direct file opening; and content without JavaScript. Browser errors and failed local asset responses were checked.

A local Chromium scroll sample recorded a 17 ms 95th-percentile animation interval and zero canvas draws during the normal page experience. These are local measurements, not a device-wide performance guarantee.

## Remaining inputs before launch

Approved member lockup and partnership wording; approved Mayfair office exterior and hero/postcard selection; confirmed London street number (the official Mayfair website lists 41–43 Maddox Street, but the supplied brief asks to retain the shorter address until sign-off); listing permits/QR and final collection approval; approved report cover/PDF; CRM and confirmation-email integration; approved GBP rate; privacy/cookie review for the final integrations; approved social sharing image; final URL and launch date; Arabic scope; Mayfair approval.

This is a local/private review artifact. It has not been published. Earlier automatic review blocked exporting supplied images to hosting without explicit owner authorization. The user's brief also requires review before public release.
