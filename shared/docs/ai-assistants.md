# AI Assistants Documentation

## Overview

The AI Assistants subsystem provides powerful AI-driven content creation, optimization, and improvement tools for the school CMS platform. This system is provider-agnostic, supporting multiple AI backends (OpenAI, Anthropic, custom providers) and includes comprehensive safety filters, error handling, and premium feature gating.

## Architecture

### Provider-Agnostic Design

The AI system supports multiple providers through a unified interface:

- **OpenAI**: GPT-4 and GPT-3.5-turbo models
- **Anthropic**: Claude 3 models (Opus, Sonnet, Haiku)
- **Custom**: Any OpenAI-compatible API endpoint

Provider selection is configured via environment variable:
```bash
AI_PROVIDER=openai  # or "anthropic" or "custom"
```

### Core Components

**Backend Services:**
- `aiProvider.ts`: Provider abstraction layer
- `ai.ts` routes: REST API endpoints for AI features
- Utility functions: Validation, sanitization, schema checking

**Frontend Components:**
- AI Dashboard: Central hub for all AI tools
- Modals: User interfaces for each AI assistant
- Feature gates: Premium access control

**Editor Integration:**
- GrapesJS plugins for inline AI actions
- Context menu options for text improvement
- Block suggestion panels

## AI Assistants

### 1. AI Page Generator

**Purpose:**
Generate complete page layouts with AI-suggested content blocks based on page title, tone, and target audience.

**How It Works:**
1. User provides page title (e.g., "About Our School")
2. Selects tone (professional, friendly, formal, casual, enthusiastic)
3. Selects audience (parents, students, staff, general)
4. AI generates 3-6 blocks forming a cohesive page layout
5. Output is validated against block schema
6. User can preview and create the page

**API Endpoint:**
```javascript
POST /api/ai/generatePage
Body: {
  schoolId: "school_id",
  pageTitle: "About Our School",
  tone: "professional",
  audience: "parents"
}
Response: {
  blocks: [
    { blockType: "hero", heading: "...", subheading: "..." },
    { blockType: "featureGrid", items: [...] },
    { blockType: "ctaBanner", heading: "...", ctaText: "..." }
  ]
}
```

**Usage Guidelines:**
- Clear page titles yield better results
- Match tone to your school's brand voice
- Consider audience for appropriate language level
- Review and customize generated content
- AI provides structure; refine for authenticity

**Block Schema Validation:**
Generated blocks are automatically validated to ensure:
- Valid blockType from supported list
- Required fields present for each block type
- Proper data structures (arrays, objects)
- No malformed JSON or syntax errors

### 2. AI Block Writer (Text Rewriter)

**Purpose:**
Improve existing text content with AI-powered refinements while maintaining the original message and length.

**How It Works:**
1. User selects text block in editor
2. Chooses desired tone
3. AI rewrites content for clarity, engagement, and tone
4. User compares original vs improved version
5. Applies improved text or keeps original

**API Endpoint:**
```javascript
POST /api/ai/generateBlockCopy
Body: {
  schoolId: "school_id",
  blockId: "block_id",
  existingContent: "Our school has been teaching students since 1950.",
  tone: "enthusiastic"
}
Response: {
  improvedContent: "For over 70 years, our school has been inspiring students to reach their full potential!"
}
```

**Usage Guidelines:**
- Works best with 1-3 paragraph text blocks
- Maintains core message while improving clarity
- Tone selection significantly impacts output
- Always review AI suggestions before applying
- Use for headlines, descriptions, calls-to-action

**Editor Integration:**
- Right-click text block → "Rewrite with AI"
- Toolbar button: "AI Improve Text"
- Side panel: "AI Text Tools"

### 3. AI SEO Generator

**Purpose:**
Generate optimized meta titles and descriptions for better search engine rankings and click-through rates.

**How It Works:**
1. User provides page content (text or blocks)
2. Optionally includes school name and page title
3. AI analyzes content and generates:
   - Meta title (50-60 characters)
   - Meta description (150-160 characters)
4. Output follows SEO best practices
5. User applies to page metadata

**API Endpoint:**
```javascript
POST /api/ai/generateSEO
Body: {
  schoolId: "school_id",
  pageContent: "Welcome to Springfield Elementary...",
  schoolName: "Springfield Elementary",
  pageTitle: "About Us"
}
Response: {
  metaTitle: "About Springfield Elementary | Excellence in Education Since 1950",
  metaDescription: "Discover Springfield Elementary's commitment to academic excellence, innovative programs, and supportive community. Explore our campus and join our family today."
}
```

