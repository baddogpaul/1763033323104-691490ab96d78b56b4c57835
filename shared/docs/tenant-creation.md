# 🏫 TENANT CREATION GUIDE

## Overview
This guide explains how to create a new school (tenant) in the multi-tenant CMS system.

## Prerequisites
- Backend server running
- Admin access to PayloadCMS
- Domain ready for the school

## Step-by-Step Process

### 1. Create School Record

Access PayloadCMS admin at `http://localhost:3000/admin`

Navigate to **Schools** collection and click **Create New**

Fill in required fields:

**Basic Information**
- **School Name**: Full name of the school (e.g., "Greenwood High School")
- **URL Slug**: URL-safe identifier (e.g., "greenwood-high")
- **Primary Domain**: Full domain name (e.g., "greenwood.edu")

**Branding**
- **Active Theme**: Select or create a theme
- **School Logo**: Upload school logo image

**Administration**
- **School Administrators**: Assign admin users

Click **Save**

### 2. Create Theme (Optional)

If creating a custom theme:

Navigate to **Themes** collection and click **Create New**

Configure theme settings:

**Basic**
- **Theme Name**: Descriptive name (e.g., "Greenwood Blue")
- **School**: Select the school (or leave empty for global theme)

**Colors**
- **Primary Color**: Main brand color (hex code)
- **Secondary Color**: Supporting color
- **Accent Color**: Highlight color
- **Background Color**: Page background
- **Text Color**: Default text color

**Typography**
- **Heading Font**: Font for headings
- **Body Font**: Font for body text

Click **Save**

### 3. Create Admin User

Navigate to **Users** collection and click **Create New**

Fill in user details:

**Account Information**
- **Email**: User email address
- **Password**: Secure password
- **Full Name**: User full name

**Authorization**
- **User Role**: Select "School Admin"
- **School**: Select the school created in step 1

Click **Save**

### 4. Create First Page

Navigate to **Pages** collection and click **Create New**

Configure page:

**Basic Information**
- **Page Title**: Page title (e.g., "Home")
- **URL Slug**: Page URL (e.g., "home" or "index")
- **School**: Select the school

**Content**
- **Page Blocks**: Add blocks using the block editor

**Publishing**
- **Status**: Select "Draft" or "Published"

Click **Save**

### 5. Configure DNS

Point the school domain to your hosting:

**For Development**
- Add entry to `/etc/hosts`:
  ```
  127.0.0.1 greenwood.edu
  ```

**For Production**
- Create A record pointing to your server IP
- Or CNAME record pointing to your deployment domain

### 6. Test Access

Visit the school domain:
```
http://greenwood.edu/home
```

Verify:
- Domain resolves correctly
- Theme is applied
- Page content displays
- All blocks render properly

## Common Issues

### Domain Not Resolving
**Problem**: School domain does not load
**Solution**: 
- Check DNS configuration
- Verify domain field in Schools collection
- Check middleware is running

### Theme Not Applied
**Problem**: Default theme shows instead of school theme
**Solution**:
- Verify theme is assigned to school
- Check theme colors are set correctly
- Clear browser cache

### Access Denied
**Problem**: User cannot access school content
**Solution**:
- Verify user school relationship
- Check user role permissions
- Ensure RLS policies are correct

## Advanced Configuration

### Custom Navigation
Edit school record and add custom navigation structure

### Multiple Domains
Add additional domains in school configuration for multi-domain support

### Subdomain Setup
Configure subdomain routing in middleware for tenant isolation

## Checklist

Before launching a new school tenant:

- [ ] School record created with all required fields
- [ ] Theme created and assigned
- [ ] Admin user created and tested
- [ ] At least one page created
- [ ] DNS configured and tested
- [ ] Theme applied correctly
- [ ] All blocks rendering properly
- [ ] Logo displaying correctly
- [ ] Navigation working
- [ ] Mobile responsive testing complete
