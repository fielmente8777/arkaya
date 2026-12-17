# Arkaya Mukteshwar: Christmas & New Year 2026–27 emailer

HTML email for the Christmas & New Year campaign. The copy comes from the brochure
(`Arkaya_Christmans__New_Year_Brochure_1.pdf`) and the photos are the campaign social
creatives and shoot images.

![Preview](preview.jpg)

## Files

| File | Use |
| --- | --- |
| `emailer.html` | Send-ready HTML. Images load from `https://www.arkayamukteshwar.com/emailer/christmas-new-year-2026/` |
| `emailer-relative-images.html` | Same email with `images/…` paths, for ESPs that take a zip with an images folder |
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

## Build notes

- 600px table layout, inline styles, Outlook VML buttons, columns stack on mobile
  without media queries (hybrid layout).
- Headings use Cormorant Garamond (Apple Mail, iOS); Gmail and Outlook fall back to Georgia.
- Colour scheme is locked to light so Apple Mail doesn't auto-invert the brand colours.
- HTML is ~27 KB (well under Gmail's 102 KB clipping limit); images total ~630 KB.
