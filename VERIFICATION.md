# Verification report

## Verified

- Microsoft Edge 159 on Windows at 375px, 768px and 1440px, in both light and dark themes.
- All six combinations rendered with one H1 and no horizontal page overflow. Viewport screenshots were captured for review.
- The project filters, dialog opening, Tab focus loop, Escape, focus return, skill highlighting, mobile menu and saved theme were checked.
- Reduced-motion styling and the no-JavaScript page were checked.
- No page console errors were reported during the successful browser checks.
- JavaScript syntax checks passed. The static HTML and metadata were refreshed from content.js.
- Representative palette pairs were checked for contrast. Body text and primary button text exceeded 4.5:1 in the sampled combinations.

The optional browser runner initially encountered intermittent navigation timeouts. It now opens the local page directly at browser startup and tests theme changes without repeated navigation. Subsequent runs passed.

## Not verified

- Lighthouse was unavailable locally, so no Lighthouse score is reported.
- A full accessibility audit with screen readers and physical devices remains outstanding.
- External links, the live demo and GitHub Pages deployment were not checked online.
- The resume download and email copy could not be tested with final values because the resume and contact email were not supplied.

## Remaining items

- Add assets/Arya_Badugu_Resume.pdf.
- Add the contact email and LinkedIn URL in content.js.
- Replace the GitHub profile links with verified project repository URLs.
- Add project screenshots if desired. The current visuals are original SVG diagrams and an illustration.
- Confirm the canonical site URL before publishing.
- Run the content sync command after edits, then deploy using the README.

Python is listed as a language based on the supplied PySpark, pytest and PyAutoGUI work. The canonical URL is based on the supplied GitHub Pages repository name. Both can be edited in content.js.
