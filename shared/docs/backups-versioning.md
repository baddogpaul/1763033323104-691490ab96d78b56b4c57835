# Backups & Versioning System Documentation

## Overview

The Backups & Versioning subsystem provides comprehensive version control and backup capabilities for the multi-tenant school CMS. It ensures data safety, enables content recovery, and provides detailed history tracking for all content types.

## Architecture

### Core Components

**1. Page Versioning**
- Automatic version creation on every page save
- Complete page snapshot storage
- Block-level versioning included in snapshots
- Sequential version numbering per page
- User attribution for each version

**2. Media Versioning (Optional)**
- File URL and metadata snapshots
- Version number tracking
- User attribution
- Lightweight metadata-only storage

**3. Backup Snapshots**
- Nightly automated backups
- Manual backup creation
- Pre-restore safety backups
- Complete site content snapshots
- 30-day retention policy

**4. Restore Workflows**
- Page-level restoration from versions
- Site-wide restoration from backups
- Automatic pre-restore backup creation
- Rollback capabilities

## Data Models

### PageVersions Collection

```typescript
{
  page: Relationship<Page>,
  school: Relationship<School>,
  snapshot: JSON,              // Complete page data
  versionNumber: number,        // Sequential version
  changeDescription: string,    // Optional description
  createdBy: Relationship<User>,
  createdAt: Date,
  updatedAt: Date
}
```

**Fields Explanation:**
- `snapshot`: Contains complete page data including title, slug, blocks, SEO, status
- `versionNumber`: Auto-incremented per page (1, 2, 3, ...)
- `changeDescription`: System-generated or user-provided description of changes

### BackupSnapshots Collection

```typescript
{
  school: Relationship<School>,
  date: Date,
  type: "nightly" | "manual" | "pre_restore",
  status: "completed" | "in_progress" | "failed",
  data: {
    pages: Array<Page>,
    navigation: Array<Navigation>,
    themes: Array<Theme>,
    staff: Array<Staff>,
    news: Array<News>,
    events: Array<Event>
  },
  metadata: {
    totalPages: number,
    totalNavigation: number,
    totalStaff: number,
    totalNews: number,
    totalEvents: number
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Fields Explanation:**
- `type`: Indicates backup trigger (automated nightly, manual user request, or pre-restore safety)
- `data`: Complete snapshot of all content types for the school
- `metadata`: Summary statistics for quick reference

### MediaVersions Collection

```typescript
{
  media: Relationship<Media>,
  school: Relationship<School>,
  versionNumber: number,
  fileUrl: string,              // URL to versioned file
  metadata: JSON,               // File metadata snapshot
  createdBy: Relationship<User>,
  createdAt: Date,
  updatedAt: Date
}
```

**Fields Explanation:**
- `fileUrl`: Points to the specific version of the file
- `metadata`: Stores filename, size, type, dimensions without duplicating file data

## How Versioning Works

### Automatic Page Versioning

**Trigger:** Every page save operation (create or update)

**Process:**
1. Page is saved to the database
2. `createPageVersion` hook is triggered
3. System queries existing versions for the page
4. Calculates next version number
5. Creates new `PageVersion` entry with:
   - Complete page snapshot
   - Incremented version number
   - Change description
   - User attribution
6. Version is stored independently of the page

**Example Flow:**
```
User edits page "About Us" (current v5)
  → User clicks "Save"
  → Page is updated in Pages collection
  → Hook creates PageVersion v6
  → Snapshot includes all blocks, title, slug, SEO
  → Version is associated with current user
```

### Block-Level Versioning

Blocks are versioned as part of the page snapshot:
- No separate block version collection needed
- Each page version includes complete blocks array
- Block changes are tracked through page version history
- Restore operation restores all blocks atomically

**Benefits:**
- Maintains block relationships with page
- Ensures consistency during restore
- Simplifies version comparison
- Prevents orphaned block data

## Backup System

### Nightly Automated Backups

**Schedule:** Runs every night at 2 AM (configurable)

**Process:**
1. Cron job triggers `runNightlyBackup()`
2. System iterates through all schools
3. For each school:
   - Fetches all pages, navigation, themes, staff, news, events
   - Creates complete snapshot
   - Stores as `BackupSnapshot` with type "nightly"
   - Calculates metadata totals
4. Cleanup: Deletes backups older than 30 days
5. Logs completion status

**Scheduling Options:**

**Option 1: Node Cron (Recommended for development)**
```javascript
import cron from "node-cron";
import { runNightlyBackup } from "./jobs/nightlyBackup";

// Run every night at 2 AM
cron.schedule("0 2 * * *", runNightlyBackup);
```

**Option 2: Fly.io Machines (Recommended for production)**
```toml
# fly.toml
[[services.machines]]
  schedule = "0 2 * * *"
  script = "node dist/jobs/nightlyBackup.js"
