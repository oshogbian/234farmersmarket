# Asset Checklist — 234 Farmers Market

What you **already have** vs what you **still need** for a production-perfect app.

---

## ✅ Already in the project

| File | Used for |
|---|---|
| `public/images/logo.png` | Header, favicon, **3D box logo texture** |
| `public/images/hero.png` | Home hero overlay, 3D fallback preview |
| `public/images/highlight_*.png` | Icons (available; hero uses SVG icons) |
| `public/images/builder-reference.png` | Design reference only |
| `public/images/hero-reference.png` | Design reference only |
| `public/images/products/*.png` | Product packshots (shop, builder, 3D textures, checkout) |

---

## ❌ Missing — 3D (highest impact)

These are required for the builder to match the mockups (`3d_custom_builder_ui.png`).

| Asset | Format | Purpose |
|---|---|---|
| **`box.glb`** | Blender → GLB | Branded delivery box with **open/close lid animation** |
| **`smoked-catfish.glb`** | GLB | 3D vacuum-sealed pack (drops into box) |
| **`stockfish.glb`** | GLB | 3D packaged stockfish |
| **`crayfish.glb`** | GLB | 3D packaged crayfish |
| **`dried-peppers.glb`** | GLB | 3D packaged peppers |
| **`garri.glb`** | GLB | 3D packaged garri |
| **`palm-oil.glb`** | GLB | 3D bottle/pouch |
| **`locust-beans.glb`** | GLB | 3D packaged iru |
| *(+ one GLB per remaining catalog item)* | GLB | 8 more products in the shop |

**Export settings:** Draco compression, max 1024px textures, &lt; 15k tris each, drop in `public/models/`.

> Until GLB files exist, the app uses **procedural 3D** (colored pouches + logo on box). It works but won’t match the mockup quality.

---

## ❌ Missing — Product photography (shop & 3D textures)

Current product images are **SVG placeholders**. For perfect product cards **and** 3D package labels you need **PNG packshots** (transparent or white background):

| PNG needed | Product |
|---|---|
| `smoked-catfish.png` | Smoked Catfish |
| `stockfish.png` | Stockfish |
| `crayfish.png` | Crayfish |
| `dried-peppers.png` | Dried Peppers |
| `garri.png` | Garri (Yellow) |
| `palm-oil.png` | Red Palm Oil |
| `locust-beans.png` | Locust Beans (Iru) |
| `plantain-chips.png` | Plantain Chips |
| `dried-fish.png` | Dried Tilapia |
| `groundnut-oil.png` | Groundnut Oil |
| `ofada-rice.png` | Ofada Rice |
| `chin-chin.png` | Chin Chin |

**Recommended:** 800×800px minimum, consistent lighting, same angle for all packs.

---

## ❌ Missing — Hero & catalog (from your hero artwork)

Your hero image shows products **not yet in the shop**:

| Item in hero | Status |
|---|---|
| Whole Egusi Seeds | ❌ No product entry, no photo, no 3D model |
| Whole Peeled Beans | ❌ No product entry, no photo, no 3D model |

Also referenced in the PDF but **never provided**:

| File | Notes |
|---|---|
| **`3d_product_card_set.png`** | Product card reference from implementation guide — not in your folder |

---

## ❌ Missing — Higher resolution hero

| File | Why |
|---|---|
| **`hero@2x.png`** (2048×1152 or larger) | Current hero is 1024×576 — looks soft on large/Retina screens |

---

## ❌ Missing — Marketing & pages

| Asset | Size | Purpose |
|---|---|---|
| **`og-image.png`** | 1200×630 | Link previews (WhatsApp, Twitter, Facebook) |
| **`favicon.ico`** | 32×32, 16×16 | Browser tab (logo.png works but .ico is better) |
| **`apple-touch-icon.png`** | 180×180 | iOS home screen |

---

## ❌ Missing — About / Sourcing page photos

| Photo | Purpose |
|---|---|
| Farm / cooperative (2–4 images) | Sourcing & About pages |
| Processing / drying facility | Trust & authenticity |
| Team or founder portrait | About page |
| Map or region graphic | West Africa sourcing story |

---

## ❌ Missing — Optional polish

| Asset | Purpose |
|---|---|
| `box-open-preview.png` | Static 2D builder fallback (open box with products) |
| `payment-badges.png` | Paystack / Stripe / Visa icons for checkout |
| `empty-cart.svg` | Empty box illustration |
| Custom **ethically sourced** icon PNG | Gold line icon on dark bg (current PNGs have white backgrounds) |

---

## Priority order (do these first)

1. **`box.glb`** + 4 core product GLBs (catfish, stockfish, peppers, crayfish)
2. **12 product PNG packshots** (replaces SVG placeholders everywhere)
3. **`hero@2x.png`** (sharper home page)
4. **Egusi + Peeled Beans** added to catalog with photos
5. **`og-image.png`** for sharing
6. Sourcing / About photography

---

## After you add assets

- **GLB models** → place in `public/models/`, update components to use `useGLTF` (see `public/models/README.md`)
- **Product PNGs** → place in `public/images/products/`, update `products.mock.ts` + Firestore seed paths from `.svg` to `.png`
- **Hero @2x** → replace or add alongside `hero.png`
