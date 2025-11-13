# 🧭 NAVIGATION SYSTEM DOCUMENTATION

## Overview

The Navigation System is a multi-tenant, hierarchical navigation solution that enables each school to maintain isolated header and footer navigation structures with support for nested dropdown menus, multiple link types, and full theme token integration.

## Core Principles

### Multi-Tenant Isolation
- Each school (tenant) has completely isolated navigation data
- Navigation items are automatically filtered by school relationship
- No cross-tenant data leakage or visibility

### Dual Location Support
- **Header Navigation**: Top menu with dropdown support for primary site navigation
- **Footer Navigation**: Bottom menu with multi-column layout for secondary links

### Hierarchical Structure
- Navigation items can have unlimited nested children (recursive)
- Header: Children appear as dropdown menus
- Footer: Parent items with children create columnar sections

## Navigation Item Types

### 1. Page Link (`type: "page"`)
Links to internal pages within the same school site.

**Required Fields:**
- `title`: Display text for the link
- `page`: Relationship to a Pages collection document

**Example Use Cases:**
- "About Us" → `/about` page
- "Admissions" → `/admissions` page
- "Contact" → `/contact` page

**Payload Configuration:**
```javascript
{
  title: "About Us",
  type: "page",
  page: "abc123-page-id"
}
```

### 2. External Link (`type: "external"`)
Links to external websites outside the school domain.

**Required Fields:**
- `title`: Display text for the link
- `url`: Full external URL (e.g., `https://example.com`)

**Optional Fields:**
- `openInNewTab`: Boolean to open link in new window

**Example Use Cases:**
- "Parent Portal" → `https://portal.example.com`
- "School District" → `https://district.edu`
- "Canvas LMS" → `https://canvas.instructure.com`

**Payload Configuration:**
```javascript
{
  title: "Parent Portal",
  type: "external",
  url: "https://portal.example.com",
  openInNewTab: true
}
```

### 3. File Download (`type: "file"`)
Links to downloadable files (PDFs, documents, etc.).

**Required Fields:**
- `title`: Display text for the link
- `file`: Relationship to Media collection document

**Optional Fields:**
- `openInNewTab`: Boolean to open file in new window

**Example Use Cases:**
- "Student Handbook" → PDF file
- "School Calendar" → PDF file
- "Enrollment Form" → Document file

**Payload Configuration:**
```javascript
{
  title: "Student Handbook",
  type: "file",
  file: "xyz789-media-id",
  openInNewTab: true
}
```

### 4. Anchor Link (`type: "anchor"`)
Links to specific sections on the current page using anchor tags.

**Required Fields:**
- `title`: Display text for the link
- `url`: Anchor reference (e.g., `#section-name`)

**Example Use Cases:**
- "Mission" → `#mission` on About page
- "FAQ" → `#faq` on homepage
- "Contact Info" → `#contact-section`

**Payload Configuration:**
```javascript
{
  title: "Our Mission",
  type: "anchor",
  url: "#mission"
}
```

## Hierarchical Navigation (Nested Menus)

### Recursive Children Structure
Navigation items support unlimited nesting through the `children` field:

```javascript
{
  title: "Academics",
  type: "page",
  page: "academics-page-id",
  children: [
    {
      title: "Elementary",
      type: "page",
      page: "elementary-page-id"
    },
    {
      title: "Middle School",
      type: "page",
      page: "middle-school-page-id"
    },
    {
      title: "High School",
      type: "page",
      page: "high-school-page-id",
      children: [
        {
          title: "Course Catalog",
          type: "file",
          file: "catalog-pdf-id"
        }
      ]
    }
  ]
}
```

### Header Dropdown Behavior
- Parent items with children display a chevron icon
- Hovering over parent reveals dropdown menu
- Clicking parent can navigate to parent page OR toggle dropdown
- Mobile: Tap to expand/collapse nested items

### Footer Column Behavior
- Parent items with children create separate footer columns
- Parent title becomes column heading
- Children render as vertical list under heading
- Supports 1-4 columns automatically based on number of parent items

## Data Fetching

### Frontend API Integration

**Function: `getNavigation(schoolId, location)`**

**Parameters:**
- `schoolId` (string): Unique identifier for the school
- `location` ("header" | "footer"): Navigation location

**Returns:**
```typescript
{
  items: NavigationItem[],
  location: "header" | "footer",
  schoolId: string
}
```

**Example Usage:**
```javascript
import { getNavigation } from "@/lib/getNavigation";

const headerNav = await getNavigation("school-123", "header");
const footerNav = await getNavigation("school-123", "footer");
```

