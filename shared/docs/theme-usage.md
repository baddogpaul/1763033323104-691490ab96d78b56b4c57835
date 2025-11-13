# 🎨 THEME USAGE GUIDE

## OVERVIEW

This guide explains how to use themes in your components across the multi-tenant CMS platform.

## ACCESSING THEME VALUES

Themes are applied via CSS custom properties, making them accessible from any component.

### In React Components

Use the `style` prop or `className` with Tailwind to access theme values:

```jsx
// Direct style access
<button
  style={{
    backgroundColor: "var(--color-primary)",
    color: "white",
    borderRadius: "var(--radius-medium)",
    padding: "var(--spacing-sm) var(--spacing-md)",
  }}
>
  Click Me
</button>

// With Tailwind (after configuration)
<button className="bg-primary text-white rounded-md px-md py-sm">
  Click Me
</button>
```

### In CSS Files

Reference theme variables directly:

```css
.hero-section {
  background-color: var(--color-primary);
  padding: var(--spacing-xl);
  border-radius: var(--radius-large);
}

.card {
  background-color: var(--color-surface);
  padding: var(--spacing-lg);
  border-radius: var(--radius-medium);
}

.heading {
  font-family: var(--font-heading);
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
}

.body-text {
  font-family: var(--font-body);
  color: var(--color-text);
  line-height: 1.6;
}
```

## THEME VARIABLE REFERENCE

### Colors

| Variable | Purpose | Default |
|----------|---------|---------|
| `--color-primary` | Main brand color | `#3b82f6` |
| `--color-secondary` | Supporting color | `#8b5cf6` |
| `--color-background` | Page background | `#ffffff` |
| `--color-surface` | Elevated surfaces | `#f9fafb` |
| `--color-text` | Primary text | `#1f2937` |

### Typography

| Variable | Purpose | Default |
|----------|---------|---------|
| `--font-heading` | Heading font | `Inter` |
| `--font-body` | Body text font | `Inter` |

### Border Radius

| Variable | Purpose | Default |
|----------|---------|---------|
| `--radius-small` | Small elements | `0.25rem` |
| `--radius-medium` | Standard elements | `0.5rem` |
| `--radius-large` | Large elements | `1rem` |

### Spacing

| Variable | Purpose | Default |
|----------|---------|---------|
| `--spacing-xs` | Extra small gap | `0.5rem` |
| `--spacing-sm` | Small gap | `1rem` |
| `--spacing-md` | Medium gap | `1.5rem` |
| `--spacing-lg` | Large gap | `2rem` |
| `--spacing-xl` | Extra large gap | `3rem` |

## COMMON PATTERNS

### Hero Section

```jsx
<section
  style={{
    backgroundColor: "var(--color-primary)",
    padding: "var(--spacing-xl)",
    borderRadius: "var(--radius-large)",
  }}
>
  <h1
    style={{
      fontFamily: "var(--font-heading)",
      color: "white",
      marginBottom: "var(--spacing-md)",
    }}
  >
    Welcome to Our School
  </h1>
  <p
    style={{
      fontFamily: "var(--font-body)",
      color: "white",
    }}
  >
    Discover excellence in education
  </p>
</section>
```

### Card Component

```jsx
<div
  style={{
    backgroundColor: "var(--color-surface)",
    padding: "var(--spacing-lg)",
    borderRadius: "var(--radius-medium)",
  }}
>
  <h3
    style={{
      fontFamily: "var(--font-heading)",
      color: "var(--color-text)",
      marginBottom: "var(--spacing-sm)",
    }}
  >
    Card Title
  </h3>
  <p
    style={{
      fontFamily: "var(--font-body)",
      color: "var(--color-text)",
    }}
  >
    Card content goes here
  </p>
</div>
```

### Button Component

```jsx
<button
  style={{
    backgroundColor: "var(--color-primary)",
    color: "white",
    fontFamily: "var(--font-body)",
    padding: "var(--spacing-sm) var(--spacing-md)",
    borderRadius: "var(--radius-small)",
    border: "none",
    cursor: "pointer",
  }}
>
  Click Me
</button>
```

## TAILWIND INTEGRATION

Configure Tailwind to use theme variables:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        text: "var(--color-text)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
      },
      borderRadius: {
        sm: "var(--radius-small)",
        md: "var(--radius-medium)",
        lg: "var(--radius-large)",
      },
      spacing: {
        xs: "var(--spacing-xs)",
        sm: "var(--spacing-sm)",
        md: "var(--spacing-md)",
        lg: "var(--spacing-lg)",
        xl: "var(--spacing-xl)",
      },
    },
  },
};
```

Then use Tailwind classes:

```jsx
<div className="bg-surface p-lg rounded-md">
  <h2 className="font-heading text-text mb-sm">Title</h2>
  <p className="font-body text-text">Content</p>
</div>
```

## BEST PRACTICES

### DO:
- ✅ Always use theme variables for colors, spacing, fonts, and radii
- ✅ Test components with multiple themes to ensure flexibility
- ✅ Maintain consistent spacing using the spacing scale
- ✅ Use semantic color names (primary, surface) not specific values

### DON'T:
- ❌ Hardcode colors, spacing, or fonts in components
- ❌ Mix theme variables with hardcoded values
- ❌ Create custom spacing values outside the scale
- ❌ Override theme variables in individual components

## DYNAMIC THEME SWITCHING

Components automatically adapt when theme changes:

```jsx
// Theme is applied at the root level
<ThemeProvider theme={schoolTheme}>
  <App />
</ThemeProvider>

// All child components automatically use theme variables
// No manual theme prop passing required
```

## CREATING THEME-AWARE COMPONENTS

```jsx
function ThemedCard({ title, content }) {
  return (
    <div
      style={{
        backgroundColor: "var(--color-surface)",
        padding: "var(--spacing-lg)",
        borderRadius: "var(--radius-medium)",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-heading)",
          color: "var(--color-text)",
          marginBottom: "var(--spacing-sm)",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-body)",
          color: "var(--color-text)",
        }}
      >
        {content}
      </p>
    </div>
  );
}
```

This component will automatically adapt to any theme without modification.

## TROUBLESHOOTING

### Theme not applying?
- Verify ThemeProvider wraps your component tree
- Check that theme object follows the correct structure
- Inspect CSS custom properties in browser dev tools

### Colors not showing?
- Ensure hex codes are valid (6 characters)
- Check contrast ratios for accessibility
- Verify CSS variable names are correct

### Spacing inconsistent?
- Use the spacing scale exclusively
- Avoid mixing rem, px, and em units
- Maintain consistent units across the theme
