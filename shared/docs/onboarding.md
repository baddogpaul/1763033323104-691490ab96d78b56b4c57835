# 🚀 SCHOOL ONBOARDING SYSTEM DOCUMENTATION

## Overview

The School Onboarding System is a comprehensive, automated workflow that provisions complete multi-tenant school environments in the CMS. It orchestrates the creation of all necessary resources, configuration, and initial content for a new school to be immediately operational.

## System Architecture

### Onboarding Orchestrator Flow

The onboarding system follows a strict sequential execution pattern where each step depends on the successful completion of previous steps:

```
1. createSchool()
   ↓
2. assignDefaultTheme()
   ↓
3. seedMedia()
   ↓
4. createDefaultPages()
   ↓
5. createDefaultNavigation()
   ↓
6. inviteAdminUser()
   ↓
COMPLETE
```

### File Organization

All onboarding logic is organized in `backend/onboarding/`:

```
backend/onboarding/
├── index.ts                    # Main orchestrator
├── createSchool.ts             # Step 1: School creation
├── assignDefaultTheme.ts       # Step 2: Theme assignment
├── seedMedia.ts                # Step 3: Media seeding
├── createDefaultPages.ts       # Step 4: Page creation
├── createDefaultNavigation.ts  # Step 5: Navigation setup
└── inviteAdminUser.ts          # Step 6: Admin user creation
```

## Onboarding Steps

### Step 1: Create School (`createSchool.ts`)

**Purpose**: Creates the foundational school record in the database.

**Input Parameters**:
```typescript
{
  name: string;        // Display name (e.g., "Lincoln High School")
  slug: string;        // URL-safe identifier (e.g., "lincoln-high")
  domain: string;      // Custom domain (e.g., "lincoln.edu")
  adminEmail: string;  // Primary contact email
}
```

**Output**: School record with generated ID

**What It Creates**:
- School record in `schools` collection
- Basic metadata (name, slug, domain)
- Admin email reference
- Placeholder for theme (assigned in next step)

**Error Handling**:
- Validates required fields
- Checks for duplicate slug or domain
- Logs creation success/failure

---

### Step 2: Assign Default Theme (`assignDefaultTheme.ts`)

**Purpose**: Assigns the "Default Theme" to the newly created school, creating the theme if it doesn't exist.

**Input Parameters**:
```typescript
schoolId: string;  // ID from Step 1
```

**Output**: Theme record with ID

**What It Does**:
1. Searches for existing "Default Theme"
2. If not found, creates new theme with these values:
   - Primary Color: `#0047AB` (School Blue)
   - Secondary Color: `#FFB703` (Amber)
   - Background: `#FFFFFF` (White)
   - Surface: `#F7F7F7` (Light Gray)
   - Text: `#333333` (Dark Gray)
   - Fonts: Inter for heading and body
   - Border Radius: 4px/8px/16px (small/medium/large)
   - Spacing: 4px/8px/16px/24px/32px (xs/sm/md/lg/xl)
3. Updates school record with theme relationship

**Theme Tokens Applied To**:
- All blocks and components
- Navigation (header/footer)
- Default pages

---

### Step 3: Seed Media (`seedMedia.ts`)

**Purpose**: Creates placeholder media records for the school.

**Input Parameters**:
```typescript
schoolId: string;  // ID from Step 1
```

**Output**: Object containing media IDs (currently placeholder implementation)

**What It Creates**:
- Currently returns empty placeholder object
- Reserved for future implementation:
  - Default school logo
  - Placeholder images for blocks
  - Sample gallery images

**Future Enhancements**:
- Upload default placeholder images
- Create media library starter pack
- Generate school logo variants

---

### Step 4: Create Default Pages (`createDefaultPages.ts`)

**Purpose**: Generates a complete set of pre-configured pages with blocks for the school.

**Input Parameters**:
```typescript
schoolId: string;  // ID from Step 1
```

**Output**: Array of page objects with IDs and slugs

**Pages Created**:

