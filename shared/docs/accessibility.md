# ♿ ACCESSIBILITY FRAMEWORK DOCUMENTATION

## Overview

The School CMS Accessibility Framework ensures WCAG 2.1 Level AA compliance across all school websites with automated scanning, contrast checking, keyboard navigation, and a global accessibility widget.

## Global Accessibility Widget

### Features

The A11y Widget provides end users with customizable accessibility controls:

1. **Font Size Adjustment**
   - Range: 80% - 150%
   - Increments: 10%
   - Hotkeys: `Ctrl/Cmd + Plus` (increase), `Ctrl/Cmd + Minus` (decrease)

2. **Contrast Inversion**
   - Inverts all colors while maintaining hue relationships
   - Useful for users with light sensitivity

3. **High Contrast Mode**
   - Forces black text on white backgrounds
   - WCAG AAA contrast ratios enforced

4. **Dyslexia-Friendly Font**
   - Switches to OpenDyslexic font family
   - Improved letter spacing and weight

5. **Underline Links**
   - Forces underline on all link elements
   - Makes links more visually distinct

6. **Pause Animations**
   - Stops all CSS animations and transitions
   - Prevents motion-triggered discomfort

7. **Reading Mode**
   - Hides header, footer, navigation, and sidebars
   - Focuses on main content only
   - Max-width: 700px for optimal reading

### Widget Integration

The widget is automatically injected in the tenant layout:

```jsx
import A11yWidget from "../accessibility/widget";

export default function TenantLayout({ children }) {
  return (
    <>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <A11yWidget />
    </>
  );
}
```

### Settings Persistence

All widget settings are saved to `localStorage` and persist across sessions:

```javascript
localStorage.setItem("a11y-settings", JSON.stringify(settings));
```

---

## Keyboard Navigation

### Skip-to-Content Link

A skip link is automatically injected at the start of every page:

- **Visible on focus** only (off-screen by default)
- **Target**: `#main-content`
- **Keyboard**: Tab to access, Enter to activate

### Focus Enhancements

- **Focus-visible** polyfill ensures visible focus rings
- **2px solid blue** outline with 2px offset
- Applies to: buttons, links, inputs, textareas, selects

### Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Increase font size | `Ctrl/Cmd + Plus` |
| Decrease font size | `Ctrl/Cmd + Minus` |
| Skip to main content | `Tab` (first tab) |
| Close modal/drawer | `Escape` |
| Navigate menu items | `Arrow Up/Down` |
| Activate button | `Enter` or `Space` |

---

## ARIA Roles and Attributes

### Navigation

**Header Navigation:**
```jsx
<nav role="navigation" aria-label="Main navigation">
  <ul role="menubar">
    <li role="none">
      <a href="/" role="menuitem">Home</a>
    </li>
    <li role="none">
      <button 
        role="menuitem" 
        aria-haspopup="true" 
        aria-expanded="false"
      >
        About
      </button>
    </li>
  </ul>
</nav>
```

**Mobile Navigation:**
```jsx
<div 
  role="dialog" 
  aria-modal="true" 
  aria-labelledby="mobile-nav-title"
>
  <h2 id="mobile-nav-title">Menu</h2>
  {/* Navigation items */}
</div>
```

**Footer Navigation:**
```jsx
<footer role="contentinfo">
  <nav aria-label="Footer navigation">
    {/* Links */}
  </nav>
</footer>
```

### Blocks

All blocks use semantic HTML with proper ARIA roles:

**Hero Block:**
```jsx
<section aria-labelledby="hero-heading">
  <h1 id="hero-heading">Welcome to Our School</h1>
  <p>Subheading text</p>
  <a href="/about" role="button">Learn More</a>
</section>
```

**Contact Form:**
```jsx
<form aria-labelledby="contact-form-title">
  <h2 id="contact-form-title">Contact Us</h2>
  <label for="name">Name <span aria-label="required">*</span></label>
  <input 
    id="name" 
    type="text" 
    required 
    aria-required="true"
    aria-invalid="false"
  />
</form>
```

