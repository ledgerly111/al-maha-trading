# Al Maha Trading LLC Portfolio Blueprint

## Goal

Turn the existing 17-page company profile PDF into a modern React portfolio website.

The website must preserve the PDF order:

- Page 1 content stays in section/page 1.
- Page 2 content stays in section/page 2.
- Every image extracted from a PDF page must stay with that same page's text.
- Do not mix content or images between pages.
- Remove the repeated PDF logo/header image from every page except the first page.
- On page 1, leave a clean empty logo placeholder because the real logo image will be uploaded later.

## Source Assets

The original PDF is:

`public/company-profile.pdf`

Extracted page assets are in:

`public/pdf-extracted/page-01/`
`public/pdf-extracted/page-02/`
`public/pdf-extracted/page-03/`
`public/pdf-extracted/page-04/`
`public/pdf-extracted/page-05/`
`public/pdf-extracted/page-06/`
`public/pdf-extracted/page-07/`
`public/pdf-extracted/page-08/`
`public/pdf-extracted/page-09/`
`public/pdf-extracted/page-10/`
`public/pdf-extracted/page-11/`
`public/pdf-extracted/page-12/`
`public/pdf-extracted/page-13/`
`public/pdf-extracted/page-14/`
`public/pdf-extracted/page-15/`
`public/pdf-extracted/page-16/`
`public/pdf-extracted/page-17/`

The extraction summary is:

`public/pdf-extracted/summary.json`

## Important Logo Rule

`Im1.jpg` appears on all 17 pages and should be treated as the repeated PDF logo/header.

- Page 1: do not show the extracted logo image yet. Instead show an empty logo upload placeholder.
- Pages 2-17: do not show `Im1.jpg`.
- Keep every other image on its original page.

## Page Structure

1. Cover page
   - Text: Al Maha Trading LLC, Al Maha Group, Fujairah United Arab Emirates.
   - Images: keep page 1 non-logo images.
   - Add a logo placeholder area.

2. Welcome
   - Text: company introduction, UAE group set up in 2004, rental business, heavy equipment, spare parts, suppliers, maintenance team.
   - Images: page 2 non-logo icons/images.

3. Safety, Objectives, Service
   - Text: safety commitment, objectives list, service introduction.
   - Images: page 3 non-logo images.

4. Divisions Overview
   - Text: list of divisions and service overview.
   - Images: no non-logo images extracted, so create a designed service grid from the text.

5. Heavy Equipments Maintenance Workshop
   - Text: workshop repair and maintenance description.
   - Images: page 5 non-logo images.

6. Bodyshop Section
   - Text: repair, restoration, painting, approved parts.
   - Images: page 6 non-logo images.

7. Light Vehicle Mechanical Division
   - Text: preventive maintenance, oil services, diagnostics, steering, tires, electrical, A/C.
   - Images: page 7 non-logo images.

8. Fuel Trading
   - Text: diesel supply, fuel trading, government/private projects, vision and mission intro.
   - Images: page 8 non-logo images.

9. Values and Strengths
   - Text: mission continuation, values, strengths, 22+ years expertise.
   - Images: no non-logo images extracted, so make this a text-led values section.

10. Spare Parts Division
   - Text: genuine spare parts, OEM quality, Caterpillar, Komatsu, inventory, warehouse service ratio.
   - Images: page 10 non-logo images.

11. Transport and Fuel Pump Servicing
   - Text: transport fleet, urgent delivery, export orders, diesel fuel injection pump servicing.
   - Images: page 11 non-logo images.

12. Rental Servicing
   - Text: construction equipment rental, short/long term basis, maintenance and fabrication.
   - Images: page 12 non-logo images.

13. Service Center and Organization Chart Intro
   - Text: workshop facilities, engineers, 24/7 service, organization chart heading.
   - Images: page 13 non-logo images.

14. Organization Chart Part 1
   - Text: managing director, HR/admin manager, finance manager, marketing/sales manager, maintenance manager, accounts officer, admin officer, BDOs, sales incharge.
   - Images: no non-logo images extracted. Build a responsive org chart from text.

15. Organization Chart Part 2
   - Text: workshop supervisor, PRO, purchase manager, purchase in charge, store keeper.
   - Images: page 15 non-logo images.

16. Address and Location
   - Text: address/location, plot no. 38M.
   - Images: page 16 non-logo images.

17. Location Details and Conclusion
   - Text: block number 1, Al Hayle industrial area, Fujairah, nearby landmarks, conclusion.
   - Images: page 17 non-logo image.

## UI Direction

Make it feel like a modern industrial trading portfolio, not a plain PDF viewer.

- Use React with Vite.
- Use a page data array where each PDF page becomes one portfolio section.
- Keep content editable inside code, not locked inside a PDF iframe.
- Use extracted images as real `<img>` elements.
- Add smooth scrolling between sections.
- Add scroll reveal animations for headings, text blocks, and image groups.
- Use a sticky section navigation with page numbers or division names.
- Use a refined industrial palette: clean white, deep charcoal, steel gray, controlled yellow/gold accents, and small red safety accents if needed.
- Use strong typography, large page titles, good spacing, and responsive layouts.
- Avoid making the website look like the original white PDF pages.
- Do not add fake content that is not in the PDF.
- You may lightly correct obvious OCR spelling issues only if the meaning is clear.

## Suggested React Architecture

- `src/data/portfolioPages.js`
  - Contains an ordered array of 17 page objects.
  - Each object should include `page`, `title`, `body`, `bullets`, `images`, and `layout`.

- `src/components/PortfolioPage.jsx`
  - Renders one page section.
  - Supports layouts like `cover`, `text`, `gallery`, `values`, `orgChart`, `location`.

- `src/components/SectionNav.jsx`
  - Sticky navigation for all 17 sections.

- `src/App.jsx`
  - Imports the data and renders all pages in order.

- `src/styles.css`
  - Contains responsive styling and scroll animations.

## Kimi Prompt

You are working inside a Vite React project. Build a modern portfolio website from an existing 17-page PDF extraction.

Use these rules exactly:

1. Preserve the original PDF order. Page 1 content and images stay in section 1, page 2 stays in section 2, and so on through page 17.
2. Use `public/pdf-extracted/summary.json` as the source map for text previews, page numbers, and image paths.
3. Use the extracted folders `public/pdf-extracted/page-01/` through `public/pdf-extracted/page-17/` for images.
4. Treat `Im1.jpg` as the repeated PDF logo/header. Do not display it on pages 2-17.
5. For page 1, do not display `Im1.jpg`; instead create an empty logo placeholder box that can later receive a real uploaded logo image.
6. Keep every other extracted image with the same page where it was found.
7. Do not use a PDF iframe as the main portfolio. The page must be real React/HTML sections with text and images.
8. Build a polished industrial portfolio, not a plain white document clone.
9. Add smooth scrolling, sticky section navigation, and tasteful scroll reveal animations.
10. Keep the content faithful to the PDF. Do not invent new services, numbers, clients, claims, or achievements.

Create or update these files:

- `src/data/portfolioPages.js`
- `src/components/PortfolioPage.jsx`
- `src/components/SectionNav.jsx`
- `src/App.jsx`
- `src/styles.css`

The visual style should be premium, industrial, clean, and confident. Use white space, charcoal text, steel gray, restrained yellow/gold accents, and high quality image layouts. Make it responsive for mobile and desktop.

Build the 17 sections using the page plan in this blueprint. Use the actual extracted image paths from `summary.json`, excluding the repeated logo candidate `Im1.jpg`.

After implementation, run `npm run build` and fix any errors.
