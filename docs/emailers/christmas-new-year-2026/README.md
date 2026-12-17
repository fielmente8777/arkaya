# Arkaya Mukteshwar: Christmas & New Year 2026–27 emailer

HTML email for the Christmas & New Year campaign. The copy comes from the brochure
(`Arkaya_Christmans__New_Year_Brochure_1.pdf`) and the photos are the campaign social
creatives and shoot images.

![Preview](preview.jpg)

## Files

| File | Use |
| --- | --- |
| `emailer.html` | Send-ready, minified HTML. Images load from `https://www.arkayamukteshwar.com/emailer/christmas-new-year-2026/` |
| `emailer-source.html` | Readable source with `images/…` paths. Edit this one, then re-minify |
| `plain-text.txt` | Plain-text part to paste into the ESP's text version |
| `../../../public/emailer/christmas-new-year-2026/` | The 9 email images (served by the website once this branch is deployed) |

**Images only load after this branch is merged into the branch that deploys
arkayamukteshwar.com.** Before that, either use the zip import (Mailchimp: Campaign →
Code your own → Import zip) or upload the images to your ESP and swap the URLs.

## Inbox copy

- **Subject options**
  1. Christmas & New Year in the Himalayas
  2. Spend the holidays with the ones you love, at Arkaya
  3. Two evenings in the Himalayas: Christmas & New Year at Arkaya
- **Preheader** (already in the HTML): Two or three nights in a Himalayan-view residence, with all meals and a gala dinner.
- **From name**: Arkaya Mukteshwar
- **Reply-to**: reservations@arkayamukteshwar.com

## Before sending

- Unsubscribe link uses the Mailchimp merge tag `*|UNSUB|*`. Swap it for your ESP's tag
  (Brevo `{{ unsubscribe }}`, Zoho Campaigns `$[LI:UNSUBSCRIBE]$`, etc.).
- Phone numbers are the brochure's: +91 88698 17528 and +91 86799 56872. The website's
  WhatsApp/contact number is +91 86799 56871 — confirm which is correct before sending.
- Website links carry `utm_source=email&utm_medium=emailer&utm_campaign=christmas_newyear_2026`.
- CTAs open an email to reservations@ with the subject "Christmas & New Year stay enquiry".

## Build notes (optimised 17 Dec 2026)

- Fluid layout: 100% wide up to 600px, so it fits phones even in clients that strip
  `<style>` (Gmail app with non-Gmail accounts, some Outlook/Yahoo apps). Outlook desktop
  gets a fixed 600px ghost table and VML buttons.
- Mobile-first inline spacing and type; photo pairs stay side by side on phones, the two
  event cards stack. Phone height ~3,750px (was ~4,950px).
- Images ~410 KB total (was ~625 KB), each under 115 KB, sized at 2x for retina.
  Logo is an 8-bit PNG (7 KB, was 54 KB).
- HTML ~21 KB minified (Gmail clips at 102 KB). Plain-text part included.
- Coral darkened slightly (#D63A20 buttons, #CF361D small labels) so text passes WCAG AA
  contrast; brand coral #EA4228 failed for white button text and small labels.
- Headings use Cormorant Garamond (Apple Mail, iOS); Gmail and Outlook fall back to Georgia.
- Colour scheme locked to light so Apple Mail doesn't auto-invert the brand colours.
