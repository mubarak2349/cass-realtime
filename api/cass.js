import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const data = await kv.get('cass-store');
      res.status(200).json(data || {});
    } catch (error) {
      res.status(500).json({ error: 'Failed to load data' });
    }
  } else if (req.method === 'POST') {
    try {
      const body = req.body;
      const existing = await kv.get('cass-store') || {};
      const updated = { ...existing, ...body };
      await kv.set('cass-store', updated);
      res.status(200).json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to save data' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
