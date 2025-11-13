# 🎨 GLOBAL THEME SPECIFICATION

## OVERVIEW

This document defines the **Global Theme Specification** for the multi-tenant School CMS platform. All themes across all tenants must conform to this exact specification to ensure consistency, predictability, and maintainability.

## THEME OBJECT SHAPE

Every theme in the system follows this mandatory structure:

```typescript
{
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  radius: {
    small: string;
    medium: string;
    large: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}
```

## FIELD SPECIFICATIONS

### Colors

The `colors` object defines the visual palette for the entire tenant experience.

#### `primary` (string)
- **Purpose**: Main brand color used for primary CTAs, highlights, and key UI elements
- **Format**: Hex color code (e.g., `#3b82f6`)
- **Usage**: Buttons, links, active states, brand elements
- **Constraints**: Must have sufficient contrast against white (4.5:1 minimum for WCAG AA)
- **Default**: `#3b82f6` (Blue 500)

#### `secondary` (string)
- **Purpose**: Supporting brand color for accents and secondary UI elements
- **Format**: Hex color code (e.g., `#8b5cf6`)
- **Usage**: Secondary buttons, badges, decorative elements
- **Constraints**: Should complement primary color
- **Default**: `#8b5cf6` (Purple 500)

#### `background` (string)
- **Purpose**: Base background color for pages and main content areas
- **Format**: Hex color code (e.g., `#ffffff`)
- **Usage**: Page backgrounds, main content containers
- **Constraints**: Typically light colors for readability
- **Default**: `#ffffff` (White)

#### `surface` (string)
- **Purpose**: Elevated surface color for cards, modals, and layered content
- **Format**: Hex color code (e.g., `#f9fafb`)
- **Usage**: Cards, panels, modal backgrounds, elevated sections
- **Constraints**: Should contrast slightly with background
- **Default**: `#f9fafb` (Gray 50)

#### `text` (string)
- **Purpose**: Primary text color for body copy and headings
- **Format**: Hex color code (e.g., `#1f2937`)
- **Usage**: All text content, headings, paragraphs
- **Constraints**: Must have 4.5:1 contrast ratio against background (WCAG AA)
- **Default**: `#1f2937` (Gray 800)

### Fonts

The `fonts` object defines typography for the entire tenant.

#### `heading` (string)
- **Purpose**: Font family for all heading elements (h1-h6)
- **Format**: Font family name (e.g., `"Inter"`, `"Playfair Display"`)
- **Usage**: Page titles, section headings, card titles
- **Constraints**: Must be web-safe or loaded via Google Fonts
- **Default**: `"Inter"`
- **Examples**: `"Montserrat"`, `"Poppins"`, `"Roboto"`, `"Open Sans"`

#### `body` (string)
- **Purpose**: Font family for body text and UI elements
- **Format**: Font family name (e.g., `"Inter"`, `"Lato"`)
- **Usage**: Paragraphs, buttons, form fields, navigation
- **Constraints**: Must be highly readable at small sizes
- **Default**: `"Inter"`
- **Examples**: `"Source Sans Pro"`, `"Nunito"`, `"Raleway"`

### Radius

The `radius` object defines border-radius values for consistent rounded corners.

#### `small` (string)
- **Purpose**: Subtle rounding for small UI elements
- **Format**: CSS length unit (e.g., `"0.25rem"`, `"4px"`)
- **Usage**: Buttons, badges, small cards, form inputs
- **Default**: `"0.25rem"` (4px)

#### `medium` (string)
- **Purpose**: Standard rounding for most UI components
- **Format**: CSS length unit (e.g., `"0.5rem"`, `"8px"`)
- **Usage**: Cards, modals, larger buttons
- **Default**: `"0.5rem"` (8px)

#### `large` (string)
- **Purpose**: Pronounced rounding for prominent elements
- **Format**: CSS length unit (e.g., `"1rem"`, `"16px"`)
- **Usage**: Hero sections, feature cards, large containers
- **Default**: `"1rem"` (16px)

### Spacing

The `spacing` object defines consistent spacing scale for layout rhythm.

#### `xs` (string)
- **Purpose**: Extra-small spacing for tight layouts
- **Format**: CSS length unit (e.g., `"0.5rem"`, `"8px"`)
- **Usage**: Icon gaps, inline spacing, dense lists
- **Default**: `"0.5rem"` (8px)

#### `sm` (string)
- **Purpose**: Small spacing for compact sections
- **Format**: CSS length unit (e.g., `"1rem"`, `"16px"`)
- **Usage**: Card padding, button padding, form field spacing
- **Default**: `"1rem"` (16px)

#### `md` (string)
- **Purpose**: Medium spacing for standard section gaps
- **Format**: CSS length unit (e.g., `"1.5rem"`, `"24px"`)
- **Usage**: Content sections, component spacing
- **Default**: `"1.5rem"` (24px)

#### `lg` (string)
- **Purpose**: Large spacing for major section breaks
- **Format**: CSS length unit (e.g., `"2rem"`, `"32px"`)
- **Usage**: Section padding, hero sections, major layout gaps
- **Default**: `"2rem"` (32px)

#### `xl` (string)
- **Purpose**: Extra-large spacing for dramatic separation
- **Format**: CSS length unit (e.g., `"3rem"`, `"48px"`)
- **Usage**: Page sections, hero padding, full-page layouts
- **Default**: `"3rem"` (48px)

## DEFAULT THEME

The system provides a default theme that serves as the baseline:

