# 🎛️ EDITOR TRAIT SYSTEM DOCUMENTATION

## Overview

The Trait System is the critical bridge between GrapesJS editor controls and PayloadCMS schema fields. Traits define the UI controls in the editor sidebar that allow content editors to modify block properties visually.

## Core Principles

### The Three-Part Contract
Every block follows a strict contract ensuring consistency:

1. **Schema (`schema.ts`)**: PayloadCMS field definitions with validation
2. **Editor (`editor.ts`)**: GrapesJS traits mapping 1:1 to schema fields
3. **Render (`render.tsx`)**: React components consuming trait-controlled data

### 1:1 Mapping Rule
**CRITICAL**: Trait names MUST match schema field names exactly.

```javascript
// Schema field name
{ name: "headline", type: "text" }

// Editor trait name (MUST match)
{ name: "headline", type: "text" }

// Render component prop (MUST match)
const { headline } = block;
```

## Trait Types

### Text Trait
Single-line text input for short content.

**Schema:**
```javascript
{
  name: "headline",
  type: "text",
  required: true,
  label: "Headline"
}
```

**Editor:**
```javascript
{
  type: "text",
  name: "headline",
  label: "Headline",
  changeProp: 1
}
```

**Use Cases:** Titles, headings, button text, short labels

---

### Textarea Trait
Multi-line text input for longer content.

**Schema:**
```javascript
{
  name: "body",
  type: "textarea",
  required: true,
  label: "Body Text"
}
```

**Editor:**
```javascript
{
  type: "textarea",
  name: "body",
  label: "Body",
  changeProp: 1
}
```

**Use Cases:** Descriptions, paragraphs, addresses, long-form text

---

### Number Trait
Numeric input with min/max constraints.

**Schema:**
```javascript
{
  name: "limit",
  type: "number",
  required: true,
  defaultValue: 3,
  min: 1,
  max: 12,
  label: "Number of Items"
}
```

**Editor:**
```javascript
{
  type: "number",
  name: "limit",
  label: "Number of Items",
  min: 1,
  max: 12,
  changeProp: 1
}
```

**Use Cases:** Limits, counts, columns, quantities

---

### Select Trait
Dropdown selection from predefined options.

**Schema:**
```javascript
{
  name: "imagePosition",
  type: "select",
  defaultValue: "left",
  options: [
    { label: "Left", value: "left" },
    { label: "Right", value: "right" }
  ],
  label: "Image Position"
}
```

**Editor:**
```javascript
{
  type: "select",
  name: "imagePosition",
  label: "Image Position",
  options: [
    { value: "left", name: "Left" },
    { value: "right", name: "Right" }
  ],
  changeProp: 1
}
```

**CRITICAL**: Notice the difference:
- Schema: `{ label: "Left", value: "left" }`
- Editor: `{ value: "left", name: "Left" }` (name/value swapped)

**Use Cases:** Position toggles, layout modes, filter options

---

### Checkbox Trait
Boolean on/off toggle.

**Schema:**
```javascript
{
  name: "showExcerpt",
  type: "checkbox",
  defaultValue: true,
  label: "Show Excerpt"
}
```

**Editor:**
```javascript
{
  type: "checkbox",
  name: "showExcerpt",
  label: "Show Excerpt",
  changeProp: 1
}
```

**Use Cases:** Feature toggles, visibility controls, boolean flags

---

### Asset Picker Trait
Image/media upload selection.

**Schema:**
```javascript
{
  name: "backgroundImage",
  type: "upload",
  relationTo: "media",
  label: "Background Image"
}
```

**Editor (Simplified - JSON approach):**
```javascript
{
  type: "text",
  name: "backgroundImage",
  label: "Background Image URL",
  changeProp: 1
}
```

**Note**: Full asset picker UI requires custom GrapesJS trait implementation. For MVP, we use text input for image URLs.

**Use Cases:** Hero backgrounds, feature icons, staff photos, gallery images

---

### Repeater Field Trait
Array of items with nested fields (complex).

**Schema:**
```javascript
{
  name: "items",
  type: "array",
  required: true,
  minRows: 1,
  label: "Feature Items",
  fields: [
    { name: "icon", type: "upload", relationTo: "media" },
    { name: "title", type: "text", required: true },
    { name: "description", type: "textarea", required: true }
  ]
}
```

**Editor (JSON approach):**
```javascript
{
  type: "textarea",
  name: "items",
  label: "Items (JSON Format)",
  placeholder: '[{"title":"Feature 1","description":"Description 1"}]',
  changeProp: 1
}
```

**JSON Format Expected:**
```json
[
  {
    "icon": "https://example.com/icon1.png",
    "title": "Feature Title",
    "description": "Feature description text"
  },
  {
    "icon": "https://example.com/icon2.png",
    "title": "Another Feature",
    "description": "Another description"
  }
]
```