**Gallery:**
```jsx
<div role="group" aria-labelledby="gallery-title">
  <h2 id="gallery-title">Photo Gallery</h2>
  <ul role="list">
    <li>
      <img src="..." alt="Students in science lab conducting experiments" />
    </li>
  </ul>
</div>
```

---

## Heading Hierarchy Enforcement

### Rules

1. **One H1 Per Page**: Every page MUST have exactly one `<h1>` element
2. **Sequential Order**: Headings must follow sequential order (H1 → H2 → H3)
3. **No Skipping**: Cannot skip levels (e.g., H1 → H3)

### Correct Hierarchy

```html
<h1>Welcome to Lincoln High School</h1>
  <h2>About Us</h2>
    <h3>Our Mission</h3>
    <h3>Our History</h3>
  <h2>Academics</h2>
    <h3>Programs</h3>
      <h4>STEM Track</h4>
      <h4>Arts Track</h4>
```

### Incorrect Hierarchy

```html
<!-- WRONG: Multiple H1s -->
<h1>Welcome</h1>
<h1>About Us</h1>

<!-- WRONG: Skipped level -->
<h1>Welcome</h1>
<h3>Our Mission</h3>

<!-- WRONG: No H1 -->
<h2>Welcome</h2>
<h3>About</h3>
```

### Editor Validation

The GrapesJS editor automatically scans for heading violations:

- **Error**: Multiple H1s or no H1
- **Warning**: Skipped heading levels
- **Suggestion**: Correct heading to use

---

## Alt Text Requirements

### Image Alt Text

**Required for ALL images** unless marked decorative.

**Media Collection Schema:**
```javascript
{
  alt: {
    type: "text",
    required: true,
    label: "Alt Text"
  },
  decorative: {
    type: "checkbox",
    label: "Decorative Image",
    defaultValue: false
  }
}
```

**Rendering Logic:**
```jsx
function ImageBlock({ image }) {
  const alt = image.decorative ? "" : image.alt;
  const role = image.decorative ? "presentation" : undefined;
  return <img src={image.url} alt={alt} role={role} />;
}
```

### Alt Text Best Practices

**Good Alt Text:**
- ✅ "Students conducting chemistry experiment in lab"
- ✅ "School building exterior with brick facade and main entrance"
- ✅ "Principal Dr. Jane Smith speaking at graduation ceremony"

**Bad Alt Text:**
- ❌ "image1.jpg"
- ❌ "photo"
- ❌ "school"

**Decorative Images:**
- Background patterns
- Dividers
- Purely aesthetic elements
- Mark as `decorative: true` → renders as `alt=""`

---

## Contrast Requirements

### WCAG AA Standards (Default)

- **Normal Text**: 4.5:1 minimum contrast ratio
- **Large Text** (18px+ or 14px+ bold): 3:1 minimum contrast ratio
- **UI Components**: 3:1 minimum contrast ratio

### WCAG AAA Standards (Optional)

Enable in Theme settings with `aaaCompliant: true`:

- **Normal Text**: 7:1 minimum contrast ratio
- **Large Text**: 4.5:1 minimum contrast ratio
- **UI Components**: 4.5:1 minimum contrast ratio

### Contrast Checking

**Automatic Theme Validation:**
```javascript
import { checkThemeContrast } from "@/shared/utils/a11y/contrast";

const result = checkThemeContrast(theme);
if (!result.valid) {
  console.error("Contrast issues:", result.issues);
}
```

**Example Issues:**
```
- Text on background contrast is 3.2:1 (needs 4.5:1 minimum)
- Primary on background contrast is 2.8:1 (needs 3:1 minimum for large text)
```

**Auto-Fix Low Contrast:**
```javascript
import { autoFixContrast } from "@/shared/utils/a11y/contrast";

const fixedColor = autoFixContrast(
  "#777777",  // Original text color
  "#FFFFFF",  // Background color
  "AA",       // Target level
  false       // Is large text?
);
// Returns: "#000000" (black) if original fails AA contrast
```