```typescript
{
  name: "Default Theme",
  colors: {
    primary: "#3b82f6",
    secondary: "#8b5cf6",
    background: "#ffffff",
    surface: "#f9fafb",
    text: "#1f2937",
  },
  fonts: {
    heading: "Inter",
    body: "Inter",
  },
  radius: {
    small: "0.25rem",
    medium: "0.5rem",
    large: "1rem",
  },
  spacing: {
    xs: "0.5rem",
    sm: "1rem",
    md: "1.5rem",
    lg: "2rem",
    xl: "3rem",
  },
}
```

## IMPLEMENTATION REQUIREMENTS

### Backend (PayloadCMS)

Themes are stored in the `themes` collection with this structure:

```typescript
{
  slug: "themes",
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "colors",
      type: "group",
      fields: [
        { name: "primary", type: "text", required: true },
        { name: "secondary", type: "text", required: true },
        { name: "background", type: "text", required: true },
        { name: "surface", type: "text", required: true },
        { name: "text", type: "text", required: true },
      ],
    },
    {
      name: "fonts",
      type: "group",
      fields: [
        { name: "heading", type: "text", required: true },
        { name: "body", type: "text", required: true },
      ],
    },
    {
      name: "radius",
      type: "group",
      fields: [
        { name: "small", type: "text", required: true },
        { name: "medium", type: "text", required: true },
        { name: "large", type: "text", required: true },
      ],
    },
    {
      name: "spacing",
      type: "group",
      fields: [
        { name: "xs", type: "text", required: true },
        { name: "sm", type: "text", required: true },
        { name: "md", type: "text", required: true },
        { name: "lg", type: "text", required: true },
        { name: "xl", type: "text", required: true },
      ],
    },
  ],
}
```

### Frontend (Next.js)

Themes are applied via CSS custom properties:

```typescript
function ThemeProvider({ theme, children }) {
  return (
    <div
      style={{
        "--color-primary": theme.colors.primary,
        "--color-secondary": theme.colors.secondary,
        "--color-background": theme.colors.background,
        "--color-surface": theme.colors.surface,
        "--color-text": theme.colors.text,
        "--font-heading": theme.fonts.heading,
        "--font-body": theme.fonts.body,
        "--radius-small": theme.radius.small,
        "--radius-medium": theme.radius.medium,
        "--radius-large": theme.radius.large,
        "--spacing-xs": theme.spacing.xs,
        "--spacing-sm": theme.spacing.sm,
        "--spacing-md": theme.spacing.md,
        "--spacing-lg": theme.spacing.lg,
        "--spacing-xl": theme.spacing.xl,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
```

### CSS Usage

Components reference theme variables:

```css
.button-primary {
  background-color: var(--color-primary);
  color: white;
  border-radius: var(--radius-medium);
  padding: var(--spacing-sm) var(--spacing-md);
  font-family: var(--font-body);
}

.card {
  background-color: var(--color-surface);
  border-radius: var(--radius-large);
  padding: var(--spacing-lg);
}

.heading {
  font-family: var(--font-heading);
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
}
```

## VALIDATION RULES

### Required Fields
- All theme fields are **required** - no optional fields
- All color values must be valid hex codes
- All font values must be valid font family names
- All radius/spacing values must be valid CSS length units

### Format Validation
- **Colors**: Must match regex `^#[0-9A-Fa-f]{6}$`
- **Fonts**: Must be alphanumeric with spaces allowed
- **Radius**: Must be valid CSS units (rem, px, em)
- **Spacing**: Must be valid CSS units (rem, px, em)

### Accessibility Requirements
- `text` color must have 4.5:1 contrast against `background`
- `primary` color should have 3:1 contrast against `background` (for large text)
- Font sizes should support readability (minimum 16px for body)

## THEME INHERITANCE

- **Global Themes**: Available to all schools (school field is null)
- **School Themes**: Specific to one school (school field is set)
- **Default Fallback**: If no theme is assigned, use DEFAULT_THEME

## EXTENSIBILITY

The specification is designed to be extended in future versions:

```typescript
// Future extensions might include:
{
  shadows: {
    small: string;
    medium: string;
    large: string;
  },
  transitions: {
    fast: string;
    normal: string;
    slow: string;
  },
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
  }
}
```

However, the current specification is **frozen** and must be implemented exactly as defined.

## BEST PRACTICES

### Color Selection
- Choose primary color that represents school brand
- Ensure secondary complements primary
- Keep background light for readability
- Surface should be slightly darker/lighter than background
- Text must be dark enough for accessibility

### Typography
- Use web-safe fonts or Google Fonts
- Heading font can be decorative but readable
- Body font must prioritize readability
- Test at various sizes before committing

### Spacing Scale
- Maintain consistent rhythm across the site
- Use spacing scale consistently (don't mix random values)
- Larger sections use larger spacing values
- Tight UI elements use smaller spacing values

### Border Radius
- Small radius for subtle rounding (inputs, badges)
- Medium radius for standard components (buttons, cards)
- Large radius for prominent features (hero sections)
- Consider brand personality (modern vs traditional)

## MIGRATION PATH

Existing themes must migrate to this specification:

1. Map old color fields to new color fields
2. Add missing fields with default values
3. Validate all values against specification
4. Update CSS variable names if necessary
5. Test theme application across all blocks

## CONCLUSION

This Global Theme Specification ensures:
- **Consistency**: All themes follow the same structure
- **Predictability**: Developers know exactly what to expect
- **Maintainability**: Changes to theme system are centralized
- **Scalability**: New schools can easily customize their appearance
- **Accessibility**: Built-in constraints ensure readable, accessible designs

All implementations **must** conform to this specification without exception.