**Usage Guidelines:**
- Provide rich, descriptive page content
- Include school name for brand consistency
- Review character counts (title: 50-60, description: 150-160)
- Ensure metadata accurately represents page content
- Avoid keyword stuffing (AI already optimizes)

**SEO Best Practices Applied:**
- Character limits enforced
- Action-oriented language
- Include primary keywords naturally
- School name integration
- Clear value proposition

### 4. AI Alt Text Generator

**Purpose:**
Automatically generate WCAG 2.1 AA compliant alt text for images to improve accessibility.

**How It Works:**
1. User uploads image or selects existing media
2. Optionally provides context (page topic, image purpose)
3. AI analyzes image and context
4. Generates descriptive, concise alt text
5. Alt text stored with media file

**API Endpoint:**
```javascript
POST /api/ai/generateAltText
Body: {
  schoolId: "school_id",
  imageUrl: "https://example.com/students-in-classroom.jpg",
  context: "Homepage hero showing our learning environment"
}
Response: {
  altText: "Students collaborating on science project in modern classroom"
}
```

**Usage Guidelines:**
- Provide context for better accuracy
- Review generated alt text for appropriateness
- Edit if AI misinterprets image content
- Maximum 125 characters for optimal screen reader UX
- Describe content AND function when relevant

**WCAG Compliance:**
- Descriptive but concise (under 125 characters)
- No "image of" or "picture of" prefixes
- Conveys essential information
- Context-aware descriptions
- Meaningful for screen reader users

**Media Library Integration:**
- "Generate Alt Text" button in media upload
- Batch generation for multiple images
- Auto-suggest during upload flow

### 5. AI Summary Generator

**Purpose:**
Create concise 1-3 sentence summaries of long content for previews, excerpts, and introductions.

**How It Works:**
1. User selects long content block or page
2. Specifies desired summary length (1-3 sentences)
3. AI extracts key points and creates summary
4. Summary maintains original tone and message
5. User uses for meta descriptions, previews, etc.

**API Endpoint:**
```javascript
POST /api/ai/summarize
Body: {
  schoolId: "school_id",
  content: "Long article about school history...",
  maxSentences: 2
}
Response: {
  summary: "Springfield Elementary has served our community since 1950, providing exceptional education to thousands of students. Our commitment to academic excellence and innovative teaching methods continues to shape future leaders."
}
```

**Usage Guidelines:**
- Works best with 200+ word content
- 1 sentence: Quick preview
- 2-3 sentences: Full summary
- Use for blog post excerpts
- Great for newsletter previews

**Use Cases:**
- Blog post previews
- Event summaries
- Staff bio excerpts
- News article introductions
- Policy document overviews

### 6. AI Suggestion Engine (Block Suggestions)

**Purpose:**
Analyze current page structure and suggest relevant blocks to add for better page completeness.

**How It Works:**
1. AI analyzes current page blocks
2. Identifies gaps or opportunities
3. Suggests 3-5 relevant blocks to add
4. User reviews suggestions
5. One-click block insertion

**Suggested Block Types:**
Based on page analysis:
- Missing hero? → Suggest hero block
- No call-to-action? → Suggest CTA banner
- Limited visuals? → Suggest gallery or split block
- Lacking contact info? → Suggest contact section
- Need social proof? → Suggest testimonials

**Editor Integration:**
- Sidebar panel: "AI Suggestions"
- Analyzes on page load and after major changes
- Click suggestion to auto-insert block
- Smart positioning based on page flow

## Safety & Error Handling

### Input Validation

**Profanity Filter:**
- Scans all user input for inappropriate language
- Blocks requests containing profanity
- Uses configurable word list (expandable)
- Returns clear error message

**Input Sanitization:**
- Strips HTML tags from user input
- Limits input length (5000 characters max)
- Removes potentially malicious content
- Validates data types and structures

**Tone & Audience Validation:**
```javascript
Valid tones: professional, friendly, formal, casual, enthusiastic
Valid audiences: parents, students, staff, general
```

Any invalid values are rejected with clear error messages.

### Output Validation

**Block Schema Validation:**
Every AI-generated block is validated against defined schemas:
- Correct blockType
- Required fields present
- Proper data structures
- Valid JSON syntax

Invalid outputs are caught and rejected before reaching the user.

**JSON Parsing:**
- AI responses are cleaned of markdown formatting
- Parsed with error handling
- Validated for completeness
- Rejected if malformed

