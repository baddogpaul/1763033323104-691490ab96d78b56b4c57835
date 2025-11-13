# 📦 BLOCK SYSTEM CONVENTIONS

## NAMING CONVENTIONS

### Block Names
- **Format**: PascalCase + "Block" suffix
- **Examples**: `HeroBlock`, `TextBlock`, `GalleryBlock`, `TestimonialBlock`
- **Invalid**: `hero_block`, `heroblock`, `Hero`

### File Names
- **Schema**: `schema.ts`
- **Editor**: `editor.ts`
- **Render**: `render.tsx`
- **Folder**: `/shared/blocks/{BlockName}/`

## THREE-PART CONTRACT

Every block MUST have exactly three files. No exceptions.

### 1. Schema File (`schema.ts`)

**Purpose**: Define PayloadCMS collection schema for the block

**Location**: `/shared/blocks/{BlockName}/schema.ts`

**Required Structure**:
```typescript
import { Block } from "payload/types";
import { BlockType } from "@shared/types/BlockTypes";

export const heroBlockSchema: Block = {
  slug: BlockType.HERO,
  labels: {
    singular: "Hero Block",
    plural: "Hero Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.HERO,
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
      name: "heading",
      type: "text",
      required: true,
      label: "Heading",
    },
    {
      name: "subheading",
      type: "text",
      label: "Subheading",
    },
    {
      name: "ctaText",
      type: "text",
      label: "CTA Button Text",
    },
    {
      name: "ctaLink",
      type: "text",
      label: "CTA Button Link",
    },
    {
      name: "backgroundImage",
      type: "upload",
      relationTo: "media",
      label: "Background Image",
    },
  ],
};
```

**Required Fields**:
- `blockType`: Must match `BlockTypes.ts` enum value
- `blockName`: Optional label for internal use
- All content fields specific to this block type

### 2. Editor File (`editor.ts`)

**Purpose**: Define GrapesJS block for the visual editor

**Location**: `/shared/blocks/{BlockName}/editor.ts`

**Required Structure**:
```typescript
import { BlockType } from "@shared/types/BlockTypes";

export default {
  id: BlockType.HERO,
  label: "Hero Section",
  category: "Sections",
  media: '<svg>...</svg>',
  content: {
    type: BlockType.HERO,
    tagName: "section",
    classes: ["hero-block"],
    components: [
      {
        tagName: "div",
        classes: ["hero-content"],
        components: [
          {
            type: "text",
            content: "Heading",
            classes: ["hero-heading"],
          },
          {
            type: "text",
            content: "Subheading",
            classes: ["hero-subheading"],
          },
          {
            tagName: "button",
            content: "Call to Action",
            classes: ["hero-cta"],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "text",
      name: "heading",
      label: "Heading",
      changeProp: 1,
    },
    {
      type: "text",
      name: "subheading",
      label: "Subheading",
      changeProp: 1,
    },
    {
      type: "text",
      name: "ctaText",
      label: "CTA Text",
      changeProp: 1,
    },
    {
      type: "text",
      name: "ctaLink",
      label: "CTA Link",
      changeProp: 1,
    },
    {
      type: "text",
      name: "backgroundImage",
      label: "Background Image URL",
      changeProp: 1,
    },
  ],
};
```

**Required Elements**:
- `id`: Must match `BlockTypes.ts` enum value
- `label`: Human-readable name
- `category`: Organization category
- `content`: Preview structure
- `traits`: Maps 1:1 with schema fields

**Trait Mapping Rule**: Every field in schema.ts (except blockType/blockName) must have a corresponding trait in editor.ts

### 3. Render File (`render.tsx`)

**Purpose**: Define React component for frontend rendering

**Location**: `/shared/blocks/{BlockName}/render.tsx`

**Required Structure**:
```typescript
import React from "react";
import { HeroBlock as HeroBlockType } from "@shared/types/BlockTypes";

interface HeroBlockProps {
  block: HeroBlockType;
  theme?: any;
}

export default function HeroBlock({ block, theme }: HeroBlockProps) {
  const { heading, subheading, ctaText, ctaLink, backgroundImage } = block;

  return (
    <section
      className="hero-block relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundColor: theme?.colors?.primary || "#1a1a1a",
      }}
    >
      <div className="hero-content text-center max-w-4xl mx-auto px-6">
        <h1 className="hero-heading text-5xl font-bold text-white mb-4">
          {heading}
        </h1>
        {subheading && (
          <p className="hero-subheading text-xl text-white/90 mb-8">
            {subheading}
          </p>
        )}
        {ctaText && (
          <a
            href={ctaLink || "#"}
            className="hero-cta inline-block px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
```

**Required Elements**:
- Default export function
- Props interface with typed `block` prop
- Use of all fields from schema
- Theme integration (optional but recommended)
- Production-ready styling

## REQUIRED SCHEMA FIELDS

Every block schema MUST include these base fields:

```typescript
{
  name: "blockType",
  type: "text",
  defaultValue: BlockType.YOUR_BLOCK,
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
}
```

## EDITOR TRAIT MAPPING

Traits must map directly to schema fields:

| Schema Field Type | Editor Trait Type |
|-------------------|-------------------|
| `text` | `text` |
| `textarea` | `textarea` |
| `richText` | Not editable in traits |
| `number` | `number` |
| `checkbox` | `checkbox` |
| `select` | `select` |
| `upload` | `text` (URL input) |

## BLOCKTYPE.TS REGISTRATION

After creating the three files, register the block type:

```typescript
// In shared/types/BlockTypes.ts

export enum BlockType {
  // ... existing types
  YOUR_BLOCK = "your_block", // ← Add this
}

export interface YourBlock extends BaseBlock {
  blockType: BlockType.YOUR_BLOCK;
  // ... your fields
}

export type Block = HeroBlock | TextBlock | GalleryBlock | YourBlock; // ← Add to union
```

## VALIDATION CHECKLIST

Before considering a block complete, verify:

- [ ] Three files exist: `schema.ts`, `editor.ts`, `render.tsx`
- [ ] File naming follows conventions
- [ ] Block type registered in `BlockTypes.ts`
- [ ] Schema includes `blockType` and `blockName` fields
- [ ] Editor traits map 1:1 with schema fields
- [ ] Render component uses TypeScript
- [ ] Render component accepts `block` and `theme` props
- [ ] All schema fields are rendered in component
- [ ] Block type enum value is consistent across all files
- [ ] No hardcoded values that should be configurable

## COMMON MISTAKES TO AVOID

### ❌ Missing Base Fields
```typescript
// WRONG - missing blockType field
export const schema: Block = {
  slug: "my-block",
  fields: [
    { name: "title", type: "text" }
  ]
};
```

### ❌ Trait Name Mismatch
```typescript
// WRONG - trait name doesn't match schema field
schema: { name: "heading", ... }
trait: { name: "title", ... } // ← Should be "heading"
```

### ❌ Incomplete Render
```typescript
// WRONG - not using all schema fields
export default function MyBlock({ block }) {
  const { title } = block;
  // Missing: description, image, etc.
  return <div>{title}</div>;
}
```

### ❌ Type Inconsistency
```typescript
// WRONG - different block type values
BlockTypes.ts: HERO = "hero"
schema.ts: defaultValue: "hero-block" // ← Should be "hero"
editor.ts: id: "Hero" // ← Should be "hero"
```

## TESTING WORKFLOW

1. **Backend Test**: Verify schema loads in PayloadCMS admin
2. **Editor Test**: Verify block appears in GrapesJS block manager
3. **Render Test**: Verify block renders on frontend with test data
4. **Integration Test**: Create page → add block → edit → save → view
