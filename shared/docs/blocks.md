# 🧱 BLOCK SYSTEM DOCUMENTATION

## Overview

The block system is the foundation of content creation in the School CMS platform. Each block follows a strict three-part contract ensuring consistency across all subsystems.

## Three-Part Contract

### 1. Schema (`schema.ts`)
PayloadCMS collection definition with field configurations and validation rules.

### 2. Editor (`editor.ts`)
GrapesJS block configuration with traits mapping directly to schema fields.

### 3. Render (`render.tsx`)
Next.js React component for production rendering with theme integration.

## Block Types

### Hero Block
Full-screen hero sections with heading, subheading, CTA, and background image.

### Text Block
Rich text content sections with alignment options.

### Gallery Block
Image galleries with configurable columns and captions.

### Feature Grid Block
Grid layout showcasing features with icons, titles, and descriptions. Perfect for highlighting school programs, facilities, or values.

**Fields:**
- `items[]`: Array of feature items
  - `icon`: Optional icon/image upload
  - `title`: Feature title (required)
  - `description`: Feature description (required)

**Theme Integration:**
- Uses `theme.colors.surface` for item backgrounds
- Uses `theme.spacing.lg` for padding
- Uses `theme.radius.large` for rounded corners
- Responsive grid: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)

### Split Block
Two-column layout with image on one side and content on the other. Ideal for showcasing specific programs, departments, or initiatives.

**Fields:**
- `image`: Image upload
- `headline`: Main heading (required)
- `body`: Body text (required)
- `imagePosition`: "left" or "right" (default: "left")

**Theme Integration:**
- Uses `theme.spacing.xl` for section padding
- Uses `theme.radius.large` for image border radius
- Responsive layout: stacked on mobile, side-by-side on desktop

### CTA Banner Block
Eye-catching call-to-action banner for conversions. Perfect for admissions, enrollment, or event registrations.

**Fields:**
- `text`: Banner text (required)
- `buttonText`: Button label (required)
- `buttonLink`: Button URL (required)

**Theme Integration:**
- Uses `theme.colors.primary` for banner background
- Uses white text for high contrast
- Uses `theme.radius.medium` for button rounding
- Responsive layout: stacked on mobile, flexbox on desktop

### Staff List Block
Display staff members with photos, names, and roles. Great for faculty directories or leadership teams.

**Fields:**
- `staff[]`: Array of staff members
  - `name`: Staff member name (required)
  - `role`: Job title/role (required)
  - `image`: Photo upload (optional)

**Theme Integration:**
- Uses `theme.colors.surface` for card backgrounds
- Uses circular images (50% border radius)
- Responsive grid: 1 column (mobile), 2 columns (tablet), 4 columns (desktop)

### News List Block
Dynamically loads and displays news articles. Shows latest school news, announcements, or updates.

**Fields:**
- `limit`: Number of news items to display (1-12, default: 3)
- `showExcerpt`: Toggle excerpt visibility (default: true)

**Theme Integration:**
- Uses `theme.colors.surface` for news item backgrounds
- Uses `theme.spacing.md` for item padding
- Shows title, date, and optional excerpt

**Note:** News items are currently mock data. In production, this block will fetch from a News collection.

### Events List Block
Displays upcoming or past school events with dates and details.

**Fields:**
- `limit`: Number of events to display (1-20, default: 5)
- `dateRange`: "upcoming", "past", or "all" (default: "upcoming")

**Theme Integration:**
- Uses `theme.colors.primary` for date badge background
- Uses `theme.colors.surface` for event item backgrounds
- Calendar-style date display with large day number

**Note:** Events are currently mock data. In production, this block will fetch from an Events collection.

### Contact Section Block
Complete contact information display with optional map embed.

**Fields:**
- `address`: Multi-line address (required)
- `phone`: Phone number (required)
- `email`: Email address (required)
- `mapEmbed`: Google Maps embed iframe code (optional)

**Theme Integration:**
- Uses `theme.colors.surface` for section background
- Uses `theme.colors.primary` for links (phone/email)
- Two-column layout: contact info + map
- Responsive: stacked on mobile, side-by-side on desktop

## Creating New Blocks

1. Add block type to `/shared/types/BlockTypes.ts`
2. Create folder in `/shared/blocks/{BlockName}/`
3. Create three files: `schema.ts`, `editor.ts`, `render.tsx`
4. Register in `/backend/utils/blockRegistry.ts`
5. Register in `/editor/src/main.ts`
6. Import in `/frontend/lib/renderBlocks.tsx`

## Block Registry

Central mapping in `/backend/utils/blockRegistry.ts` ensures all blocks are properly registered and accessible.

## Validation

All blocks are validated through the `validateBlocks` hook to ensure data integrity.

## Theme Integration Best Practices

### Colors
- **Primary**: Use for CTAs, accents, highlights
- **Secondary**: Use for supporting elements
- **Background**: Page background
- **Surface**: Elevated surfaces (cards, panels)
- **Text**: All text content

### Spacing
- **xs**: Tight spacing (4px/8px)
- **sm**: Small gaps (8px/16px)
- **md**: Medium sections (16px/24px)
- **lg**: Large sections (24px/32px)
- **xl**: Extra large sections (32px/48px)

### Radius
- **small**: Subtle rounding (buttons, badges)
- **medium**: Standard rounding (cards, inputs)
- **large**: Pronounced rounding (hero sections, large cards)

### Fonts
- **heading**: Use for all headings (h1-h6)
- **body**: Use for all body text and UI elements

## Responsive Design

All blocks are mobile-first responsive:
- Use Tailwind's responsive prefixes (`md:`, `lg:`)
- Grid layouts adjust columns at breakpoints
- Flexbox layouts stack on mobile
- Text sizes scale appropriately

## Naming Conventions

- **Block Types**: camelCase in enum (`featureGrid`, `staffList`)
- **Folder Names**: PascalCase (`FeatureGrid`, `StaffList`)
- **Schema Fields**: camelCase (`imagePosition`, `showExcerpt`)
- **Render Components**: PascalCase (`FeatureGridBlock`, `StaffListBlock`)

## Type Safety

All blocks have full TypeScript type definitions:
- Block interfaces in `BlockTypes.ts`
- Props interfaces in render components
- Schema field validation in PayloadCMS
- Editor trait type checking

## Future Enhancements

Potential future blocks:
- **Testimonials**: Student/parent testimonials
- **FAQ**: Accordion-style Q&A
- **Calendar**: Full calendar view
- **Forms**: Contact/application forms
- **Video**: Embedded video player
- **Timeline**: School history timeline
- **Achievements**: Awards and recognition
- **Downloads**: Document library