**Advanced Pattern (fieldName.items[index].subfield):**
When implementing custom repeater UI:
- `items.0.title` = First item title
- `items.0.description` = First item description
- `items.1.title` = Second item title
- etc.

**Use Cases:** Feature grids, staff lists, gallery items, testimonials

---

## Field Name Mapping Examples

### Hero Block
```javascript
// Schema → Editor → Render
heading → heading → block.heading
subheading → subheading → block.subheading
ctaText → ctaText → block.ctaText
ctaLink → ctaLink → block.ctaLink
backgroundImage → backgroundImage → block.backgroundImage
```

### Split Block
```javascript
// Schema → Editor → Render
image → image → block.image
headline → headline → block.headline
body → body → block.body
imagePosition → imagePosition → block.imagePosition
```

### FeatureGrid Block
```javascript
// Schema → Editor → Render
items → items → block.items (parsed JSON array)
```

---

## Trait Configuration Properties

### Required Properties
- `type`: Trait input type (text, textarea, number, select, checkbox)
- `name`: Field name (MUST match schema field name exactly)
- `label`: Human-readable label shown in editor sidebar

### Optional Properties
- `changeProp`: Set to `1` to trigger component re-render on change
- `placeholder`: Placeholder text for inputs
- `min/max`: Constraints for number inputs
- `options`: Array of choices for select inputs

---

## How Traits Control Rendering

### Data Flow
1. **Editor**: User modifies trait value in GrapesJS sidebar
2. **Component Update**: Trait change triggers component prop update
3. **Payload Sync**: Updated values are saved to PayloadCMS
4. **Frontend Render**: `render.tsx` receives updated block data
5. **Visual Update**: Component re-renders with new values

### Example Flow

**Step 1: User Changes Trait**
```
Editor Sidebar:
[Headline]: "Welcome to Our School" → "Discover Excellence"
```

**Step 2: Component Updated**
```javascript
// GrapesJS component now has:
component.get('headline') === "Discover Excellence"
```

**Step 3: Saved to Payload**
```javascript
{
  blockType: "hero",
  headline: "Discover Excellence",
  // ... other fields
}
```

**Step 4: Rendered on Frontend**
```jsx
function HeroBlock({ block }) {
  const { headline } = block; // "Discover Excellence"
  return <h1>{headline}</h1>;
}
```

---

## Repeater Field Patterns

### Simple Repeater (1 Level)
```javascript
// Schema
{
  name: "staff",
  type: "array",
  fields: [
    { name: "name", type: "text" },
    { name: "role", type: "text" }
  ]
}

// Editor (JSON input)
{
  type: "textarea",
  name: "staff",
  label: "Staff Members (JSON)"
}

// Render
staff.map((member) => (
  <div key={member.name}>
    <h4>{member.name}</h4>
    <p>{member.role}</p>
  </div>
))
```

### Complex Repeater (Nested)
```javascript
// Schema
{
  name: "items",
  type: "array",
  fields: [
    { name: "icon", type: "upload" },
    { name: "title", type: "text" },
    { name: "description", type: "textarea" }
  ]
}

// Editor (JSON input)
{
  type: "textarea",
  name: "items",
  label: "Items (JSON)"
}

// Render
items.map((item, index) => (
  <div key={index}>
    {item.icon && <img src={item.icon.url} />}
    <h3>{item.title}</h3>
    <p>{item.description}</p>
  </div>
))
```

---

## Validation & Sanitization

### Text Field Sanitization
```javascript
// Backend validation in schema
{
  name: "email",
  type: "text",
  validate: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) || "Invalid email format";
  }
}
```

### Link Sanitization
```javascript
// Ensure URLs are properly formatted
{
  name: "buttonLink",
  type: "text",
  validate: (value) => {
    if (!value) return true;
    try {
      new URL(value);
      return true;
    } catch {
      return "Invalid URL format";
    }
  }
}
```

### HTML Sanitization (mapEmbed)
```javascript
// For embedded HTML like Google Maps
{
  name: "mapEmbed",
  type: "textarea",
  admin: {
    description: "Paste Google Maps embed code here"
  }
}

// Render with dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{ __html: mapEmbed }} />
```

**Security Note**: Only allow trusted users to input HTML. Consider implementing sanitization library like DOMPurify for production.

---

## Block-Specific Trait Patterns

### Blocks with Select Traits
- **Split Block**: `imagePosition` (left/right)
- **Text Block**: `alignment` (left/center/right)
- **EventsList Block**: `dateRange` (upcoming/past/all)

### Blocks with Number Traits
- **Gallery Block**: `columns` (1-6)
- **NewsList Block**: `limit` (1-12)
- **EventsList Block**: `limit` (1-20)

### Blocks with Checkbox Traits
- **NewsList Block**: `showExcerpt` (true/false)

