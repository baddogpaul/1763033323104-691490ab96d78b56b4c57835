import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend server is running' });
});

// Tenant lookup endpoint
app.get('/api/tenants/:domain', (req, res) => {
  const { domain } = req.params;
  // Mock tenant data - replace with actual database lookup
  const tenants = {
    'school1.localhost': {
      id: 'school1',
      name: 'School One',
      slug: 'school1',
      domain: 'school1.localhost'
    },
    'school2.localhost': {
      id: 'school2',
      name: 'School Two',
      slug: 'school2',
      domain: 'school2.localhost'
    }
  };

  const tenant = tenants[domain];
  if (tenant) {
    res.json(tenant);
  } else {
    res.status(404).json({ error: 'Tenant not found' });
  }
});

// Page lookup endpoint
app.get('/api/tenants/:tenant/pages/:slug', (req, res) => {
  const { tenant, slug } = req.params;
  // Mock page data - replace with actual database lookup
  res.json({
    id: '1',
    slug,
    tenant,
    title: `Page: ${slug}`,
    content: {
      blocks: []
    }
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