### Theme Contrast Rules

**Enforced Pairings:**
1. `text` on `background`: 4.5:1 minimum
2. `text` on `surface`: 4.5:1 minimum
3. `primary` on `background`: 3:1 minimum (large text)
4. `secondary` on `background`: 3:1 minimum (large text)

---

## Editor Accessibility Scanning

### GrapesJS Accessibility Panel

The editor includes a comprehensive A11y scanner:

**Access**: Click the "Universal Access" icon in the toolbar

**Scans Performed:**
1. Missing alt text on images
2. Heading hierarchy violations
3. Low contrast text/background combinations
4. Empty links (no href or text)
5. Form inputs without labels

### Issue Types

**Error (Red):**
- Missing alt text on non-decorative images
- Multiple H1 headings
- No H1 heading on page
- Contrast ratio below WCAG AA threshold
- Form inputs without accessible labels
- Links with no accessible text

**Warning (Yellow):**
- Heading hierarchy skip (e.g., H1 → H3)
- Empty alt text on image not marked decorative
- Link with no valid destination (href="#")

### Scan Results Panel

**Header:**
- Total errors count
- Total warnings count

**Issue Item:**
- Icon (! for error, ⚠ for warning)
- Issue message
- Suggestion for fixing
- Issue type (alt-text, heading, contrast, link, label)

**Interactions:**
- **Hover**: Highlights offending element on canvas
- **Click**: Scrolls element into view

### Visual Highlighting

Issues are highlighted on the canvas:

- **Error**: Red dashed border with red badge
- **Warning**: Orange dashed border with orange badge
- **Badge**: Contains "!" (error) or "⚠" (warning)

---

## QA Automated Testing

### Test Suite: `qa/a11y/axe-tests.spec.ts`

Uses Axe-Core with Playwright for comprehensive A11y testing.

**Test Categories:**

1. **Default Pages**: Home, About, Contact, News, Events, Staff
2. **Navigation**: Header, Footer, Mobile Nav
3. **Contrast**: All text elements
4. **Headings**: Hierarchy and H1 count
5. **Images**: Alt text presence
6. **Forms**: Labels and accessibility
7. **Keyboard**: Tab order and focus

**Run Tests:**
```bash
npm run test:a11y
```

**CI/CD Integration:**
```yaml
- name: Run A11y Tests
  run: npm run test:a11y
```

**Expected Results:**
- ✅ 0 critical violations
- ✅ 0 serious violations
- ✅ All contrast tests pass
- ✅ Heading hierarchy valid
- ✅ Alt text present on all images

---

## Best Practices for Schools

### Content Editors

1. **Always add descriptive alt text** to images (not "image1.jpg")
2. **Use heading hierarchy** correctly (H1 → H2 → H3)
3. **Check contrast** using the editor scanner before publishing
4. **Test keyboard navigation** by tabbing through your page
5. **Provide text alternatives** for video and audio content

### Developers

1. **Use semantic HTML** (`<nav>`, `<main>`, `<article>`, `<section>`)
2. **Include ARIA labels** on all interactive elements
3. **Ensure focus visibility** with clear outlines
4. **Test with screen readers** (NVDA, JAWS, VoiceOver)
5. **Validate with axe DevTools** browser extension

### Designers

1. **Use sufficient contrast** (4.5:1 minimum for normal text)
2. **Don't rely on color alone** to convey information
3. **Ensure clickable areas** are at least 44×44px
4. **Provide visible focus indicators** for all interactive elements
5. **Design for keyboard navigation** (no mouse-only interactions)

---

## Screen Reader Behavior

### NVDA/JAWS (Windows)

**Navigation:**
- `H`: Jump to next heading
- `1-6`: Jump to heading by level
- `F`: Jump to next form field
- `L`: Jump to next list
- `D`: Jump to next landmark

**Forms:**
- Reads label before input
- Announces required fields
- Announces validation errors