**Hallucination Guardrails:**
- System prompts constrain output format
- Validation ensures adherence to schemas
- Multiple validation layers prevent bad outputs
- Clear error messages when issues occur

### Error Handling

**User-Facing Errors:**
- Clear, actionable error messages
- No technical jargon or stack traces
- Suggestions for resolution
- Fallback options when possible

**Backend Error Logging:**
```javascript
console.error("AI Provider Error:", error.response?.data || error.message);
```
- Comprehensive error logging
- Provider-specific error details
- Request/response tracking
- Debug information for developers

**Graceful Degradation:**
- API failures don't crash the application
- User receives friendly error message
- Can retry operation
- Original content preserved

## Premium Feature Gating

### Access Control

AI Assistants are premium features requiring paid plans (Basic or Premium).

**Feature Gate Implementation:**
```javascript
async function checkAIFeatureAccess(schoolId: string): Promise<boolean> {
  const billing = await payload.find({
    collection: "billing",
    where: { school: { equals: schoolId } },
    limit: 1,
  });
  return billing.docs[0]?.plan !== "free";
}
```

**Billing Plans:**
- **Free Plan**: No AI access
- **Basic Plan**: Full AI access
- **Premium Plan**: Full AI access + priority support

### UI Feature Gating

**FeatureGate Component:**
```jsx
<FeatureGate schoolId={schoolId} feature="aiAssistants">
  {/* AI tools appear here only for paid plans */}
</FeatureGate>
```

Shows upgrade prompt with link to billing page when access is denied.

### API Endpoint Protection

Every AI endpoint checks billing status:
```javascript
const hasAccess = await checkAIFeatureAccess(schoolId);
if (!hasAccess) {
  return res.status(403).json({ error: "AI features require a paid plan" });
}
```

## Provider Configuration

### OpenAI Setup

```bash
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
```

**Default Model:** GPT-4
**Endpoint:** https://api.openai.com/v1/chat/completions

**Configuration Options:**
- Temperature: 0.5-0.8 (varies by task)
- Max tokens: 500-2500 (varies by task)
- Model: gpt-4 (can use gpt-3.5-turbo for cost savings)

### Anthropic Setup

```bash
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...
```

**Default Model:** Claude 3 Sonnet
**Endpoint:** https://api.anthropic.com/v1/messages

**Configuration Options:**
- Temperature: 0.5-0.8
- Max tokens: 500-2500
- Model: claude-3-sonnet-20240229

### Custom Provider Setup

```bash
AI_PROVIDER=custom
CUSTOM_AI_ENDPOINT=https://your-ai-endpoint.com/v1/chat
CUSTOM_AI_KEY=your_custom_key
```

Must be OpenAI-compatible API format.

## Tone & Audience Presets

### Tone Options

**Professional:**
- Formal but approachable
- Clear and authoritative
- Emphasizes expertise and credibility
- Use for: Official announcements, policies, formal pages

**Friendly:**
- Warm and welcoming
- Conversational yet respectful
- Approachable language
- Use for: Parent communications, welcome messages

**Formal:**
- Highly professional
- Traditional academic language
- Emphasizes prestige and tradition
- Use for: Academic programs, accreditation information

**Casual:**
- Relaxed and conversational
- Simple, everyday language
- Less structured
- Use for: Student-facing content, social media

**Enthusiastic:**
- Energetic and exciting
- Action-oriented language
- Emphasizes opportunities and potential
- Use for: Event promotions, student recruitment

### Audience Options

**Parents:**
- Focus on child development and outcomes
- Emphasize safety, quality, and communication
- Highlight school-parent partnership
- Professional yet warm tone

**Students:**
- Age-appropriate language
- Emphasize opportunities and experiences
- Focus on student perspective
- Encouraging and inspiring

**Staff:**
- Professional development focus
- Collaborative language
- Emphasize resources and support
- Respectful of expertise

**General:**
- Balanced for all audiences
- Clear and accessible
- Avoids audience-specific jargon
- Universal appeal

## Troubleshooting

### Common Issues

**Issue:** AI generates invalid JSON
**Solution:**
- Check system prompt clarity
- Verify temperature settings (lower = more consistent)
- Review AI provider status
- Retry request with simplified input

**Issue:** AI output doesn't match block schema
**Solution:**
- Validation will catch this automatically
- User sees friendly error message
- Logged for debugging
- Retry with clearer instructions

**Issue:** "AI features require a paid plan" error
**Solution:**
- Verify school is on paid plan
- Check billing.limits.aiAssistantsEnabled field
- Ensure billing record exists for school
- Contact support if plan should have access

