# Analytics & Reporting Engine Documentation

## Overview

The Analytics & Reporting Engine provides privacy-focused, multi-tenant website analytics for school websites. It tracks pageviews, user events, and generates daily summaries without using cookies.

## Architecture

### Data Model

**analytics_pageviews**
- `id`: Unique identifier
- `schoolId`: School reference (tenant isolation)
- `pageId`: Optional page reference
- `path`: URL path visited
- `sessionId`: Browser session identifier
- `referrer`: Referring URL
- `timestamp`: Visit timestamp

**analytics_events**
- `id`: Unique identifier
- `schoolId`: School reference (tenant isolation)
- `pageId`: Optional page reference
- `type`: Event type (click, scroll, search, form_submit, download)
- `value`: Event context (search query, element clicked, etc.)
- `sessionId`: Browser session identifier
- `timestamp`: Event timestamp

**analytics_sessions**
- `id`: Unique identifier
- `schoolId`: School reference (tenant isolation)
- `sessionId`: Unique session identifier
- `device`: Device type (desktop, mobile, tablet)
- `browser`: Browser name
- `referrer`: Initial referrer
- `startedAt`: Session start timestamp

**analytics_daily_summaries**
- `id`: Unique identifier
- `schoolId`: School reference (tenant isolation)
- `date`: Summary date
- `pageviews`: Total pageviews
- `uniqueVisitors`: Unique session count
- `topPages`: Array of {path, views} objects
- `topReferrers`: Array of {referrer, count} objects
- `deviceBreakdown`: Object with desktop, mobile, tablet counts

## How Tracking Works

### Client-Side Tracker

The lightweight tracker script (`tracker.js`) is injected into the frontend and:

1. **Generates Session ID**: Creates a unique identifier stored in localStorage (no cookies)
2. **Tracks Pageviews**: Automatically sends pageview events on page load
3. **Monitors Scroll Depth**: Tracks when users scroll to 25%, 50%, 75%, 100%
4. **Captures Clicks**: Records clicks on links and buttons
5. **Monitors Search**: Tracks search input (debounced for 3+ characters)
6. **Session End**: Records time spent before user leaves

**Size**: <1KB minified
**Privacy**: Cookie-free, uses localStorage only
**Performance**: Uses `navigator.sendBeacon()` for non-blocking requests

### Server-Side Collection

The `/analytics/collect` endpoint:

1. **Validates School**: Ensures schoolId exists
2. **Records Event**: Creates pageview or event record
3. **Manages Sessions**: Creates session on first pageview
4. **Forwards to GA4**: Optional forwarding if school has GA4 ID configured
5. **Tenant Isolation**: All data strictly scoped to schoolId

## Privacy & Compliance

### Cookie-Free Tracking
- Uses localStorage for session identification only
- No third-party cookies
- No cross-site tracking
- No personal data collection

### Data Collected
- **Anonymous**: Session IDs are randomly generated
- **Minimal**: Only path, event type, and timestamp
- **Scoped**: Data isolated per school tenant
- **Aggregated**: Daily summaries for performance

### GDPR/Privacy Considerations
- No IP addresses stored
- No user identification
- No tracking across sites
- Easy data deletion per school

## Dashboard Analytics

### Overview Page (`/dashboard/[schoolId]/analytics`)
- Total pageviews (30-day)
- Unique visitors count
- Average daily pageviews
- Top performing page
- Daily breakdown table

### Pages Analytics (`/dashboard/[schoolId]/analytics/pages`)
- Ranked list of all pages
- Total views per page
- Performance comparison

### Events Analytics (`/dashboard/[schoolId]/analytics/events`)
- Recent user interactions
- Event type breakdown
- Event values and context
- Timestamp information

## Daily Summary Generation

### Automated Job

The `generateDailySummaries()` function runs nightly to:

1. **Process Yesterday's Data**: Aggregates previous day's analytics
2. **Calculate Metrics**:
   - Total pageviews
   - Unique visitors (session count)
   - Top 10 pages by views
   - Top 10 referrers
   - Device breakdown (desktop/mobile/tablet)
3. **Store Summary**: Creates or updates daily summary record
4. **Per-School Execution**: Runs for every school independently

### Scheduling

Recommended scheduling methods:

**Option 1: Node Cron**
```javascript
import cron from "node-cron";
import { generateDailySummaries } from "./jobs/dailySummary";

// Run every night at 2 AM
cron.schedule("0 2 * * *", generateDailySummaries);
```

**Option 2: Fly.io Machines**
```toml
# fly.toml
[[services.machines]]
  schedule = "0 2 * * *"
  script = "node dist/jobs/dailySummary.js"
```

**Option 3: External Cron Service**
- Use services like cron-job.org
- Hit endpoint: `POST /jobs/daily-summary`
- Set authentication header

## Google Analytics 4 Integration

### Setup

1. **Add GA4 ID to School**:
   - Navigate to School settings in PayloadCMS admin
   - Add GA4 Measurement ID (format: `G-XXXXXXXXXX`)
   - Save school configuration

2. **Automatic Forwarding**:
   - All pageviews and events automatically forward to GA4
   - Maintains privacy-focused approach
   - Provides dual analytics (internal + GA4)

### Implementation

The `forwardToGA4()` function:
- Sends events to Google Analytics 4 Measurement Protocol
- Maps internal event types to GA4 event names
- Includes session context for correlation
- Handles errors silently (does not block internal tracking)

### Event Mapping

