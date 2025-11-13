# Admin Dashboard Documentation

## Overview

The Admin Dashboard is a comprehensive management interface for school administrators to control all aspects of their school website without technical knowledge.

## Architecture

### Technology Stack
- **Framework**: Next.js 14 (App Router)
- **UI Components**: Radix UI primitives
- **Styling**: TailwindCSS
- **State**: React hooks
- **Data Table**: TanStack Table
- **Authentication**: PayloadCMS JWT

### Routing Structure
```
/dashboard/[schoolId]/ - Dashboard home
/dashboard/[schoolId]/pages - Pages manager
/dashboard/[schoolId]/pages/[pageId] - Edit specific page
/dashboard/[schoolId]/navigation - Navigation editor
/dashboard/[schoolId]/theme - Theme customizer
/dashboard/[schoolId]/media - Media library
/dashboard/[schoolId]/staff - Staff directory
/dashboard/[schoolId]/news - News manager
/dashboard/[schoolId]/events - Events calendar
/dashboard/[schoolId]/policies - Document manager
/dashboard/[schoolId]/settings - School settings
/dashboard/[schoolId]/accessibility - A11y controls
/dashboard/[schoolId]/users - User management
```

### API Integration

All API calls use the centralized `apiClient` with tenant-aware authentication:

```typescript
import { apiClient } from "@/lib/apiClient";

// Example usage
const pages = await apiClient.getPages(schoolId);
await apiClient.createPage(schoolId, pageData);
```

## Features

### 1. Pages Manager
- Create, edit, delete pages
- Drag-and-drop reordering
- Status management (draft/published)
- Direct editor integration

**How to use:**
1. Navigate to Pages section
2. Click "Create Page" button
3. Fill in title and slug
4. Click "Edit" to open visual editor
5. Save and publish when ready

### 2. Navigation Manager
- Drag-and-drop menu builder
- Nested navigation support
- Multiple menu locations (header/footer)
- Link type selection (page/external/file/anchor)

**How to use:**
1. Navigate to Navigation section
2. Click "Add Item"
3. Select link type and destination
4. Drag to reorder items
5. Create nested items by dragging onto parent

### 3. Theme Editor
- Visual color picker
- Typography selection
- Spacing and radius controls
- Real-time preview

**How to use:**
1. Navigate to Theme section
2. Click color swatches to edit
3. Select fonts from dropdowns
4. Changes preview in real-time
5. Click "Save Theme" to apply

### 4. Media Library
- Drag-and-drop upload
- Search and filter
- Bulk operations
- Image optimization

**How to use:**
1. Navigate to Media section
2. Click "Upload Media" or drag files
3. Use search to find media
4. Click thumbnail to copy URL
5. Delete unused media

### 5. Staff Directory
- Add/edit staff members
- Photo upload
- Role assignment
- Contact information

**How to use:**
1. Navigate to Staff section
2. Click "Add Staff Member"
3. Fill in name, role, contact
4. Upload photo
5. Save and publish

### 6. News Manager
- Create news articles
- Rich text editor
- Featured images
- Publish scheduling

**How to use:**
1. Navigate to News section
2. Click "Create Article"
3. Write content with rich text editor
4. Add featured image
5. Set publish date and save

### 7. Events Manager
- Create events
- Date/time selection
- Location details
- RSVP tracking

**How to use:**
1. Navigate to Events section
2. Click "Create Event"
3. Fill in event details
4. Set date and time
5. Publish event

### 8. Policies/Documents
- PDF upload
- Categorization
- Visibility controls
- Version management

**How to use:**
1. Navigate to Policies section
2. Click "Upload Document"
3. Select PDF file
4. Add title and category
5. Set visibility and save

### 9. Settings
- School information
- Contact details
- Footer content
- General configuration

**How to use:**
1. Navigate to Settings section
2. Update school information
3. Edit contact details
4. Configure footer content
5. Click "Save Settings"

### 10. Accessibility Panel
- High contrast mode
- Text-to-speech
- Keyboard navigation
- Large text mode

**How to use:**
1. Navigate to Accessibility section
2. Toggle features on/off
3. Test with accessibility widget
4. Save configuration

### 11. Users & Permissions
- Invite users
- Role assignment
- Permission management
- Activity tracking

**How to use:**
1. Navigate to Users section
2. Click "Invite User"
3. Enter email and select role
4. User receives invitation email
5. Manage permissions as needed

## Component Library

### DataTable
Reusable table component with sorting, filtering, pagination.

### Modal
Accessible dialog component for forms and confirmations.

### Form Components
Pre-built form fields with validation.

### MediaPicker
Media selection component with search and upload.

### NavTreeEditor
Drag-and-drop navigation tree editor.

### ThemeEditor
Visual theme customization with color pickers.

## Backend Endpoints

All endpoints are tenant-scoped and permission-enforced:

**Pages:**
- GET /api/schools/:id/pages
- POST /api/schools/:id/pages
- PATCH /api/pages/:pageId
- DELETE /api/pages/:pageId

**Navigation:**
- GET /api/schools/:id/navigation
- POST /api/schools/:id/navigation
- PATCH /api/navigation/:navId

**Theme:**
- GET /api/schools/:id/theme
- PATCH /api/schools/:id/theme

**Media:**
- GET /api/schools/:id/media
- POST /api/schools/:id/media
- DELETE /api/media/:id

**Staff:**
- GET /api/schools/:id/staff
- POST /api/schools/:id/staff
- PATCH /api/staff/:id
- DELETE /api/staff/:id

**News:**
- GET /api/schools/:id/news
- POST /api/schools/:id/news
- PATCH /api/news/:id
- DELETE /api/news/:id

**Events:**
- GET /api/schools/:id/events
- POST /api/schools/:id/events
- PATCH /api/events/:id
- DELETE /api/events/:id

**Policies:**
- GET /api/schools/:id/policies
- POST /api/schools/:id/policies
- PATCH /api/policies/:id
- DELETE /api/policies/:id

**Settings:**
- GET /api/schools/:id/settings
- PATCH /api/schools/:id/settings

**Accessibility:**
- GET /api/schools/:id/accessibility
- PATCH /api/schools/:id/accessibility

**Users:**
- POST /api/schools/:id/inviteUser

## Editor Integration

The dashboard integrates with the GrapesJS editor:

```
/editor?pageId={id}&school={schoolId}
```

When clicking "Edit" on a page:
1. Dashboard passes pageId and schoolId
2. Editor loads page blocks and theme
3. User makes changes visually
4. Save returns to dashboard

## Security

- JWT authentication via PayloadCMS
- Tenant-scoped data access
- Role-based permissions
- Input validation on all endpoints

## Screenshots

[Placeholder: Dashboard Home]
[Placeholder: Pages Manager]
[Placeholder: Navigation Editor]
[Placeholder: Theme Editor]
[Placeholder: Media Library]