**Issue:** Slow AI response times
**Solution:**
- Normal for complex requests (15-30 seconds)
- Reduce maxTokens for faster responses
- Consider using GPT-3.5-turbo instead of GPT-4
- Check AI provider API status

**Issue:** Alt text doesn't match image
**Solution:**
- AI analyzes URL and context (not actual pixels)
- Provide more specific context
- Manually edit generated alt text
- Future: Vision AI integration for pixel analysis

### Malformed AI Output

When AI generates unexpected output:

1. **Validation catches it**: Block schema validation prevents bad data
2. **Error logged**: Check backend logs for AI response
3. **User notified**: Friendly error message displayed
4. **Retry available**: User can try again with different inputs

### Privacy & Safety Notes

**Data Privacy:**
- User input sent to AI provider (OpenAI/Anthropic)
- No personally identifiable information should be included
- AI providers process data per their privacy policies
- School content may be used for AI training (check provider terms)

**Content Safety:**
- Profanity filter prevents inappropriate requests
- AI providers have content safety filters
- Generated content is for educational institutions
- Review all AI output before publishing

**Compliance:**
- WCAG 2.1 AA alt text generation
- SEO best practices automatically applied
- No copyright infringement (original content)
- School retains full ownership of generated content

## Best Practices

### Page Generation
1. Use specific, descriptive page titles
2. Match tone to your school's brand voice
3. Review and customize all generated content
4. Add school-specific details AI can't know
5. Use as starting point, not final product

### Text Improvement
1. Start with quality source content
2. Choose appropriate tone for context
3. Compare before/after carefully
4. Maintain authenticity and voice
5. Edit AI suggestions to fit your school

### SEO Optimization
1. Provide rich page content for analysis
2. Include school name in metadata
3. Verify character counts before saving
4. Ensure accuracy of generated meta descriptions
5. Update SEO regularly as content changes

### Alt Text Generation
1. Always provide context when available
2. Review for image accuracy
3. Edit if AI misinterprets content
4. Prioritize meaningful descriptions
5. Test with screen readers when possible

### Content Summarization
1. Use for content 200+ words
2. Adjust sentence count for use case
3. Verify accuracy of summary
4. Ensure summary captures essence
5. Edit for perfect fit if needed

## API Reference

All endpoints require authentication and valid schoolId.

### Generate Page
```
POST /api/ai/generatePage
Headers: { "Content-Type": "application/json" }
Body: {
  schoolId: string,
  pageTitle: string,
  tone?: string,
  audience?: string
}
Response: { blocks: Block[] }
```

### Generate Block Copy
```
POST /api/ai/generateBlockCopy
Headers: { "Content-Type": "application/json" }
Body: {
  schoolId: string,
  blockId?: string,
  existingContent: string,
  tone?: string
}
Response: { improvedContent: string }
```

### Generate SEO
```
POST /api/ai/generateSEO
Headers: { "Content-Type": "application/json" }
Body: {
  schoolId: string,
  pageContent: string | Block[],
  schoolName?: string,
  pageTitle?: string
}
Response: {
  metaTitle: string,
  metaDescription: string
}
```

### Generate Alt Text
```
POST /api/ai/generateAltText
Headers: { "Content-Type": "application/json" }
Body: {
  schoolId: string,
  imageUrl: string,
  context?: string
}
Response: { altText: string }
```

### Summarize Content
```
POST /api/ai/summarize
Headers: { "Content-Type": "application/json" }
Body: {
  schoolId: string,
  content: string,
  maxSentences?: number
}
Response: { summary: string }
```

## Future Enhancements

**Planned Features:**
1. Visual AI for actual image analysis (not just URL/context)
2. Multi-language support for international schools
3. Custom AI models trained on educational content
4. Batch operations (generate multiple pages at once)
5. AI-powered content calendar suggestions
6. Automated A/B testing for generated content
7. Integration with analytics for performance tracking
8. Voice-based AI interactions
9. AI-generated images and graphics
10. Smart content updates based on school events

## Summary

The AI Assistants subsystem provides powerful, safe, and accessible AI tools for school content creation and optimization. With provider-agnostic architecture, comprehensive validation, premium feature gating, and user-friendly interfaces, schools can leverage cutting-edge AI to create better websites faster while maintaining quality and safety standards.

Key benefits:
- Save time with AI-generated content
- Improve quality with AI-powered refinements
- Enhance accessibility with automated alt text
- Boost SEO with optimized metadata
- Maintain safety with robust validation
- Control costs with premium gating
- Choose your AI provider for flexibility
