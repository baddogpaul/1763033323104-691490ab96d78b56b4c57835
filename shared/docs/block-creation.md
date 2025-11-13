# 🧱 BLOCK CREATION GUIDE

## Overview
This guide provides a step-by-step process for creating new block types in the school CMS system.

## Prerequisites
- Understanding of TypeScript
- Familiarity with React
- Knowledge of PayloadCMS schemas
- GrapesJS basics

## Step-by-Step Process

### Step 1: Plan Your Block

Before coding, define:

**Content Fields**
- What data does this block need?
- Which fields are required vs optional?
- What are the data types?

**Visual Design**
- How will it look on the frontend?
- What customization options are needed?
- Mobile responsive considerations?

**Use Cases**
- Where will this block be used?
- What problem does it solve?
- Who will use it?

### Step 2: Add Block Type to BlockTypes.ts

Location: `/shared/types/BlockTypes.ts`

Add enum value:
```typescript
export enum BlockType {
  HERO = "hero",
  TEXT = "text",
  GALLERY = "gallery",
  TESTIMONIAL = "testimonial", // ← New block type
}
```

Add interface:
```typescript
export interface TestimonialBlock extends BaseBlock {
  blockType: BlockType.TESTIMONIAL;
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
  rating?: number;
}
```

Update union type:
```typescript
export type Block = 
  | HeroBlock 
  | TextBlock 
  | GalleryBlock 
  | TestimonialBlock; // ← Add to union
```

### Step 3: Create Block Folder

Create folder structure:
```
/shared/blocks/TestimonialBlock/
  ├── schema.ts
  ├── editor.ts
  └── render.tsx
```

### Step 4: Create Schema File

File: `/shared/blocks/TestimonialBlock/schema.ts`

```typescript
import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const testimonialBlockSchema: Block = {
  slug: BlockType.TESTIMONIAL,
  labels: {
    singular: "Testimonial Block",
    plural: "Testimonial Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.TESTIMONIAL,
      required: true,
      admin: {
        hidden: true,
      },
    },
    {
      name: "blockName",
      type: "text",
      label: "Block Name (Optional)",
      admin: {
        description: "Internal label for this block",
      },
    },
    {
      name: "quote",
      type: "textarea",
      required: true,
      label: "Testimonial Quote",
    },
    {
      name: "author",
      type: "text",
      required: true,
      label: "Author Name",
    },
    {
      name: "role",
      type: "text",
      label: "Author Role/Title",
    },
    {
      name: "avatar",
      type: "upload",
      relationTo: "media",
      label: "Author Avatar",
    },
    {
      name: "rating",
      type: "number",
      min: 1,
      max: 5,
      label: "Rating (1-5 stars)",
    },
  ],
};
```

### Step 5: Create Editor Definition

File: `/shared/blocks/TestimonialBlock/editor.ts`

```typescript
import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.TESTIMONIAL,
  label: "Testimonial",
  category: "Content",
  media: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/></svg>',
  content: {
    type: BlockType.TESTIMONIAL,
    tagName: "section",
    classes: ["testimonial-block"],
    components: [
      {
        tagName: "blockquote",
        classes: ["testimonial-quote"],
        components: [
          {
            type: "text",
            content: "This is an amazing product!",
          },
        ],
      },
      {
        tagName: "div",
        classes: ["testimonial-author"],
        components: [
          {
            tagName: "p",
            content: "John Doe",
            classes: ["author-name"],
          },
          {
            tagName: "p",
            content: "CEO, Company",
            classes: ["author-role"],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "textarea",
      name: "quote",
      label: "Quote",
      changeProp: 1,
    },
    {
      type: "text",
      name: "author",
      label: "Author Name",
      changeProp: 1,
    },
    {
      type: "text",
      name: "role",
      label: "Author Role",
      changeProp: 1,
    },
    {
      type: "text",
      name: "avatar",
      label: "Avatar URL",
      changeProp: 1,
    },
    {
      type: "number",
      name: "rating",
      label: "Rating",
      min: 1,
      max: 5,
      changeProp: 1,
    },
  ],
};
```

### Step 6: Create Render Component

