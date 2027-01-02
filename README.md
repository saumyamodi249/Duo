<div align="center">

# 💍 DUO

### **Crafted in Belgium. Built for forever.**

*A modern wedding ring showcase with live ring search, interactive collections, and a distributor store locator.*

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" />
  <img src="https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white" />
</p>

</div>

---

## ✨ What is DUO?

**DUO** is a responsive web experience for a Belgian wedding ring house with over **200 years of goldsmithing heritage** (since 1810). It brings together refined editorial storytelling, smooth scroll-driven animations, interactive ring discovery, and a live map-based store locator.

---

## ✨ Features

### Editorial Showcase
- **Hero & brand story** — full-bleed responsive hero, heritage narrative, and curated quote section
- **Best-selling rings carousel** — horizontal drag/scroll showcase with progress bar navigation
- **3D configurator promo** — dedicated showcase section guiding couples toward custom ring creation
- **FAQ accordion** — expandable answers for common sizing, customization, and ordering questions

### Navigation & Live Search
- **Scroll-aware floating header** — solid white inset bar (`top-2.5 right-2.5 left-2.5`) on scroll with *Our Collections* mega-dropdown
- **Live ring search overlay** — diagonal `clipPath` curtain animation matching the collections dropdown
- **Word-prefix filtering** — smart search by ring name or reference number with clear (`X`) and `Escape` controls
- **Responsive result viewport** — inner-scrollable grid showing 4 rings on mobile, 2×2 (4) on tablet, and 3×2 (6) on desktop

### Collections & Discovery
- **Interactive circular selector** — radial collection browser linking directly into filtered ring views
- **Filterable ring catalog** — category filtering with pagination, client testimonials, and sales shop highlights

### Geographic Tools
- **Distributor store locator** — search by street, ZIP code, or city
- **Interactive Leaflet map** — live map view paired with matching distributor result cards

### Heritage & Contact
- **About & timeline** — interactive brand history tracing the goldsmith workshop since 1810
- **Contact inquiry form** — validated form with custom select menu and privacy policy agreement
---

## 🗂️ Project Structure

