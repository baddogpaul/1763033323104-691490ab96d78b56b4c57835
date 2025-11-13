# AWS Infrastructure Guide

## Components

### 1. EC2 Instance (Backend)
- Instance Type: t3.medium
- OS: Amazon Linux 2
- Security Group: Allow ports 3000 (HTTP), 22 (SSH)

### 2. RDS PostgreSQL (Database)
- Instance Class: db.t3.micro
- Engine: PostgreSQL 15
- Multi-AZ: No (for development)

### 3. S3 Bucket (Media Storage)
- Bucket Name: school-cms-media
- Public Access: Blocked
- Versioning: Enabled

### 4. CloudFront (CDN)
- Origin: S3 bucket
- Price Class: Use Only North America and Europe

### 5. Route 53 (DNS)
- Hosted Zone: schoolcms.com
- Records: A records for subdomains

## Deployment Steps

1. Launch EC2 instance
2. Create RDS database
3. Configure S3 bucket
4. Set up CloudFront distribution
5. Configure Route 53 DNS
6. Deploy backend application
7. Configure environment variables
8. Test multi-tenant routing
