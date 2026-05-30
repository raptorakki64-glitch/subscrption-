import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { SUBSCRIPTION_TIERS, CATEGORIES, PRODUCTS, CCTV_CAMERAS, INITIAL_DISPATCHES } from './src/data/mockData';
import { UserProfile, Order, DispatchItem, CartItem } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // In-memory Database for the session
  let userSession: UserProfile = {
    name: 'Akash Kumar',
    email: 'raptor.akki.64@gmail.com',
    tier: 'Pro', // Default to active 'Pro' tier for smooth initial preview, user can change/upgrade in dashboard/memberships!
    joinedAt: 'November 12, 2025',
    billingFrequency: 'Annual',
    dispatchPreference: 'Wednesday morning contactless drop',
    address: 'Elite Enclave, Block C4, Gurugram, India',
    phone: '+91 98765 43210'
  };

  let orders: Order[] = [
    {
      id: 'ORD-9428',
      date: 'May 28, 2026',
      items: [
        {
          product: PRODUCTS[0], // Royal Alphonso Box
          quantity: 1
        },
        {
          product: PRODUCTS[4], // Prestige Microgreens
          quantity: 1
        }
      ],
      totalAmount: 19600,
      status: 'In Transit',
      address: 'Elite Enclave, Block C4, Gurugram, India',
      dispatchWeek: 'Week 22 Estate Harvest Crate'
    },
    {
      id: 'ORD-9102',
      date: 'May 14, 2026',
      items: [
        {
          product: PRODUCTS[2], // Japanese Crown Cantaloupe
          quantity: 1
        }
      ],
      totalAmount: 22000,
      status: 'Delivered',
      address: 'Elite Enclave, Block C4, Gurugram, India',
      dispatchWeek: 'Week 20 Estate Harvest Crate'
    }
  ];

  let dispatches: DispatchItem[] = [...INITIAL_DISPATCHES];

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Get pricing plans
  app.get('/api/plans', (req, res) => {
    res.json(SUBSCRIPTION_TIERS);
  });

  // Get categories
  app.get('/api/categories', (req, res) => {
    res.json(CATEGORIES);
  });

  // Get premium products
  app.get('/api/products', (req, res) => {
    res.json(PRODUCTS);
  });

  // User Profile Endpoints
  app.get('/api/profile', (req, res) => {
    res.json(userSession);
  });

  app.post('/api/profile', (req, res) => {
    const { name, email, address, phone, dispatchPreference, tier } = req.body;
    if (name !== undefined) userSession.name = name;
    if (email !== undefined) userSession.email = email;
    if (address !== undefined) userSession.address = address;
    if (phone !== undefined) userSession.phone = phone;
    if (dispatchPreference !== undefined) userSession.dispatchPreference = dispatchPreference;
    if (tier !== undefined) {
      userSession.tier = tier;
      if (!userSession.joinedAt) {
        userSession.joinedAt = new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    }
    res.json({ success: true, profile: userSession });
  });

  // Reset core status (for premium demonstration)
  app.post('/api/profile/cancel', (req, res) => {
    userSession.tier = null;
    res.json({ success: true, profile: userSession });
  });

  // CCTV Cameras List
  app.get('/api/cctv', (req, res) => {
    // Generate randomized metrics like noise/FPS slightly to simulate dynamic video feeds
    const modifiedCams = CCTV_CAMERAS.map(cam => ({
      ...cam,
      fps: Math.floor(Math.random() * 3) + 28, // 28-31 Dynamic FPS
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false })
    }));
    res.json(modifiedCams);
  });

  // Orders list
  app.get('/api/orders', (req, res) => {
    res.json(orders);
  });

  // Create new order
  app.post('/api/orders', (req, res) => {
    const { items, totalAmount, dispatchWeek } = req.body;

    if (!userSession.tier) {
      return res.status(403).json({ error: 'Only subscribed estate members are authorized to create custom orders.' });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Empty item catalog selection.' });
    }

    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      items: items as CartItem[],
      totalAmount: totalAmount || 0,
      status: 'Confirmed',
      address: userSession.address || 'Signature Estate, Block B-4, DLF Phase 1, Gurugram',
      dispatchWeek: dispatchWeek || 'Next Available Estate Dispatch'
    };

    orders.unshift(newOrder);

    // Also add to current dispatch preview if desired
    const nextDefDispatch = dispatches.find(d => d.status === 'Preparing');
    if (nextDefDispatch) {
      items.forEach((ci: CartItem) => {
        nextDefDispatch.items.push({
          name: ci.product.name,
          qty: `${ci.quantity}x (${ci.product.unit})`
        });
      });
    }

    res.json({ success: true, order: newOrder });
  });

  // Dispatches
  app.get('/api/dispatches', (req, res) => {
    res.json(dispatches);
  });

  app.post('/api/dispatches/preference', (req, res) => {
    const { preference } = req.body;
    if (preference) {
      userSession.dispatchPreference = preference;
      res.json({ success: true, preference });
    } else {
      res.status(400).json({ error: 'Preference details are empty.' });
    }
  });

  // Integrate Vite Dev Server in Development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets compiled in dist/
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Elite Backend] Premium Estate Service running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('[Elite Backend] Bootup Crash:', err);
});