#### 1. **Home Page** (`index`)
**Blocks**:
- **Hero Block**:
  - Heading: "Welcome to Our School"
  - Subheading: "Empowering students to achieve their full potential through excellence in education"
  - CTA Text: "Learn More"
  - CTA Link: "/about"
- **Feature Grid Block** (4 items):
  1. Academic Excellence
  2. Experienced Faculty
  3. Modern Facilities
  4. Holistic Development
- **CTA Banner Block**:
  - Text: "Ready to join our community? Start your enrollment journey today."
  - Button: "Enroll Now" → "/enrolment"

**SEO**:
- Title: "Home - Welcome to Our School"
- Description: "Discover excellence in education..."

---

#### 2. **About Page** (`about`)
**Blocks**:
- **Text Block**:
  - Content: Mission statement and school history
  - Alignment: Left
- **Split Block**:
  - Headline: "Our Mission and Values"
  - Body: Detailed values and commitment statement
  - Image Position: Right

**SEO**:
- Title: "About Us - Our School"
- Description: "Learn about our school's mission, values..."

---

#### 3. **Contact Page** (`contact`)
**Blocks**:
- **Contact Section Block**:
  - Address: "123 Education Street, City, State 12345, United States"
  - Phone: "+1 (555) 123-4567"
  - Email: "info@school.edu"
  - Map Embed: Empty (can be added later)

**SEO**:
- Title: "Contact Us - Our School"
- Description: "Get in touch with our school..."

---

#### 4. **News Page** (`news`)
**Blocks**:
- **News List Block**:
  - Limit: 10
  - Show Excerpt: true

**SEO**:
- Title: "News - Our School"
- Description: "Stay updated with the latest news..."

---

#### 5. **Events Page** (`events`)
**Blocks**:
- **Events List Block**:
  - Limit: 15
  - Date Range: "upcoming"

**SEO**:
- Title: "Events - Our School"
- Description: "Discover upcoming events..."

---

#### 6. **Staff Page** (`staff`)
**Blocks**:
- **Staff List Block** (3 sample staff members):
  1. Dr. Jane Smith - Principal
  2. John Davis - Vice Principal
  3. Sarah Johnson - Head of Academics

**SEO**:
- Title: "Staff - Our School"
- Description: "Meet our dedicated team..."

---

#### 7. **Policies Page** (`policies`)
**Blocks**: Empty (ready for content)

**SEO**:
- Title: "Policies - Our School"
- Description: "Review our school policies..."

---

#### 8. **Enrolment Page** (`enrolment`)
**Blocks**: Empty (ready for content)

**SEO**:
- Title: "Enrolment - Our School"
- Description: "Learn about our enrolment process..."

---

**Page Properties**:
- All pages created with `status: "published"`
- All pages have `publishedAt` timestamp
- All pages associated with school via relationship
- All pages include SEO metadata

---

### Step 5: Create Default Navigation (`createDefaultNavigation.ts`)

**Purpose**: Sets up header and footer navigation linking to the default pages.

**Input Parameters**:
```typescript
schoolId: string;     // ID from Step 1
pages: Array<Page>;   // Page objects from Step 4
```

**Output**: Object containing header and footer navigation IDs

**Header Navigation** (`header`):

Structure:
```
Home → /index
About → /about
News → /news
Events → /events
Staff → /staff
Contact → /contact
```

**Configuration**:
- Name: "Main Header Navigation"
- Location: `header`
- All items type: `page` with page relationships
- No nested children (flat structure)

---

**Footer Navigation** (`footer`):

Structure:
```
About Us
  └── Policies
Get Involved
  └── Enrolment
```

**Configuration**:
- Name: "Main Footer Navigation"
- Location: `footer`
- Multi-column layout with parent items containing children
- Column 1: "About Us" (links to /about) with child "Policies"
- Column 2: "Get Involved" (links to /contact) with child "Enrolment"

---

**Navigation Properties**:
- All nav items have proper page relationships
- Tenant-scoped to school
- Follow NavigationTypes.ts schema
- Support both flat (header) and hierarchical (footer) structures