### VoiceOver (macOS/iOS)

**Navigation:**
- `VO + Command + H`: Next heading
- `VO + Command + L`: Next link
- `VO + Command + J`: Next form control

**Rotor:**
- `VO + U`: Open rotor
- Arrow keys: Navigate by headings, links, form controls

### Mobile Screen Readers

**TalkBack (Android):**
- Swipe right: Next element
- Swipe left: Previous element
- Double-tap: Activate

**VoiceOver (iOS):**
- Swipe right: Next element
- Swipe left: Previous element
- Double-tap: Activate

---

## Running A11y Scans

### In the Editor

1. Open page in GrapesJS editor
2. Click "Universal Access" icon in toolbar
3. Review errors and warnings
4. Hover over issues to see highlights on canvas
5. Click issue to scroll to element
6. Fix issues and re-scan

### In QA

```bash
# Run all accessibility tests
npm run test:a11y

# Run specific test file
npx playwright test qa/a11y/axe-tests.spec.ts

# Run with UI mode
npx playwright test --ui

# Generate HTML report
npx playwright show-report
```

### Browser DevTools

**axe DevTools Extension:**
1. Install extension for Chrome/Firefox
2. Open DevTools → axe tab
3. Click "Scan ALL of my page"
4. Review violations by severity
5. Click violation for remediation guidance

---

## Automatic Contrast Checking

### Theme Validation on Save

When a theme is saved, contrast is automatically validated:

```javascript
import { checkThemeContrast } from "@/shared/utils/a11y/contrast";

// In theme save hook
hooks: {
  beforeChange: [
    async ({ data }) => {
      const result = checkThemeContrast(data);
      if (!result.valid) {
        throw new Error(`Contrast issues: ${result.issues.join(", ")}`);
      }
    }
  ]
}
```

### Runtime Contrast Adjustment

Frontend automatically adjusts text color if contrast is insufficient:

```javascript
import { autoFixContrast, meetsWCAG_AA } from "@/accessibility/contrast";

function TextComponent({ color, backgroundColor }) {
  const adjustedColor = meetsWCAG_AA(color, backgroundColor)
    ? color
    : autoFixContrast(color, backgroundColor);

  return <p style={{ color: adjustedColor }}>{children}</p>;
}
```

---

## Accessibility Utilities Location

All accessibility helpers are organized in `shared/utils/a11y/`:

```
shared/utils/a11y/
├── contrast.ts       # WCAG contrast checking and auto-fix
├── aria.ts           # ARIA attribute helpers
├── keyboard.ts       # Skip links and keyboard navigation
└── focus.ts          # Focus trap for modals/drawers
```

**Import Examples:**

```javascript
// Contrast utilities
import { getContrastRatio, meetsWCAG_AA } from "@/shared/utils/a11y/contrast";

// ARIA utilities
import { getNavigationAriaProps, getButtonAriaProps } from "@/shared/utils/a11y/aria";

// Keyboard utilities
import { injectSkipLink, KeyboardHandlers } from "@/shared/utils/a11y/keyboard";

// Focus utilities
import { FocusTrap } from "@/shared/utils/a11y/focus";
```

---

## Summary

The School CMS Accessibility Framework provides:

✅ **Global A11y Widget** with 7 customization features  
✅ **Keyboard Navigation** with skip links and focus enhancements  
✅ **ARIA Support** for navigation, blocks, and forms  
✅ **Heading Hierarchy** enforcement (one H1 per page)  
✅ **Required Alt Text** with decorative image support  
✅ **WCAG AA/AAA** contrast checking and auto-fix  
✅ **Editor Scanning** with visual issue highlighting  
✅ **Automated QA Tests** using Axe-Core and Playwright  
✅ **Screen Reader** compatibility (NVDA, JAWS, VoiceOver, TalkBack)  

**Golden Rule**: Accessibility is not optional. Every feature, block, and page must meet WCAG 2.1 Level AA standards before deployment.
