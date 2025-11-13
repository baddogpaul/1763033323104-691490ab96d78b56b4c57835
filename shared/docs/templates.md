# Template System Documentation

## Overview

The Template System allows schools to create, share, and apply predefined page layouts and block presets. It supports two tiers of templates:

1. **Global Templates**: Master templates created by Bad Dog (platform administrators)
2. **School Templates**: Custom templates created by individual schools

## Architecture

### Data Models

**Templates Collection:**
```typescript
{
  school: Relationship<School> | null,
  name: string,
  description: string,
  type: "page" | "block",
  previewImage: Relationship<Media>,
  content: JSON,
  tags: Array<{ tag: string }>,
  category: "home" | "about" | "contact" | "events" | "news" | "hero" | "features" | "cta" | "other",
  isGlobal: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Template Types:**
- **Page Template**: Complete page layout with multiple blocks
- **Block Preset**: Single block configuration for quick insertion

### Access Control

**Read Access:**
- Global templates (school = null): Available to all schools
- School templates: Only visible to the owning school

**Create/Update/Delete Access:**
- Tenant-scoped: Users can only manage templates for their school
- Global templates: Only platform admins can create/modify

## Using Templates

### Applying Page Templates

**Admin Dashboard:**
1. Navigate to Templates page
2. Browse available page templates
3. Click "Apply" on desired template
4. Select target page
5. Confirm replacement (warns about overwriting existing content)

**GrapesJS Editor:**
1. Click "Apply Template" button in toolbar
2. Browse template library
3. Select template
4. Page blocks are replaced with template content

**API:**
```javascript
POST /pages/:pageId/applyTemplate
Body: { templateId: "template_id" }
```

### Using Block Presets

**GrapesJS Editor:**
1. Open block preset picker in sidebar
2. Filter by category (Hero, Features, CTA, etc.)
3. Drag preset into canvas
4. Block is inserted with predefined configuration

**Admin Dashboard:**
1. Templates page → Block Presets tab
2. Click "Insert" on desired block
3. Block added to page in editor context

## Creating Templates

### Save Page as Template

**Admin Dashboard:**
1. Open page in editor
2. Click "Save as Template" button
3. Fill in template details:
  - Name
  - Description
  - Tags
  - Category
4. Choose template type (Page/Block)
5. Optional: Upload preview image
6. Save

**GrapesJS Editor:**
1. Design your page/block
2. Click "Save as Template" in toolbar
3. Enter template metadata
4. Template saved to school library

**API:**
```javascript
POST /pages/:pageId/saveAsTemplate
Body: {
  name: "My Template",
  description: "Custom home page layout",
  schoolId: "school_id",
  tags: ["home", "modern"],
  category: "home"
}
```

### Manual Template Creation

**PayloadCMS Admin:**
1. Navigate to Templates collection
2. Click "Create New"
3. Fill in all fields:
  - School (leave empty for global)
  - Name
  - Description
  - Type (page/block)
  - Content (JSON blocks)
  - Tags
  - Category
  - Preview image
4. Save template

**Content Field Format:**

Page Template:
```json
[
  {
    "blockType": "hero",
    "heading": "Welcome to Our School",
    "subheading": "Excellence in Education",
    "ctaText": "Learn More",
    "ctaLink": "/about"
  },
  {
    "blockType": "featureGrid",
    "items": [
      {
        "title": "Feature 1",
        "description": "Description here"
      }
    ]
  }
]
```

Block Preset:
```json
{
  "blockType": "hero",
  "heading": "Default Heading",
  "subheading": "Default Subheading",
  "backgroundImage": "https://images.unsplash.com/photo-..."
}
```

## Global vs School Templates

### Global Templates

**Purpose:**
- Curated by Bad Dog platform team
- Professional, tested layouts
- Best practices implementation
- Available to all schools

**Creation:**
- Only platform admins
- Set `school` field to `null`
- Mark `isGlobal` as `true`

**Use Cases:**
- Standard page types (Home, About, Contact)
- Common block patterns
- Onboarding templates for new schools

### School Templates

**Purpose:**
- Custom layouts specific to school brand
- Reusable patterns within school
- Team collaboration on designs

**Creation:**
- Any school staff member
- Set `school` field to school ID
- `isGlobal` automatically `false`

**Use Cases:**
- School-specific page layouts
- Branded block presets
- Department page templates

## Template Categories

**Page Templates:**
- `home`: Home page layouts
- `about`: About us page designs
- `contact`: Contact page variations
- `events`: Events listing pages
- `news`: News/blog layouts
- `other`: Miscellaneous pages

**Block Presets:**
- `hero`: Hero section variations
- `features`: Feature grid patterns
- `cta`: Call-to-action blocks
- `other`: General blocks

## Onboarding Integration

### Template Selection During Onboarding

When creating a new school, optionally select a starting template:

```javascript
POST /api/onboard-school
Body: {
  schoolName: "Example School",
  schoolSlug: "example-school",
  schoolDomain: "example.edu",
  adminEmail: "admin@example.edu",
  adminName: "John Doe",
  adminPassword: "securepassword",
  templateId: "global_template_id" // Optional
}
```

**Flow:**
1. School created
2. Default pages created (Home, About, Contact)
3. If `templateId` provided:
  - Template content applied to Home page
  - Other pages remain empty for customization

**Default Templates:**
Bad Dog provides starter templates:
- "Basic School Homepage"
- "Modern School Homepage"
- "Traditional School Homepage"

## API Endpoints

### Get Templates
```
GET /templates?schoolId={id}&type={page|block}&category={category}
Response: { docs: Template[] }
```

### Get Single Template
```
GET /templates/:id
Response: Template
```

### Create Template
```
POST /templates
Body: {
  schoolId: "school_id",
  name: "Template Name",
  description: "Description",
  type: "page",
  content: {},
  tags: ["tag1", "tag2"],
  category: "home"
}
Response: Template
```

### Delete Template
```
DELETE /templates/:id?schoolId={id}
Response: { message: "Template deleted successfully" }
```

### Apply Template to Page
```
POST /pages/:id/applyTemplate
Body: { templateId: "template_id" }
Response: { message: "Template applied successfully" }
```

### Save Page as Template
```
POST /pages/:id/saveAsTemplate
Body: {
  name: "Template Name",
  description: "Description",
  schoolId: "school_id",
  tags: ["tag1"],
  category: "home"
}
Response: Template
```

## Block Schema Compatibility

Templates must use valid block schemas defined in the system:

**Available Block Types:**
- `hero`: Hero sections
- `text`: Text content blocks
- `gallery`: Image galleries
- `featureGrid`: Feature grids
- `split`: Split layout blocks
- `ctaBanner`: Call-to-action banners
- `staffList`: Staff directory
- `newsList`: News listings
- `eventsList`: Events calendar
- `contactSection`: Contact information

**Schema Validation:**
- Templates are validated on save
- Invalid block types are rejected
- Missing required fields cause errors

## Theme Preservation

When applying templates:
- Block content is replaced
- School theme settings are preserved
- Colors, fonts, and branding remain unchanged
- Only structure and content change

**Example:**
A template with a blue hero can be applied, but the school's green theme colors will override the blue.

## Best Practices

### Creating Effective Templates

**Page Templates:**
1. Include 4-6 blocks for complete layouts
2. Use diverse block types (hero, features, CTA, contact)
3. Provide placeholder content that's easy to customize
4. Test responsiveness across devices
5. Add descriptive names and detailed descriptions
6. Upload high-quality preview images

**Block Presets:**
1. Configure all fields with sensible defaults
2. Use placeholder images from Unsplash/Pexels
3. Include sample text that demonstrates purpose
4. Test alignment and spacing
5. Ensure theme compatibility

### Organizing Templates

**Tagging Strategy:**
- Use 3-5 tags per template
- Include: style (modern/traditional), color scheme, purpose
- Example: ["modern", "blue", "hero", "image-left"]

**Categorization:**
- Choose the most specific category
- Use "other" sparingly
- Consistency across similar templates

**Naming Conventions:**
- Descriptive, not generic: "Hero - Image Left with Dark Overlay" vs "Hero 1"
- Include key features in name
- Avoid version numbers in names (use description)

### Managing Template Libraries

**Global Template Curation:**
- Quality over quantity
- Test thoroughly before publishing
- Maintain variety in styles
- Update regularly with modern designs

**School Template Management:**
- Archive unused templates
- Document template purposes
- Share with team members
- Version control through descriptions

## Layout Consistency

Templates help maintain visual consistency:

**Benefits:**
1. **Brand Alignment**: Ensure all pages match school brand
2. **Faster Development**: Skip repetitive layout work
3. **Quality Assurance**: Use tested, optimized layouts
4. **Team Collaboration**: Share design patterns

**Consistency Guidelines:**
- Use templates as starting points, customize as needed
- Maintain spacing rhythm across pages
- Follow color palette restrictions
- Keep typography hierarchy consistent

## Troubleshooting

### Template Not Appearing

**Check:**
- Template type matches use case (page vs block)
- School ID is correct
- Global templates have school field = null
- Permissions allow viewing

### Apply Template Fails

**Common Issues:**
- Invalid block schema in template
- Template type mismatch (applying block template to page)
- Missing required fields in block content
- JSON parsing errors

**Solutions:**
- Validate template content before saving
- Use only supported block types
- Check API error messages for specifics

### Template Preview Not Showing

**Causes:**
- Preview image not uploaded
- Image URL broken
- Media file deleted

**Fix:**
- Re-upload preview image
- Use placeholder if preview unavailable

## Future Enhancements

**Planned Features:**
1. Template marketplace (schools can share templates)
2. Template versioning (track changes over time)
3. Template analytics (usage stats)
4. AI-powered template suggestions
5. Bulk template operations
6. Template import/export (JSON files)

## Support

For template-related issues:
1. Check template compatibility with current block schemas
2. Verify access permissions
3. Review API error messages
4. Contact platform support for global template requests

## Summary

The Template System streamlines page creation with:
- Dual-tier architecture (global + school)
- Page templates and block presets
- Seamless editor integration
- Theme-preserving application
- Flexible customization options

Templates maintain design consistency while accelerating content creation across the multi-tenant platform.
