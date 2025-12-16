import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  // Simple API endpoint - extend this with your routes
  res.status(200).json({ message: 'API is working', path: req.url });
}