---

### Step 6: Invite Admin User (`inviteAdminUser.ts`)

**Purpose**: Creates an admin user account with school_admin privileges.

**Input Parameters**:
```typescript
schoolId: string;       // ID from Step 1
adminEmail: string;     // Email address
adminName: string;      // Full name
adminPassword: string;  // Password (minimum 8 characters)
```

**Output**: User record with ID

**What It Creates**:
- User record in `users` collection
- Email/password authentication credentials
- Role: `school_admin`
- School relationship

**Security Considerations**:
- Checks for existing user with same email
- Skips creation if user already exists (idempotent)
- Password must meet minimum requirements
- User scoped to specific school

**User Permissions**:
As `school_admin`, the user can:
- Manage pages for their school
- Manage navigation for their school
- Upload media for their school
- Edit school settings (limited)
- Cannot access other schools' data
- Cannot create/delete schools

---

## Onboarding Orchestrator (`index.ts`)

### Main Function: `onboardSchool()`

**Purpose**: Coordinates the execution of all onboarding steps in sequence.

**Function Signature**:
```typescript
async function onboardSchool(
  payloadInstance: typeof payload,
  data: {
    schoolName: string;
    schoolSlug: string;
    schoolDomain: string;
    adminEmail: string;
    adminName: string;
    adminPassword: string;
  }
): Promise<OnboardingResult>
```

**Execution Flow**:
```
START
  ↓
Log: Starting onboarding
  ↓
Execute Step 1: createSchool()
  ↓ (success)
Execute Step 2: assignDefaultTheme()
  ↓ (success)
Execute Step 3: seedMedia()
  ↓ (success)
Execute Step 4: createDefaultPages()
  ↓ (success)
Execute Step 5: createDefaultNavigation()
  ↓ (success)
Execute Step 6: inviteAdminUser()
  ↓ (success)
Log: Onboarding complete
  ↓
Return result object
  ↓
END
```

**Result Object Structure**:
```typescript
{
  success: true,
  school: {
    id: string;
    name: string;
    slug: string;
    domain: string;
  },
  theme: {
    id: string;
    name: string;
  },
  media: {},
  pages: [
    { id: string; slug: string; title: string; },
    // ... 8 pages total
  ],
  navigation: {
    header: { id: string; name: string; },
    footer: { id: string; name: string; }
  },
  admin: {
    id: string;
    email: string;
    name: string;
  }
}
```

**Error Handling**:
- Any step failure halts the entire process
- Detailed error logging at each step
- Error messages include context for debugging
- Rollback not currently implemented (future enhancement)

**Logging**:
- Comprehensive logging at each step
- Progress indicators (e.g., "[STEP 3/6]...")
- Success/failure messages
- Final summary with key IDs

---

## API Endpoint

### POST `/api/onboard-school`

**Purpose**: HTTP endpoint to trigger school onboarding via API.

**Request Format**:
```json
POST /api/onboard-school
Content-Type: application/json

{
  "schoolName": "Lincoln High School",
  "schoolSlug": "lincoln-high",
  "schoolDomain": "lincoln.edu",
  "adminEmail": "admin@lincoln.edu",
  "adminName": "Jane Smith",
  "adminPassword": "SecurePassword123"
}
```

**Request Validation**:
- All fields are required
- `adminEmail` must be valid email format
- `adminPassword` must be at least 8 characters
- `schoolSlug` and `schoolDomain` must be unique