**Caching:**
- Navigation data is memoized per `schoolId-location` key
- Cache persists for duration of application session
- Call `clearNavigationCache()` to manually invalidate

### Backend Endpoint

**Endpoint:** `GET /api/navigation`

**Query Parameters:**
- `schoolId` (required): School identifier
- `location` (required): "header" or "footer"

**Response Format:**
```json
{
  "items": [
    {
      "title": "Home",
      "type": "page",
      "page": {
        "slug": "home",
        "title": "Homepage"
      }
    }
  ],
  "location": "header",
  "schoolId": "school-123"
}
```

## Theme Token Integration

All navigation components apply theme tokens for consistent styling:

### Colors
- `theme.colors.background`: Header/footer background
- `theme.colors.surface`: Border colors, dropdown backgrounds
- `theme.colors.text`: All text colors
- `theme.colors.primary`: Hover states, active links (optional)

### Typography
- `theme.fonts.heading`: Logo, column headings
- `theme.fonts.body`: Navigation links, body text

### Spacing
- `theme.spacing.sm`: Tight spacing (dropdown items)
- `theme.spacing.md`: Standard spacing (header padding)
- `theme.spacing.lg`: Large spacing (footer padding)

### Border Radius
- `theme.radius.medium`: Dropdown corners, mobile menu

### Example Theme Application:
```jsx
<header
  style={{
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.surface,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  }}
>
  {/* Navigation items */}
</header>
```

## Component Architecture

### Header Component (`Header.tsx`)
**Responsibilities:**
- Render horizontal navigation bar
- Display school logo and name
- Handle dropdown menus on desktop
- Show mobile menu toggle button
- Apply theme styling

**Props:**
```typescript
interface HeaderProps {
  schoolName: string;
  logo?: string | { url: string };
  navigation: NavigationItem[];
  theme: any;
}
```

### MobileNav Component (`MobileNav.tsx`)
**Responsibilities:**
- Render slide-out drawer for mobile devices
- Support expand/collapse for nested items
- Handle navigation item clicks
- Apply theme styling
- Close drawer after navigation

**Props:**
```typescript
interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: NavigationItem[];
  theme: any;
}
```

### Footer Component (`Footer.tsx`)
**Responsibilities:**
- Render footer navigation layout
- Support multi-column layout for parent items with children
- Display copyright information
- Apply theme styling

**Props:**
```typescript
interface FooterProps {
  navigation: NavigationItem[];
  schoolName: string;
  theme: any;
}
```

## Editor Preview Integration

The GrapesJS editor displays navigation in preview mode without allowing inline editing.

### Preview Service (`navigationPreview.ts`)

**Functions:**

1. **`fetchNavigationForPreview(schoolId, location)`**
   - Fetches navigation data for editor preview
   - Returns empty array on error (graceful degradation)

2. **`renderHeaderNavigation(navigation, theme, schoolName)`**
   - Generates HTML string for header preview
   - Applies theme tokens inline
   - Returns static HTML (not interactive)

3. **`renderFooterNavigation(navigation, theme, schoolName)`**
   - Generates HTML string for footer preview
   - Applies theme tokens inline
   - Returns static HTML (not interactive)

4. **`applyNavigationToEditor(editor, schoolId, theme, schoolName)`**
   - Injects header and footer into editor canvas
   - Positions header at top, footer at bottom
   - Preserves block content between them
   - Updates when editor loads or canvas refreshes

### Editor Integration:
```javascript
editor.on("load", () => {
  applyNavigationToEditor(editor, schoolId, theme, schoolName);
});

editor.on("canvas:frame:load", () => {
  applyNavigationToEditor(editor, schoolId, theme, schoolName);
});
```

## Managing Navigation in Payload CMS

### Creating Navigation

1. Navigate to **Content → Navigation** in Payload admin
2. Click **Create New**
3. Configure navigation:
   - **School**: Select the school (auto-assigned based on user)
   - **Name**: Internal identifier (e.g., "Main Header Navigation")
   - **Location**: Choose "Header" or "Footer"
4. Add navigation items:
   - Click **Add Item**
   - Fill in **Title** (display text)
   - Select **Type** (page, external, file, anchor)
   - Fill required fields based on type
   - Optionally add **Children** for dropdowns/columns
5. Save navigation

### Validation Rules

The system enforces these validation rules before saving:

- `type: "page"` → Must have `page` relationship selected
- `type: "external"` → Must have valid `url` provided
- `type: "file"` → Must have `file` upload selected
- `type: "anchor"` → Must have `url` with anchor format (`#section`)