### Blocks with Repeater Traits
- **FeatureGrid Block**: `items[]` (icon, title, description)
- **StaffList Block**: `staff[]` (name, role, image)
- **Gallery Block**: `images[]` (image, caption, alt)

---

## Creating New Blocks with Traits

### Step-by-Step Process

1. **Define Schema Fields** (`schema.ts`)
   - Choose appropriate field types
   - Set required/optional flags
   - Define validation rules

2. **Create Matching Traits** (`editor.ts`)
   - Map each schema field to a trait
   - Use matching names (CRITICAL)
   - Choose appropriate trait types
   - Set min/max for numbers
   - Define options for selects

3. **Consume in Render** (`render.tsx`)
   - Destructure block props
   - Use exact field names from schema
   - Handle optional fields gracefully
   - Parse JSON for repeater fields

4. **Verify Type Alignment** (`BlockTypes.ts`)
   - Ensure TypeScript interface matches schema
   - Use correct types for all fields
   - Handle union types for selects

### Example: Creating a Testimonial Block

**1. Schema:**
```javascript
{
  name: "testimonials",
  type: "array",
  fields: [
    { name: "quote", type: "textarea", required: true },
    { name: "author", type: "text", required: true },
    { name: "role", type: "text" },
    { name: "avatar", type: "upload", relationTo: "media" }
  ]
}
```

**2. Editor Trait:**
```javascript
{
  type: "textarea",
  name: "testimonials",
  label: "Testimonials (JSON)",
  changeProp: 1
}
```

**3. Render Component:**
```jsx
function TestimonialBlock({ block }) {
  const { testimonials } = block;
  return (
    <div>
      {testimonials.map((testimonial, index) => (
        <div key={index}>
          <p>{testimonial.quote}</p>
          <h4>{testimonial.author}</h4>
          <p>{testimonial.role}</p>
          {testimonial.avatar && <img src={testimonial.avatar.url} />}
        </div>
      ))}
    </div>
  );
}
```

**4. TypeScript Type:**
```typescript
interface TestimonialBlock extends BaseBlock {
  blockType: BlockType.TESTIMONIAL;
  testimonials: Array<{
    quote: string;
    author: string;
    role?: string;
    avatar?: string | { url: string };
  }>;
}
```

---

## Trait System Best Practices

### Naming Consistency
- **Schema field**: `imagePosition`
- **Editor trait**: `imagePosition`
- **TypeScript type**: `imagePosition`
- **Render prop**: `block.imagePosition`

All four MUST match exactly.

### Default Values
Always provide sensible defaults:
- Numbers: `defaultValue: 3`
- Selects: `defaultValue: "left"`
- Checkboxes: `defaultValue: true`
- Text: `defaultValue: ""`

### User Experience
- Use clear, descriptive labels
- Provide helpful placeholders
- Set appropriate min/max constraints
- Show examples for JSON inputs

### Error Handling
- Validate JSON inputs in render
- Provide fallback values
- Log errors for debugging
- Never crash on invalid input

---

## Theme Token Integration

Traits control content, theme controls styling:

```jsx
// Traits provide content
const { headline, imagePosition } = block;

// Theme provides styling
const theme = useTheme();

return (
  <h1 style={{
    fontFamily: theme.fonts.heading,  // From theme
    color: theme.colors.primary,      // From theme
  }}>
    {headline}  {/* From trait */}
  </h1>
);
```

**Key Principle**: Traits = Content, Theme = Style

---

## Troubleshooting

### Trait Not Appearing
- Check trait name matches schema field name
- Verify `changeProp: 1` is set
- Ensure trait type is correct

### Value Not Updating
- Confirm component re-renders on change
- Check Payload sync is working
- Verify render component uses correct prop name

### Repeater Issues
- Validate JSON format
- Check array parsing logic
- Ensure nested field names match schema

### Select Not Working
- Verify options format: `{ value: "x", name: "X" }`
- Check defaultValue matches an option value
- Ensure render handles all possible values

---

## Future Enhancements

### Custom Trait Components
Implement advanced UI for complex fields:
- Visual repeater builder
- Asset picker with preview
- Rich text editor
- Color picker

### Conditional Traits
Show/hide traits based on other values:
```javascript
// Show "ctaLink" only if "ctaText" is filled
```

### Trait Groups
Organize related traits in collapsible sections:
```javascript
// "Content" group: headline, body
// "Style" group: alignment, spacing
// "Advanced" group: custom CSS
```

---

## Summary

The Trait System ensures:
1. ✅ Perfect 1:1 mapping between schema and editor
2. ✅ Type safety across all layers
3. ✅ Consistent data flow from editor to render
4. ✅ Clear separation of content (traits) vs style (theme)
5. ✅ Extensible pattern for future blocks

**Golden Rule**: If it's in the schema, it MUST be in the traits. If it's in the traits, it MUST be in the render.