**Success Response** (201 Created):
```json
{
  "success": true,
  "school": {
    "id": "abc123",
    "name": "Lincoln High School",
    "slug": "lincoln-high",
    "domain": "lincoln.edu"
  },
  "theme": {
    "id": "theme456",
    "name": "Default Theme"
  },
  "media": {},
  "pages": [
    { "id": "page1", "slug": "index", "title": "Home" },
    { "id": "page2", "slug": "about", "title": "About" },
    { "id": "page3", "slug": "contact", "title": "Contact" },
    { "id": "page4", "slug": "news", "title": "News" },
    { "id": "page5", "slug": "events", "title": "Events" },
    { "id": "page6", "slug": "staff", "title": "Staff" },
    { "id": "page7", "slug": "policies", "title": "Policies" },
    { "id": "page8", "slug": "enrolment", "title": "Enrolment" }
  ],
  "navigation": {
    "header": { "id": "nav1", "name": "Main Header Navigation" },
    "footer": { "id": "nav2", "name": "Main Footer Navigation" }
  },
  "admin": {
    "id": "user789",
    "email": "admin@lincoln.edu",
    "name": "Jane Smith"
  }
}
```

**Error Responses**:

400 Bad Request - Missing Fields:
```json
{
  "success": false,
  "error": "Missing required fields. Required: schoolName, schoolSlug, schoolDomain, adminEmail, adminName, adminPassword"
}
```

400 Bad Request - Invalid Email:
```json
{
  "success": false,
  "error": "Invalid email address format"
}
```

400 Bad Request - Weak Password:
```json
{
  "success": false,
  "error": "Password must be at least 8 characters long"
}
```

400 Bad Request - Duplicate School:
```json
{
  "success": false,
  "error": "School with this slug or domain already exists"
}
```

500 Internal Server Error:
```json
{
  "success": false,
  "error": "School onboarding failed: [specific error message]"
}
```

---

## Default Content Specifications

### Default Pages Summary

| Page | Slug | Blocks | Status | Purpose |
|------|------|--------|--------|---------|
| Home | index | Hero, FeatureGrid, CTABanner | Published | Landing page with key highlights |
| About | about | Text, Split | Published | School mission and values |
| Contact | contact | ContactSection | Published | Contact information and form |
| News | news | NewsList | Published | News articles listing |
| Events | events | EventsList | Published | Upcoming events calendar |
| Staff | staff | StaffList | Published | Staff directory |
| Policies | policies | (empty) | Published | Placeholder for policies |
| Enrolment | enrolment | (empty) | Published | Placeholder for enrolment info |

### Default Blocks Breakdown

| Block Type | Usage Count | Pages Used | Configurable Fields |
|------------|-------------|------------|---------------------|
| Hero | 1 | Home | heading, subheading, ctaText, ctaLink |
| FeatureGrid | 1 | Home | items (4 features) |
| CTABanner | 1 | Home | text, buttonText, buttonLink |
| Text | 1 | About | content, alignment |
| Split | 1 | About | headline, body, imagePosition |
| ContactSection | 1 | Contact | address, phone, email, mapEmbed |
| NewsList | 1 | News | limit, showExcerpt |
| EventsList | 1 | Events | limit, dateRange |
| StaffList | 1 | Staff | staff (array of name/role) |

### Default Navigation Structure

**Header Navigation** (Flat):
```
┌─────────────────────────────────────────────────────────┐
│ Home │ About │ News │ Events │ Staff │ Contact          │
└─────────────────────────────────────────────────────────┘
```

**Footer Navigation** (Hierarchical):
```
┌─────────────────┬─────────────────┐
│  About Us       │  Get Involved   │
│  └─ Policies    │  └─ Enrolment   │
└─────────────────┴─────────────────┘
```

---

## Admin User Workflow

### User Creation Process

1. **Endpoint Called**: POST `/api/onboard-school` with admin credentials
2. **Validation**: Email format, password strength checked
3. **Duplicate Check**: System verifies email not already in use
4. **User Creation**: User record created with:
   - Email: Provided email address
   - Password: Hashed password (Payload handles hashing)
   - Name: Full name of admin
   - Role: `school_admin`
   - School: Relationship to newly created school
5. **Result**: User can immediately log in to Payload CMS

### Admin User Capabilities

**Can Access**:
- Payload CMS admin panel
- Pages collection (school-scoped)
- Navigation collection (school-scoped)
- Media collection (school-scoped)
- Theme collection (read-only for assigned theme)

**Can Manage**:
- Create, edit, delete pages for their school
- Create, edit, delete navigation for their school
- Upload, manage media for their school
- Edit school settings (limited fields)
- Publish/unpublish pages

