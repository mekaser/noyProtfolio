# Wix Portfolio Site - Setup Guide for Noy

## What's Already Set Up (via Wix MCP API)

### Wix Apps Installed & Configured
- **Velo (Wix Code)** - Enabled for custom development
- **Wix Portfolio** - 3 projects created
- **Wix Blog** - 3 published posts
- **Wix Forms** - Ready for contact form
- **Promote SEO** - Business profile + meta tags configured

### CMS Collections (Data is populated!)
1. **Projects** - 3 items (Findy, Cloud Recipe App, Smarket)
   - Fields: title, subtitle, description, techStack, highlights, githubUrl, liveUrl, featured, order
2. **Skills** - 7 items (Languages, Frontend, Backend, AI/ML, Cloud, Databases, Systems)
   - Fields: category, icon, tags, order
3. **Experience** - 5 items (8200, Check Point T3, Check Point TAM, B.Sc., Full-Stack Dev)
   - Fields: title, organization, dateRange, description, isCurrent, order

### Blog Posts (Published!)
1. "Building an AI-Powered Job Matching Platform: Architecture Decisions"
2. "From Tier 3 Support to Full-Stack Developer: My Journey"
3. "Infrastructure as Code: Why I Terraform Everything"

### Site Properties
- Business name: "Noy Nayler Portfolio"
- Display name: "Noy Nayler | Full-Stack Developer"
- Contact: naylernoy@gmail.com, +972-54-581-4707
- Location: Tel Aviv, IL

---

## What Noy Needs to Do in the Wix Editor

### Step 1: Open the Editor
Go to: https://manage.wix.com and open the "Noy Nayler" site editor.

### Step 2: Connect CMS to Page Elements

#### Home Page - Projects Section
1. Add a **Repeater** element to the Projects section
2. Connect it to the **Projects** dataset
3. Inside the repeater, add:
   - Text element -> connect to `title`
   - Text element -> connect to `subtitle`
   - Rich Text element -> connect to `description`
   - Button -> connect to `githubUrl`
4. Enable the Velo Dev Mode toggle

#### Home Page - Skills Section
1. Add a **Repeater** for skills
2. Connect to the **Skills** dataset
3. Inside: Text -> `category`, Text -> `tags`

#### Home Page - Experience Timeline
1. Add a **Repeater** for the timeline
2. Connect to the **Experience** dataset
3. Inside: Text -> `title`, `organization`, `dateRange`, Rich Text -> `description`

### Step 3: Add Velo Code
1. Enable **Dev Mode** in the editor (toggle at top)
2. In the code panel, paste code from:
   - `velo-code/page-home.js` -> Page Code for Home page
   - `velo-code/backend-data.jsw` -> Backend (src/backend/)
   - `velo-code/dynamic-project-page.js` -> Dynamic project page code

### Step 4: Create Dynamic Project Pages
1. In CMS, click "Projects" collection
2. Click "Create Dynamic Page"
3. URL pattern: `/projects/{slug}`
4. Paste `dynamic-project-page.js` code

### Step 5: Add Portfolio & Blog Pages
- Portfolio page is auto-created by Wix Portfolio app
- Blog page is auto-created by Wix Blog app
- Add them to the site navigation menu

### Step 6: Design Polish
- Add your photo to the About section
- Add project screenshots to Portfolio items
- Customize colors/fonts in the Wix Design panel
- Preview on mobile and adjust layout

### Step 7: Publish
Click "Publish" in the editor to push all changes live.

---

## Wix Skills This Demonstrates

| Wix Feature | How It's Used |
|---|---|
| Wix Portfolio App | 3 portfolio projects with descriptions |
| Wix Blog | 3 technical blog posts with Ricos rich content |
| Wix CMS | 3 custom collections with structured data |
| Wix Velo (Code) | Frontend page code, backend .jsw modules, dynamic pages |
| Wix Forms | Contact form with submission handler |
| Wix SEO | Dynamic meta tags, OG tags, business profile |
| Dynamic Pages | Project detail pages from CMS data |
| Repeaters + Datasets | Data-driven UI components |
| wix-data API | Server-side queries, aggregation, search |
| wix-seo API | Dynamic SEO tag management |
| wix-location API | Programmatic navigation |
| wix-window API | Scroll control, viewport management |

This portfolio demonstrates proficiency across the entire Wix development platform -
from visual editor features to full Velo backend development.