File: `/shared/blocks/TestimonialBlock/render.tsx`

```typescript
import React from "react";
import { TestimonialBlock as TestimonialBlockType } from "../../types/BlockTypes";

interface TestimonialBlockProps {
  block: TestimonialBlockType;
  theme?: any;
}

export default function TestimonialBlock({ block, theme }: TestimonialBlockProps) {
  const { quote, author, role, avatar, rating } = block;

  return (
    <section 
      className="testimonial-block py-16 px-6"
      style={{ backgroundColor: theme?.colors?.background || "#f9fafb" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {rating && (
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          )}
          <blockquote className="testimonial-quote text-xl italic text-gray-700 mb-6">
            "{quote}"
          </blockquote>
          <div className="flex items-center gap-4">
            {avatar && (
              <img
                src={typeof avatar === "string" ? avatar : avatar?.url}
                alt={author}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              <p className="author-name font-semibold text-gray-900">{author}</p>
              {role && <p className="author-role text-sm text-gray-600">{role}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

### Step 7: Register in Backend

File: `/backend/src/blocks/registry.ts`

```typescript
import { testimonialBlockSchema } from "../../../shared/blocks/TestimonialBlock/schema";

export const blockRegistry = {
  hero: heroBlockSchema,
  text: textBlockSchema,
  gallery: galleryBlockSchema,
  testimonial: testimonialBlockSchema, // ← Add new block
};
```

### Step 8: Register in Editor

File: `/editor/src/editor.ts`

```typescript
import testimonialBlockEditor from "../../shared/blocks/TestimonialBlock/editor";

// ... existing code ...

editor.BlockManager.add(testimonialBlockEditor.id, testimonialBlockEditor);
```

### Step 9: Register in Frontend

File: `/frontend/components/BlockRenderer.tsx`

```typescript
import TestimonialBlock from "../../shared/blocks/TestimonialBlock/render";

const blockComponents = {
  [BlockType.HERO]: HeroBlock,
  [BlockType.TEXT]: TextBlock,
  [BlockType.GALLERY]: GalleryBlock,
  [BlockType.TESTIMONIAL]: TestimonialBlock, // ← Add new block
};
```

### Step 10: Test Your Block

**Backend Test**
1. Start backend server
2. Open PayloadCMS admin
3. Create/edit a page
4. Verify new block appears in block options
5. Add block and fill in fields
6. Save page

**Editor Test**
1. Start editor server
2. Open editor with page ID
3. Verify block in block manager
4. Drag block to canvas
5. Edit traits
6. Save changes

**Frontend Test**
1. Start frontend server
2. Visit page with new block
3. Verify block renders correctly
4. Test responsive behavior
5. Verify theme integration

## Testing Checklist

- [ ] Block type added to `BlockTypes.ts`
- [ ] Schema file created with all fields
- [ ] Editor definition created with matching traits
- [ ] Render component created with TypeScript
- [ ] Block registered in backend registry
- [ ] Block registered in editor
- [ ] Block registered in frontend renderer
- [ ] Backend test passed
- [ ] Editor test passed
- [ ] Frontend test passed
- [ ] Mobile responsive
- [ ] Theme colors applied
- [ ] No console errors
- [ ] Documentation updated

## Common Mistakes

### ❌ Mismatched Field Names
Schema field name must match editor trait name exactly

### ❌ Missing Block Type
Forgetting to add enum value to `BlockTypes.ts`

### ❌ Incorrect Import Paths
Using wrong relative paths for shared files

### ❌ Not Registering Everywhere
Missing registration in backend, editor, or frontend

### ❌ Hard-coded Values
Using fixed colors instead of theme values

## Tips for Success

1. **Start Simple**: Begin with basic fields, add complexity later
2. **Copy Existing Blocks**: Use similar blocks as templates
3. **Test Incrementally**: Test after each step, not at the end
4. **Use TypeScript**: Let type checking catch errors early
5. **Theme Integration**: Always support theme customization
6. **Mobile First**: Design for mobile, enhance for desktop
7. **Accessibility**: Include proper ARIA labels and semantic HTML