```text
└── src/
    ├── index.css                                 # Tailwind CSS theme tokens & global styles
    ├── animation/
    │   ├── aboutus.ts                            # Motion animation config (aboutus)
    │   ├── collection.ts                         # Motion animation config (collection)
    │   ├── contact.ts                            # Motion animation config (contact)
    │   ├── footer.ts                             # Motion animation config (footer)
    │   ├── header.ts                             # Motion animation config (header)
    │   ├── home.ts                               # Motion animation config (home)
    │   ├── motion.ts                             # Shared Motion easing curves & presets
    │   └── storelocation.ts                      # Motion animation config (storelocation)
    ├── app/
    │   ├── icon.svg                              # App favicon
    │   ├── layout.tsx                            # Root layout, fonts & metadata
    │   ├── not-found.tsx                         # Custom 404 page
    │   ├── page.tsx                              # Home page (/)
    │   ├── about/
    │   │   └── page.tsx                          # Route page (/about)
    │   ├── contact/
    │   │   └── page.tsx                          # Route page (/contact)
    │   ├── location/
    │   │   └── page.tsx                          # Route page (/location)
    │   └── our-collection/
    │       ├── page.tsx                          # Route page (/our-collection)
    │       └── [collection]/
    │           ├── page.tsx                      # Route page (/our-collection/[collection])
    │           └── [viewCollection]/
    │               └── page.tsx                  # Route page (/our-collection/[collection]/[viewCollection])
    ├── component/
    │   ├── aboutus/
    │   │   ├── HeroSection.tsx                   # Hero Section component
    │   │   ├── HistorySection.tsx                # History Section component
    │   │   └── StorySection.tsx                  # Story Section component
    │   ├── common/
    │   │   ├── Footer.tsx                        # Footer component
    │   │   ├── Header.tsx                        # Header component
    │   │   ├── MobileCollectionsMenu.tsx         # Mobile Collections Menu component
    │   │   ├── MoblieMenu.tsx                    # Moblie Menu component
    │   │   ├── PageHero.tsx                      # Page Hero component
    │   │   ├── Pagination.tsx                    # Pagination component
    │   │   ├── RingCard.tsx                      # Ring Card component
    │   │   ├── ScrollProgressBar.tsx             # Scroll Progress Bar component
    │   │   ├── SearchBar.tsx                     # Search Bar component
    │   │   └── SelectMenu.tsx                    # Select Menu component
    │   ├── contact/
    │   │   ├── Form.tsx                          # Form component
    │   │   └── HeroSection.tsx                   # Hero Section component
    │   ├── home/
    │   │   ├── BestSellingSection.tsx            # Best Selling Section component
    │   │   ├── BrandSection.tsx                  # Brand Section component
    │   │   ├── ConfiguratorSection.tsx           # Configurator Section component
    │   │   ├── FaqSection.tsx                    # Faq Section component
    │   │   ├── FindStoreSection.tsx              # Find Store Section component
    │   │   ├── HeroSection.tsx                   # Hero Section component
    │   │   ├── HeroSectionCard.tsx               # Hero Section Card component
    │   │   ├── QuoteSection.tsx                  # Quote Section component
    │   │   └── StorySection.tsx                  # Story Section component
    │   ├── location/
    │   │   ├── HeroSection.tsx                   # Hero Section component
    │   │   ├── Logos.tsx                         # Logos component
    │   │   ├── SearchBar.tsx                     # Search Bar component
    │   │   ├── StoreMap.tsx                      # Store Map component
    │   │   ├── StoreResults.tsx                  # Store Results component
    │   │   └── StoreSearchForm.tsx               # Store Search Form component
    │   └── ourcollection/
    │       ├── Image.tsx                         # Image component
    │       ├── OurCollection.tsx                 # Our Collection component
    │       └── collections/
    │           ├── CollectionCircle.tsx          # Collection Circle component
    │           ├── CollectionHeroSection.tsx     # Collection Hero Section component
    │           ├── CollectionList.tsx            # Collection List component
    │           ├── ExploreOurCollections.tsx     # Explore Our Collections component
    │           └── viewcollection/
    │               ├── AllRingsCard.tsx          # All Rings Card component
    │               ├── ClientsSaySection.tsx     # Clients Say Section component
    │               ├── SalesShopSection.tsx      # Sales Shop Section component
    │               ├── Title.tsx                 # Title component
    │               └── ViewCollectionPage.tsx    # View Collection Page component
    ├── data/
    │   ├── aboutus.ts                            # Static data (aboutus)
    │   ├── collections.ts                        # Static data (collections)
    │   ├── contact.ts                            # Static data (contact)
    │   ├── footer.ts                             # Static data (footer)
    │   ├── history.ts                            # Static data (history)
    │   ├── home.ts                               # Static data (home)
    │   ├── location.ts                           # Static data (location)
    │   ├── ourcollection.ts                      # Static data (ourcollection)
    │   └── search.ts                             # Static data (search)
    ├── hooks/
    │   ├── useCollection.ts                      # Custom hook (use Collection)
    │   ├── useContactForm.ts                     # Custom hook (use Contact Form)
    │   ├── useFindStore.tsx                      # Custom hook (use Find Store)
    │   ├── useFooter.ts                          # Custom hook (use Footer)
    │   ├── useHeader.ts                          # Custom hook (use Header)
    │   ├── useHistoryTimeline.ts                 # Custom hook (use History Timeline)
    │   ├── useHome.ts                            # Custom hook (use Home)
    │   ├── useHorizontalDragScroll.ts            # Custom hook (use Horizontal Drag Scroll)
    │   ├── useMobileMenu.ts                      # Custom hook (use Mobile Menu)
    │   ├── useOurCollection.ts                   # Custom hook (use Our Collection)
    │   ├── useSearchBar.ts                       # Custom hook (use Search Bar)
    │   ├── useSelectMenu.ts                      # Custom hook (use Select Menu)
    │   ├── useStoreMap.ts                        # Custom hook (use Store Map)
    │   ├── useViewCollection.ts                  # Custom hook (use View Collection)
    │   └── useViewportReveal.ts                  # Custom hook (use Viewport Reveal)
    ├── services/
    │   ├── map.ts                                # API / service module (map)
    │   ├── pagination.ts                         # API / service module (pagination)
    │   └── scroll.ts                             # API / service module (scroll)
    ├── types/
    │   ├── common.ts                             # TypeScript types (common)
    │   ├── contact.ts                            # TypeScript types (contact)
    │   ├── history.ts                            # TypeScript types (history)
    │   ├── home.ts                               # TypeScript types (home)
    │   └── location.ts                           # TypeScript types (location)
    └── utils/
        ├── header.ts                             # Helper utilities (header)
        ├── rings.ts                              # Ring catalog data & helpers
        ├── search.ts                             # Helper utilities (search)
        └── slug.ts                               # URL slug helpers

public/                             # Static images, icons & media assets
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16.5.3 (App Router, Turbopack)
- **UI:** React 19.3.1, TypeScript 5
- **Styling:** Tailwind CSS v4 (`@theme inline` design tokens, PP Neue Montreal & Geist fonts)
- **Animations:** Motion (`motion/react`)
- **Maps:** Leaflet & React-Leaflet
- **Icons:** React Icons (`react-icons/lu`)

---

## 🔧 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/saumyamodi249/Duo.git
cd Duo
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run the Project

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 4️⃣ Build for Production

```bash
npm run build
npm run start
```

---

## 📝 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Next.js dev server on port `5173` |
| `npm run build` | Builds the production bundle |
| `npm run start` | Runs the built production server |
| `npm run lint` | Runs ESLint across the project |


---

## License

DUO is **licensed** under the [MIT License](LICENSE).
---

<div align="center">

Built by **Saumya Modi** · [@saumyamodi249](https://github.com/saumyamodi249)

</div>
