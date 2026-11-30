# Advanced 3D medical product development campaign

Public production: https://product-dev.advanc3dinc.com/. The campaign is a static landing page. It does not collect contact details, upload files, book appointments, send email, or claim a lead was submitted. Quote and project-discussion links use the existing Advanced 3D contact page (https://advanc3dinc.com/contact-us/), which embeds the company’s Cognito form. Ask customers to describe the files they have without sending confidential design or patient information; confirm a suitable transfer method separately. The older brief records the retired prototype and is not current functionality.

## Main-site cutover (not yet linked)

| Visitor intent | Public destination after the main site is live and the route is verified |
| --- | --- |
| Understand the medical device offering | https://advanc3dinc.com/industries/medical-devices/ |
| Explore project stages/capabilities | https://advanc3dinc.com/services/product-development/ |
| Prepare a non-sensitive design brief | https://advanc3dinc.com/resources/file-preparation/ |
| Request an estimate | https://advanc3dinc.com/request-a-quote/ |

Keep current public URLs in the rendered campaign until each replacement responds on the production root domain with the intended content. Confirm the replacement quote intake renders; do not change the WordPress preview or link to staging. No manufacturing-process photo is rendered until an approved project image with appropriate rights is available.

## Verify locally

`npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm start`. Check at 390px and 1440px with JavaScript disabled: one visible headline and quote CTA, no clipping, no lead fields, no booking or upload control, and working anchors. GET and POST `/api/contact` and GET `/thank-you` must return 404. Confirm canonical and Open Graph target the campaign hostname; check preview noindex. Do not submit the external form.