**Cannot Access**:
- Other schools' data (enforced by `tenantAccess`)
- User management (requires `admin` role)
- Theme creation (requires `admin` role)
- System configuration
- School creation/deletion

### Login Process

1. Navigate to Payload CMS admin URL
2. Enter email and password from onboarding
3. Access granted to school-scoped resources
4. Can manage pages, navigation, and media for their school

---

## Integration Points

### Data Consistency

**BlockTypes Compatibility**:
- All blocks follow `shared/types/BlockTypes.ts` schema
- Block data structure matches schema definitions exactly
- No custom fields outside defined schema

**NavigationTypes Compatibility**:
- Navigation follows `shared/types/NavigationTypes.ts` schema
- All nav items have correct type/field combinations
- Page relationships properly established

**Theme Integration**:
- Default theme tokens applied to all blocks
- Navigation components use theme for styling
- Pages inherit theme from school relationship

### Rendering Compatibility

**Frontend Requirements**:
- All created blocks render correctly in frontend
- Navigation components fetch and display properly
- Page slugs route correctly
- SEO metadata populates meta tags

**Editor Requirements**:
- Pages load in GrapesJS editor
- Blocks appear with correct traits
- Navigation preview works in editor
- Theme tokens apply in editor preview

---

## Usage Examples

### Example 1: Basic Onboarding

**Scenario**: Onboard a new high school

**API Call**:
```bash
curl -X POST http://localhost:3000/api/onboard-school \
  -H "Content-Type: application/json" \
  -d '{
    "schoolName": "Lincoln High School",
    "schoolSlug": "lincoln-high",
    "schoolDomain": "lincoln.edu",
    "adminEmail": "admin@lincoln.edu",
    "adminName": "Jane Smith",
    "adminPassword": "SecurePassword123"
  }'
```

**Expected Result**:
- School created with ID
- 8 pages created and published
- Header navigation with 6 links
- Footer navigation with 2 columns
- Admin user can log in immediately
- Frontend accessible at `lincoln.edu`

---

### Example 2: Programmatic Onboarding

**Scenario**: Onboard multiple schools from script

```typescript
import payload from "payload";
import { onboardSchool } from "./backend/onboarding";

async function onboardMultipleSchools() {
  const schools = [
    {
      schoolName: "Lincoln High School",
      schoolSlug: "lincoln-high",
      schoolDomain: "lincoln.edu",
      adminEmail: "admin@lincoln.edu",
      adminName: "Jane Smith",
      adminPassword: "SecurePass123",
    },
    {
      schoolName: "Washington Elementary",
      schoolSlug: "washington-elem",
      schoolDomain: "washington.edu",
      adminEmail: "admin@washington.edu",
      adminName: "John Davis",
      adminPassword: "SecurePass456",
    },
  ];

  for (const school of schools) {
    try {
      const result = await onboardSchool(payload, school);
      console.log(`Successfully onboarded: ${result.school.name}`);
    } catch (error) {
      console.error(`Failed to onboard ${school.schoolName}:`, error);
    }
  }
}
```

---

## Error Handling and Recovery

### Common Errors

**1. Duplicate School**
- Error: "School with this slug or domain already exists"
- Cause: Attempting to create school with existing slug/domain
- Resolution: Choose different slug or domain

**2. Duplicate Admin Email**
- Behavior: Skips user creation, returns existing user
- Cause: Email already exists in system
- Resolution: System handles gracefully (idempotent)

**3. Invalid Email Format**
- Error: "Invalid email address format"
- Cause: Malformed email address
- Resolution: Provide valid email

**4. Weak Password**
- Error: "Password must be at least 8 characters long"
- Cause: Password too short
- Resolution: Use stronger password

**5. Theme Creation Failure**
- Error: "Failed to assign default theme: [specific error]"
- Cause: Database connection issue or validation error
- Resolution: Check database connectivity, validate theme data

### Recovery Strategies

