# 🎨 THEME CUSTOMIZATION DOCUMENTATION

## Overview

Themes provide visual customization for each school while maintaining consistent functionality.

## Theme Structure

### Colors
- Primary: Main brand color
- Secondary: Supporting color
- Accent: Highlight color
- Background: Page background
- Text: Default text color

### Typography
- Heading Font: Font for headings
- Body Font: Font for body text

## Creating Themes

### 1. Access PayloadCMS
Navigate to Themes collection.

### 2. Configure Colors
Set hex color codes for each color slot.

### 3. Set Typography
Choose fonts for headings and body text.

### 4. Assign to School
Link theme to specific school or leave global.

## Theme Integration

### Backend
Themes are stored in the database and associated with schools.

### Frontend
Themes are applied through CSS variables in ThemeProvider component.

### Editor
Themes are previewed in GrapesJS through themeAdapter.

## CSS Variables

Themes generate CSS variables:
```css
--color-primary
--color-secondary
--color-accent
--color-background
--color-text
```

## Default Themes

The platform includes default themes that can be customized or used as-is.
