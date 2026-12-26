# Driven 2 Be Better — assessment and Mailchimp funnel
## Website foundation
- Primary entry: /assessment, linked from the home page, header, yoga page, and main CTA.
- Six non-clinical questions; all answers remain in React state. Results are immediately available without email.
- Four starting points: Everyday Movement, Road-Ready Wellness, Mindful Reset, Build Your Foundation. Results use a simple preference-weighted score, not a clinical assessment.
- Optional opt-in form lets the visitor select a content interest and provide email / optional first name. No medical details, answers, or inferred results are transmitted.
- /yoga introduces beginner, road-ready, functional, and restorative pathways and points toward assessment and video content.

## Mailchimp launch checklist
1. Select the correct Driven audience. In Mailchimp, verify sender name/address, sender authentication, audience settings, confirmation page/email and unsubscribe experience. Check that FNAME is supported.
2. In Vercel's project settings, add secret MAILCHIMP_API_KEY and MAILCHIMP_AUDIENCE_ID to a preview environment. The API key normally ends with the Mailchimp data center suffix, such as -usXX. Do NOT put credentials in the repository, VITE_ prefixed environment variables, or chat.
3. Verify privacy notice and email consent wording with the site owner, add the site's actual privacy policy/contact information, and set up abuse protection (rate limiting for POST /api/assessment-lead; monitor failed requests).
4. Set MAILCHIMP_CAPTURE_ENABLED=true in preview and redeploy. Test only with an authorized test address. Confirm it is pending, receives confirmation, becomes subscribed only after confirmation, has the two expected tags, and can unsubscribe. Validate duplicate opt-out behavior. Test API error / disabled paths.
5. Configure and test the Mailchimp automation before enabling production. Only then add the production variables and redeploy. The website intentionally does not show an email field until capture is enabled.
6. For an existing member, the endpoint leaves their status and preferences unchanged. Do not re-subscribe unsubscribed contacts; people can manage preferences through Mailchimp.

## Tags for new contacts
- D2BB Source: Assessment
- One of: D2BB Interest: Everyday Movement / Road-Ready Wellness / Mindful Reset / Build Your Foundation.
Use one audience with these tags rather than four separate audiences. Plan automation to begin upon a confirmed subscription, limited to source-tagged contacts; do not send marketing email solely because a pending contact was tagged.

## First email sequence (draft strategy, not activated)
| When after confirmation | Topic | Next action |
| --- | --- | --- |
| Immediately | Welcome to Driven, and why progress starts where you are | Revisit /assessment or /yoga |
| Day 2 | One manageable step for their chosen track | Explore the relevant pathway / videos |
| Day 4 | Eddy's story: health has to work where life happens | Reflect on a barrier and choose a realistic cue |
| Day 6 | Introduce the upcoming 7-Day Reset | Link to offer page only when available |
| Day 9 | Stay in touch, or choose another topic | Manage preferences / unsubscribe |
Do not send until reviewed and configured. The 7-Day Reset checkout and course are not built yet; do not imply current availability or fixed pricing.

## Measure the funnel
Track aggregate assessment starts/completions, opt-in rate, confirmation rate, email clicks and unsubscribes, offer visits and eventual conversions. Instrument analytics only with appropriate notice and consent; do not include email or assessment answers in analytics. Mailchimp reports cover confirmed contacts and campaigns; website event analytics is a future task.