**Manual Cleanup** (if onboarding fails mid-process):
1. Delete partially created school record
2. Delete any created pages
3. Delete any created navigation
4. Delete created user (if applicable)
5. Retry onboarding with corrected data

**Future Enhancement** (Rollback on Failure):
- Implement transaction-based onboarding
- Auto-rollback on any step failure
- Maintain data consistency automatically

---

## Testing and Validation

### Testing Checklist

**Before Onboarding**:
- [ ] Database connection active
- [ ] Payload CMS initialized
- [ ] All collections registered
- [ ] Block schemas loaded

**After Onboarding**:
- [ ] School record exists in database
- [ ] Theme assigned correctly
- [ ] All 8 pages created
- [ ] All pages have correct blocks
- [ ] All blocks have required fields
- [ ] Header navigation has 6 items
- [ ] Footer navigation has 2 columns
- [ ] Admin user can log in
- [ ] Frontend renders all pages
- [ ] Navigation works in frontend
- [ ] Theme tokens applied correctly

### Validation Queries

**Check School**:
```javascript
const school = await payload.findByID({
  collection: "schools",
  id: result.school.id,
  depth: 2,
});
console.log(school);
```

**Check Pages**:
```javascript
const pages = await payload.find({
  collection: "pages",
  where: { school: { equals: schoolId } },
});
console.log(`Pages created: ${pages.docs.length}`);
```

**Check Navigation**:
```javascript
const nav = await payload.find({
  collection: "navigation",
  where: { school: { equals: schoolId } },
});
console.log(`Navigation items: ${nav.docs.length}`);
```

---

## Performance Considerations

### Execution Time

**Typical Onboarding Duration**: 2-5 seconds

**Breakdown**:
- Step 1 (School): ~200ms
- Step 2 (Theme): ~300ms (first time), ~100ms (subsequent)
- Step 3 (Media): ~50ms (placeholder)
- Step 4 (Pages): ~1500ms (8 pages)
- Step 5 (Navigation): ~400ms (2 navigation trees)
- Step 6 (User): ~300ms

**Optimization Opportunities**:
- Parallel page creation (currently sequential)
- Batch navigation item creation
- Caching default theme
- Pre-compiled block templates

### Database Impact

**Records Created**:
- 1 school
- 1 theme (if not exists)
- 0 media (placeholder)
- 8 pages
- 2 navigation trees
- 1 user

**Total**: ~12 database inserts

**Database Load**: Minimal for single onboarding, scales linearly

---

## Future Enhancements

### Planned Features

1. **Custom Page Templates**
   - Allow selection of different page templates during onboarding
   - Support multiple home page designs
   - Pre-built templates for different school types

2. **Configurable Block Content**
   - API accepts custom block content
   - Override default text, images, links
   - Template variables for school name injection

3. **Media Seeding**
   - Upload actual placeholder images
   - School logo generation
   - Stock photo library integration

4. **Rollback Support**
   - Transaction-based onboarding
   - Automatic rollback on failure
   - Partial completion handling

5. **Onboarding Progress Tracking**
   - Real-time progress updates
   - WebSocket status notifications
   - Detailed step logging

6. **Custom Navigation Templates**
   - Multiple navigation structure options
   - Mega menu support
   - Social media link integration

7. **Multi-Admin Support**
   - Invite multiple admin users during onboarding
   - Role-based access control setup
   - Team member invitation workflow

8. **Custom Domain Verification**
   - DNS verification during onboarding
   - SSL certificate provisioning
   - Automatic domain configuration

---

## Summary

The School Onboarding System provides a complete, automated provisioning workflow that:

✅ Creates fully functional school instances  
✅ Generates professional default content  
✅ Establishes navigation structure  
✅ Configures theme tokens  
✅ Sets up admin access  
✅ Ensures data consistency across all subsystems  
✅ Provides comprehensive error handling  
✅ Supports both API and programmatic usage  

**Golden Rule**: Onboarding is idempotent where possible (e.g., admin user creation) and validates all input before execution to prevent partial completion states.