| Internal Event | GA4 Event Name |
|---------------|----------------|
| pageview | page_view |
| click | click |
| scroll | scroll |
| search | search |
| form_submit | form_submit |

## Interpreting Search Results

### Search Event Tracking

Search analytics capture:
- **Query Text**: What users searched for
- **Timestamp**: When search occurred
- **Session Context**: User's session for behavior analysis

### Common Patterns

1. **No Results**: Frequent searches with no clicks indicate missing content
2. **Popular Topics**: High-volume search terms show user interests
3. **Navigation**: Users searching for basic pages indicate navigation issues
4. **Typos**: Common misspellings can inform content optimization

### Best Practices

- Review top search queries weekly
- Create content for high-volume searches
- Fix navigation if users search for basic pages
- Monitor seasonal trends (admissions, events, etc.)

## API Endpoints

### POST /analytics/collect
Collects analytics events from tracker

**Request Body**:
```json
{
  "schoolId": "school_id_here",
  "eventType": "pageview",
  "path": "/about",
  "pageId": "optional_page_id",
  "value": "optional_context",
  "sessionId": "session_id_here",
  "referrer": "https://google.com"
}
```

**Response**: `{ success: true }`

### GET /analytics/summary/:schoolId
Retrieves daily summaries

**Query Parameters**:
- `startDate`: ISO date (optional)
- `endDate`: ISO date (optional)

**Response**: Array of daily summary objects

### GET /analytics/pageviews/:schoolId
Retrieves pageview records

**Query Parameters**:
- `startDate`: ISO date (optional)
- `endDate`: ISO date (optional)
- `limit`: Number of records (default: 100)

**Response**: Array of pageview objects

### GET /analytics/events/:schoolId
Retrieves event records

**Query Parameters**:
- `type`: Event type filter (optional)
- `startDate`: ISO date (optional)
- `endDate`: ISO date (optional)
- `limit`: Number of records (default: 100)

**Response**: Array of event objects

## Troubleshooting

### Missing Data

**Tracker Not Loading**:
- Verify tracker script is injected in frontend layout
- Check ANALYTICS_SCHOOL_ID is set correctly
- Inspect browser console for errors

**No Pageviews Recorded**:
- Confirm backend `/analytics/collect` endpoint is accessible
- Check CORS configuration allows frontend domain
- Verify schoolId exists in database

**Sessions Not Created**:
- Check localStorage is available in user's browser
- Verify session creation logic in tracker
- Review server logs for errors

### Incorrect Counts

**Duplicate Pageviews**:
- Check for multiple tracker script injections
- Verify SPA navigation isn't triggering duplicates
- Review session ID generation logic

**Missing Events**:
- Confirm event selectors match DOM structure
- Check event listeners are attaching correctly
- Verify debounce timers for search tracking

### Performance Issues

**Slow Dashboard**:
- Reduce date range for large datasets
- Use daily summaries instead of raw pageviews
- Add database indexes on timestamp fields

**High Database Load**:
- Implement rate limiting on collect endpoint
- Archive old analytics data periodically
- Optimize daily summary queries

## Weekly Email Reports

### Implementation (Future Enhancement)

Recommended structure for weekly reports:

1. **Summary Metrics**:
   - Total visitors (week over week change)
   - Total pageviews (week over week change)
   - Most popular pages
   - Top referral sources

2. **Insights**:
   - Traffic trends (up/down patterns)
   - New visitor sources
   - Content performance highlights
   - Recommended actions

3. **Delivery**:
   - Email to school admin contacts
   - PDF attachment with charts
   - Link to full dashboard

### Email Template Structure

```
Subject: Weekly Analytics Report - [School Name]

This Week: [Date Range]

📊 Overview
- Visitors: [count] ([+/-]% from last week)
- Pageviews: [count] ([+/-]% from last week)
- Top Page: [page path]

🔥 Top Content
1. [Page] - [views] views
2. [Page] - [views] views
3. [Page] - [views] views

🌐 Traffic Sources
1. [Referrer] - [count] visits
2. [Referrer] - [count] visits
3. [Referrer] - [count] visits

View Full Analytics: [Dashboard Link]
```

## Best Practices

### Data Retention

- **Raw Events**: Keep 90 days, then archive or delete
- **Daily Summaries**: Keep indefinitely for historical trends
- **Sessions**: Archive after 30 days of inactivity

### Performance

- Use daily summaries for dashboard visualizations
- Index timestamp fields for fast queries
- Batch insert analytics data where possible
- Cache popular queries (top pages, referrers)

### Privacy

- Never store personally identifiable information
- Anonymize session IDs if exporting data
- Provide clear privacy policy for users
- Honor Do Not Track headers if required

### Monitoring

- Alert on unusual traffic spikes (potential attacks)
- Monitor tracker script load times
- Track API endpoint error rates
- Review daily summary job success

## Integration Checklist

- [x] Backend collections created
- [x] Analytics routes registered
- [x] Tracker script created
- [x] Frontend injection configured
- [x] Dashboard pages implemented
- [x] Daily summary job created
- [ ] Schedule daily summary job
- [ ] Configure GA4 forwarding (optional)
- [ ] Set up weekly email reports (future)
- [ ] Add data archival strategy
- [ ] Implement rate limiting
- [ ] Create backup strategy

## Support

For questions or issues:
1. Check this documentation first
2. Review server logs for errors
3. Test tracker in browser console
4. Verify tenant isolation is working
5. Contact development team if needed