**Error Example:**
```
Navigation item "About Us" requires a page selection
```

### Best Practices

#### Header Navigation
- Keep top-level items to 5-7 maximum for readability
- Use dropdowns for related content grouping
- Avoid deep nesting (2 levels maximum recommended)
- Place most important items first (left-to-right priority)

#### Footer Navigation
- Group related links into parent items with children
- Limit footer columns to 2-4 for optimal layout
- Include legal/policy links (Privacy, Terms, etc.)
- Consider accessibility links (Sitemap, Contact)

#### General
- Use clear, concise titles (avoid jargon)
- Keep navigation structure simple and intuitive
- Test mobile usability (expandable items)
- Ensure all links are functional and valid
- Update navigation when pages are added/removed

## Responsive Behavior

### Desktop (1024px+)
- Header: Horizontal navigation with hover dropdowns
- Footer: Multi-column grid layout (2-4 columns)
- Full logo and school name visible
- Hover states for all interactive elements

### Tablet (768px - 1023px)
- Header: Horizontal navigation with tap dropdowns
- Footer: 2-column grid layout
- Logo and abbreviated school name
- Touch-friendly target sizes

### Mobile (< 768px)
- Header: Mobile menu toggle button
- Mobile drawer: Slide-out menu from right
- Footer: Single-column stacked layout
- Large touch targets (48px minimum)
- Expand/collapse for nested items

## Security and Access Control

### Tenant Access Control
- All navigation queries filtered by `school` relationship
- Users only see navigation for their assigned school(s)
- Admin users can manage all school navigation
- School admins limited to their school only

### Data Validation
- Required field enforcement before save
- URL format validation for external/anchor links
- Relationship integrity checks (pages, files exist)
- Recursive validation for all child items

## Performance Considerations

### Caching Strategy
- Frontend caches navigation per school-location key
- Cache invalidated on manual clear or session end
- Backend serves fresh data on each request
- Consider CDN caching for production (5-minute TTL)

### Query Optimization
- Navigation fetched with `depth: 2` for relationships
- Single query per location (header/footer)
- Limit 1 result per query (latest navigation)
- Indexes on `school` and `location` fields recommended

## Troubleshooting

### Navigation Not Appearing

**Symptoms:** Header or footer navigation is empty

**Possible Causes:**
1. No navigation created for school-location combination
2. Navigation exists but has no items
3. School ID mismatch in query
4. Cache stale after navigation update

**Solutions:**
- Verify navigation exists in Payload CMS
- Check `schoolId` matches exactly
- Call `clearNavigationCache()` to refresh
- Check browser console for API errors

### Dropdown Not Working

**Symptoms:** Hover/click on parent item doesn't show children

**Possible Causes:**
1. Parent item has empty `children` array
2. JavaScript error preventing interaction
3. CSS z-index conflict hiding dropdown
4. Mobile: Touch handler not registered

**Solutions:**
- Verify children exist in data
- Check browser console for errors
- Inspect element for z-index values
- Test on different devices/browsers

### Theme Styling Not Applied

**Symptoms:** Navigation appears with default browser styles

**Possible Causes:**
1. Theme object not passed to components
2. Theme properties undefined
3. Inline styles overridden by CSS
4. Theme tokens malformed

**Solutions:**
- Verify theme prop exists and is complete
- Check theme object structure matches expected format
- Remove conflicting global CSS
- Use browser DevTools to inspect applied styles

## Future Enhancements

### Planned Features
- Mega menu support (multi-column dropdowns)
- Icon support for navigation items
- Active state highlighting based on current page
- Drag-and-drop reordering in Payload admin
- Navigation analytics (click tracking)
- A/B testing different navigation structures
- Accessibility score for navigation structure
- Visual navigation preview in Payload

### Integration Opportunities
- Breadcrumb component integration
- Search integration in header
- User account menu integration
- Language switcher for multilingual sites
- Shopping cart for e-commerce schools

## Summary

The Navigation System provides:
✅ Multi-tenant isolation per school  
✅ Header and footer navigation locations  
✅ Recursive nested menu support  
✅ Four link types (page, external, file, anchor)  
✅ Full theme token integration  
✅ Mobile-responsive design  
✅ Editor preview support (read-only)  
✅ Payload CMS management interface  
✅ Comprehensive validation and error handling  
✅ Performance-optimized caching  

**Golden Rule:** Navigation structure is managed in Payload CMS admin. Frontend components consume and render. Editor shows preview only.