```

**Option 3: External Cron Service**
- Use services like cron-job.org or EasyCron
- Hit endpoint: `GET /internal/backup/run`
- Set authentication header for security
- Configure for 2 AM daily execution

### Manual Backups

**Trigger:** User clicks "Create Manual Backup" in dashboard

**Process:**
1. User confirms backup creation
2. API endpoint `/backups/create/:schoolId` is called
3. System fetches all current content
4. Creates `BackupSnapshot` with type "manual"
5. Returns success confirmation
6. Dashboard refreshes backup list

**Use Cases:**
- Before major content changes
- Before restoring from a backup
- Before bulk deletions
- For archival purposes

### Pre-Restore Backups

**Trigger:** Automatically before any restore operation

**Purpose:** Safety net in case restore needs to be undone

**Process:**
1. User initiates restore
2. System creates current state backup
3. Backup is marked as type "pre_restore"
4. Restore proceeds only after backup completes
5. User can restore back to pre-restore state if needed

## Restore Workflows

### Page-Level Restore (Undo)

**Feature:** Restore individual page to any previous version

**Process:**
1. User navigates to Page Versions page
2. Selects a version to restore
3. System confirms with warning dialog
4. Before restore:
   - Creates new version of current page state
   - Marks as "Pre-restore backup"
5. Replaces current page with selected version snapshot
6. User is redirected to page editor

**Safety Features:**
- Pre-restore backup ensures reversibility
- Confirmation dialog prevents accidental restores
- Version history remains intact
- All versions remain accessible

### Site-Wide Restore

**Feature:** Restore entire school site to backup snapshot

**Process:**
1. User navigates to Backups page
2. Selects a backup to restore
3. System shows critical warning dialog
4. User confirms understanding of data replacement
5. Before restore:
   - Creates pre-restore backup snapshot
   - Captures current state of all content
6. Iterates through backup data:
   - Updates all pages
   - Updates all navigation
   - Updates all staff
   - Updates all news
   - Updates all events
7. Returns pre-restore backup ID
8. Dashboard refreshes

**Safety Features:**
- Mandatory confirmation dialog
- Pre-restore backup created automatically
- Backup ID returned for reference
- All current data preserved in pre-restore backup

**Warning Shown to User:**
```
WARNING: Restoring will replace all current content with this backup.
A pre-restore backup will be created automatically.
Continue?
```

## Version Comparison (Diff)

### Compare Versions Endpoint

**Purpose:** Show differences between two page versions

**Endpoint:** `GET /versions/compare/:versionId1/:versionId2`

**Response:**
```json
{
  "version1": {
    "id": "version_id_1",
    "versionNumber": 3,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "version2": {
    "id": "version_id_2",
    "versionNumber": 5,
    "createdAt": "2024-01-20T14:45:00Z"
  },
  "diff": {
    "title": true,          // Title changed
    "slug": false,          // Slug unchanged
    "status": false,        // Status unchanged
    "blocks": {
      "added": [...],       // New blocks in version2
      "removed": [...],     // Blocks removed from version1
      "modified": [...]     // Blocks present in both but modified
    }
  }
}
```

### Comparison Algorithm

**Fields Compared:**
- `title`: String comparison
- `slug`: String comparison
- `status`: Draft vs Published
- `blocks`: Array comparison by block ID or JSON hash

**Block Comparison Logic:**
1. Create ID set for version1 blocks
2. Create ID set for version2 blocks
3. Find blocks only in version2 (added)
4. Find blocks only in version1 (removed)
5. Find blocks in both but with different content (modified)

**Limitations:**
- Compares block presence, not content details
- Does not show line-by-line text differences
- Future enhancement: Visual block diff viewer

## API Endpoints

### Versioning Endpoints

**GET /versions/page/:pageId**
- Retrieves all versions for a specific page
- Sorted by version number (descending)
- Includes user attribution and timestamps

**POST /backups/restore/page/:versionId**
- Restores a page to a specific version
- Creates pre-restore backup
- Returns restored page data

**GET /versions/compare/:versionId1/:versionId2**
- Compares two page versions
- Returns structured diff object
- Highlights changes in title, slug, status, blocks

### Backup Endpoints

**GET /backups/:schoolId**
- Lists all backups for a school
- Sorted by date (descending)
- Includes metadata totals

**POST /backups/create/:schoolId**
- Creates a manual backup
- Requires `type` in request body
- Returns backup object

**POST /backups/restore/site/:backupId**
- Restores entire site from backup
- Creates pre-restore backup first
- Updates all content types
- Returns pre-restore backup ID

## Dashboard Integration

### Page Versions Tab

**Location:** `/dashboard/[schoolId]/pages/[pageId]/versions`

**Features:**
- Version history table with:
  - Version number
  - Date and time
  - Change description
  - Created by user
  - Actions (Preview, Restore)
- Preview modal showing JSON snapshot
- Restore confirmation dialog
- Back to page navigation

**User Workflow:**
1. Navigate to page editor
2. Click "Versions" tab
3. View version history
4. Click "Preview" to see snapshot
5. Click "Restore" to revert to version
6. Confirm restoration
7. Redirected to editor with restored content

### Backups Page

**Location:** `/dashboard/[schoolId]/backups`

**Features:**
- Backup list table with:
  - Date and time
  - Type badge (Nightly, Manual, Pre-Restore)
  - Status badge (Completed, Failed, In Progress)
  - Content summary (pages, news, events counts)
  - Restore action button
- Create manual backup button
- Informational notice about nightly backups
- Restore confirmation warning dialog

**User Workflow:**
1. Navigate to Backups page
2. View available backups
3. Click "Create Manual Backup" if needed
4. Select backup to restore
5. Read warning about data replacement
6. Confirm restoration
7. Wait for completion
8. Page refreshes with restored content

## Editor Integration

### Versions Button in GrapesJS

**Location:** Editor toolbar

**Implementation:**
```javascript
editor.Panels.addButton("panel-top", {
  id: "versions",
  className: "btn-versions",
  label: '<i class="fa fa-history"></i> Versions',
  command: () => {
    const pageId = urlParams.get("pageId");
    const schoolId = urlParams.get("schoolId");
    window.open(`/dashboard/${schoolId}/pages/${pageId}/versions`, "_blank");
  },
});
```

**User Experience:**
- Visible in editor toolbar
- Opens versions page in new tab
- Preserves editor state
- Allows quick version access during editing

### Restore Warning in Editor

When restoring a version:
1. User clicks "Restore" in versions page
2. Confirmation dialog appears:
   ```
   Are you sure you want to restore this version?
   The current version will be saved as a backup.
   ```
3. Upon confirmation, current state is saved
4. Selected version replaces current page
5. Editor can be refreshed to show restored content

## Multi-Tenant Isolation

**Critical Security Measures:**

1. **Tenant Scoping:**
   - All queries filter by `school` relationship
   - Version access restricted to school users
   - Backup access restricted to school users
   - No cross-school version visibility

2. **Access Control:**
   - `tenantAccess` enforced on all collections
   - User permissions verified on all endpoints
   - School ID required in all requests
   - Role-based restrictions applied

3. **Data Integrity:**
   - Versions linked to school AND page
   - Backups scoped to single school
   - Restore operations validate school ownership
   - No shared version/backup data

## Data Retention Policy

### Page Versions
- **Retention:** Indefinite
- **Reasoning:** Small JSON snapshots, valuable for audit trail
- **Cleanup:** Manual only, through admin interface
- **Storage Impact:** Minimal (text data only)

### Backup Snapshots
- **Nightly Backups:** 30 days
- **Manual Backups:** Indefinite (user-initiated)
- **Pre-Restore Backups:** Indefinite (safety critical)
- **Cleanup:** Automated for nightly, manual for others
- **Storage Impact:** Larger, but compressed JSON

### Media Versions (Optional)
- **Retention:** 90 days
- **Reasoning:** Large files, storage constraints
- **Cleanup:** Automated monthly
- **Storage Impact:** Significant if enabled

## Performance Considerations

### Versioning Impact

**On Page Save:**
- Additional database write for version
- Minimal latency (async operation)
- No blocking of user workflow
- No impact on page load times

**Optimization Strategies:**
- Version creation happens after page save completes
- Background job processing for version creation
- Indexed queries on `page` and `versionNumber`
- JSON storage efficient for snapshots

### Backup Impact

**On Nightly Job:**
- Runs during low-traffic hours (2 AM)
- Minimal database load (read-only queries)
- Compression for large datasets
- Cleanup prevents storage bloat

**Optimization Strategies:**
- Batch processing for multiple schools
- Limit queries to 1000 docs per collection
- Use database indexes for efficient queries
- Archive old backups to cold storage

## Error Handling

### Version Creation Failures

**Scenario:** Version creation fails during page save

**Handling:**
- Page save still completes successfully
- Error logged to console
- User is not notified (non-blocking)
- Manual version can be created later

**Prevention:**
- Try-catch blocks around version creation
- Validation before version save
- Database constraints prevent duplicates

### Restore Failures

**Scenario:** Restore operation fails mid-process

**Handling:**
- Pre-restore backup already created
- Partial restore is rolled back
- User notified of failure
- Option to retry restore

**Prevention:**
- Transaction-based restore operations
- Validation before restore begins
- Error messaging to user

### Backup Job Failures

**Scenario:** Nightly backup fails for a school

**Handling:**
- Error logged with school ID
- Other schools continue processing
- Admin notification email sent
- Retry on next scheduled run

**Prevention:**
- Individual try-catch per school
- Validation of data before backup
- Health check monitoring

## Best Practices

### For Administrators

1. **Regular Monitoring:**
   - Check backup status weekly
   - Verify nightly backups complete successfully
   - Review storage usage monthly
   - Test restore process quarterly

2. **Before Major Changes:**
   - Create manual backup
   - Document changes in backup description
   - Test changes in staging environment
   - Keep recent backups accessible

3. **Version Management:**
   - Review version history before restoring
   - Use version descriptions meaningfully
   - Compare versions before major restores
   - Keep audit trail of restore operations

### For Developers

1. **Version Hook Integration:**
   - Ensure hooks are registered on Pages collection
   - Test version creation in development
   - Verify user attribution works correctly
   - Handle edge cases (rapid saves, concurrent edits)

2. **Backup Job Deployment:**
   - Configure scheduler based on hosting platform
   - Set appropriate retention periods
   - Monitor job execution logs
   - Test backup and restore flows

3. **Error Handling:**
   - Log all failures comprehensively
   - Provide clear user error messages
   - Implement retry logic where appropriate
   - Monitor error rates in production

## Troubleshooting

### Versions Not Being Created

**Symptoms:**
- Page saves successfully but no version appears
- Version count not incrementing

**Diagnosis:**
- Check if `createPageVersion` hook is registered
- Verify PayloadCMS hooks configuration
- Review server logs for version creation errors
- Confirm user authentication is working

**Solutions:**
- Re-register hook in Pages collection config
- Ensure Payload is initialized before hook registration
- Add logging to hook for debugging
- Verify database permissions for version collection

### Backups Failing

**Symptoms:**
- Backup snapshots not appearing in list
- Backup status shows "failed"
- Error logs show backup job errors

**Diagnosis:**
- Check cron job configuration
- Review database connection in job
- Verify school data is accessible
- Check storage/memory constraints

**Solutions:**
- Verify cron schedule is correct
- Test job execution manually
- Increase timeout limits for large datasets
- Optimize queries with pagination

### Restore Not Working

**Symptoms:**
- Restore operation completes but content unchanged
- Error message during restore
- Partial content restoration

**Diagnosis:**
- Check restore endpoint authentication
- Verify backup/version data integrity
- Review restoration logs
- Confirm school ID matches

**Solutions:**
- Validate user permissions
- Test with smaller dataset
- Implement atomic transactions
- Add detailed error logging

## Security Considerations

### Access Control

- Version and backup access restricted by school
- User roles enforced (admin, editor permissions)
- No cross-tenant data access
- API endpoints require authentication

### Data Privacy

- Snapshots may contain sensitive data
- Encrypt backups at rest (database level)
- Secure transmission over HTTPS
- Audit logging for restore operations

### Backup Storage

- Store backups in secure database
- Consider encryption for sensitive schools
- Implement access logging
- Regular security audits

## Future Enhancements

### Planned Features

1. **Visual Block Diff:**
   - Side-by-side comparison of blocks
   - Highlighting of changed content
   - Preview of both versions simultaneously

2. **Selective Restore:**
   - Restore individual blocks from versions
   - Cherry-pick changes from backups
   - Merge functionality

3. **Version Annotations:**
   - User comments on versions
   - Tagging of significant versions
   - Collaborative review workflow

4. **Backup Scheduling:**
   - Custom backup schedules per school
   - Multiple backup frequencies
   - Retention policy customization

5. **Export/Import:**
   - Download backups as files
   - Import backups from other systems
   - Migration tools

6. **Analytics:**
   - Version frequency metrics
   - Restore operation tracking
   - Storage usage reports

## Integration Checklist

- [x] PageVersions collection created
- [x] BackupSnapshots collection created
- [x] MediaVersions collection created
- [x] createPageVersion hook implemented
- [x] Backup routes registered
- [x] Nightly backup job created
- [ ] Schedule nightly backup job (deployment-specific)
- [x] Page versions dashboard page created
- [x] Backups dashboard page created
- [x] API client methods implemented
- [x] Editor versions button added
- [x] Restore workflows tested
- [x] Multi-tenant isolation verified
- [x] Documentation completed

## Support

For issues or questions:
1. Check this documentation first
2. Review server logs for errors
3. Test in development environment
4. Verify database schema is correct
5. Contact development team if needed
