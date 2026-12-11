# Terenz Exaltado — Personal Portfolio

A responsive, buildless website made with HTML, CSS, and plain JavaScript. No installation, framework, or external fonts are required.

## Open the website

Open `public/index.html` in any modern web browser. Keep the entire `public` folder together, including both HTML pages, all CSS files, `portfolio.js`, `favicon.svg`, and `assets/`.

The homepage presents one section at a time. Use the sidebar on desktop or the Sections menu on mobile to switch between Overview, About Me, Skills, Projects, Experience, Education, Achievements, and Contact. Each view has its own scroll area within the shared page layout. Section links such as `index.html#skills` open the matching view, and browser Back/Forward restores the selected section. With JavaScript disabled, the complete portfolio remains readable as a standard page. Printing includes every section.

The Projects section links to `public/maliwanag-optima.html`, a project detail page with an overview, the developer’s role, features, technology stack, and full-size screenshots.

The Eagle Scout card in Achievements has a **See certificates** button that expands a gallery of six scouting certificates: Eagle Scout, the National Board of Review for Eagle Scout, the Venturer Scout Board of Review, the 3rd One Visayas Jamboree, the 2017 Council Scout Youth Forum, and the 20th Jamboree on the Internet (JOTA–JOTI). Select a preview to open the certificate viewer, browse the collection, or zoom in. Every card also links directly to the original PDF. Dates and titles follow the supplied certificates. Without JavaScript, the gallery remains visible; printing includes the certificates even when the gallery is collapsed.

`public/assets/certificates/` contains the original PDFs, their extracted JPEG scans, and smaller thumbnails. CSS displays sideways scans upright without changing the source documents. Full scans load only when selected. `certificates.css` and `certificates.js` provide the gallery and accessible dialog; without JavaScript, preview links open the PDFs.

## Deploy with Vercel

This local website maps to `Portfolio/portfolio-site` in the GitHub repository `Standby447/MyPortfolio`. Keep the website files, `public` folder, and project-level `vercel.json` together in that directory.

The `vercel.json` in that project directory selects the Other framework preset, skips dependency installation and building, and serves its `public` directory. Its `index.html` is the website homepage at `/`; `maliwanag-optima.html` and the assets are served alongside it.

The live Vercel deployment currently serves from the repository root. A separate `vercel.json` at the GitHub repository root therefore sets its output directory to `Portfolio/portfolio-site/public`. Keep both configuration files: the root configuration supports the current deployment, while the project-level configuration supports a Root Directory of `Portfolio/portfolio-site` if that setting is deliberately changed later. No Node.js dependencies or build commands are required.

```text
Portfolio/
  vercel.json
  README.md
  public/
    index.html
    maliwanag-optima.html
    styles.css
    optima-theme.css
    favicon.svg
    assets/
```

## Customize

- Edit personal details and section content in `public/index.html`.
- Change base styles in `public/styles.css` and the Maliwanag Optima theme in `public/optima-theme.css`. The navy, amber, white, and slate colors follow the project’s dashboard theme.
- Add genuine projects to the Projects section, including a description, your role, tools, evidence, and any external credits.
- Keep education, technical skills, academic experience, and awards consistent with the resume. The current content reflects `Resume.pdf` supplied on December 11, 2026, alongside the existing Maliwanag Optima project documentation.
- The Skills section covers IT support, networking, web development, databases, testing, and data visualization. Maliwanag Optima’s specialized stack remains on its project detail page. No proficiency ratings or professional employment are claimed.
- Email links open the visitor’s configured mail application; phone links use the two contact numbers from the resume.

The site introduces Terenz as a BSIT student and entry-level IT Specialist applicant. It includes About Me, Technical Skills, Projects, Academic Experience, Education, Achievements and Awards, and Contact Information. Maliwanag Optima is the featured academic project; other experience covers Cisco networking labs, PHP/MySQL web applications, and hardware and software maintenance. Education lists the in-progress BSIT degree at UNO-R and secondary schooling at LCC-B. The award section lists Eagle Scout, Boy Scouts of the Philippines. Contact information uses Bacolod City as the location.

The visual monogram is made with CSS. All styles and the section-navigation script are local; no external fonts, scripts, or dependencies are needed to view the portfolio.

## Project asset credits

- The Maliwanag Optima logo is a copy of its existing `static/img/MainLogo.png`.
- The three application screenshots are copies of images embedded in `Maliwanag Optima - Tanaw Aligned - 2026-10-28.docx`: the Design workspace, Financials report, and Daily Generation Log.
- The screenshots contain deterministic demonstration projects/weather, not measured installation results. The portfolio labels this context.
- Libraries and services used by Maliwanag Optima are credited on the project detail page. Map attribution remains visible in the original screenshot.

Only portfolio files were edited. The original Maliwanag Optima application and documents are not modified by this portfolio and are not required to open it.
