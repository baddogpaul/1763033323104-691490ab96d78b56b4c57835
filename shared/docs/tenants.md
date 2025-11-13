# 🏫 TENANT MANAGEMENT DOCUMENTATION

## Overview

The multi-tenant architecture allows 300-500 schools to operate independently on a shared infrastructure.

## Creating a New School

### 1. Access PayloadCMS Admin
Navigate to `http://localhost:3000/admin`

### 2. Create School Record
- School Name: Full name
- URL Slug: URL-safe identifier
- Primary Domain: Full domain name
- Active Theme: Select theme
- School Logo: Upload logo

### 3. Create Theme (Optional)
Configure custom colors and typography for the school.

### 4. Create Admin User
- Full Name
- Email
- Password
- Role: School Admin
- School: Select created school

### 5. Create First Page
- Page Title
- URL Slug
- Blocks: Add content blocks
- Status: Draft or Published

### 6. Configure DNS
Point domain to hosting infrastructure.

## Tenant Resolution

The middleware resolves tenants based on domain:
1. Extract domain from request headers
2. Query Schools collection
3. Return school configuration
4. Inject tenant data into request headers

## Data Isolation

All collections enforce tenant isolation through:
- Relationship to Schools collection
- Access control rules
- Automatic filtering on queries
- Row-level security in database
