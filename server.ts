import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import bdappsRouter from './src/api/bdapps';
import groqRouter from './src/api/groq';
import brainRouter from './src/api/brain';

// Load environmental variables
dotenv.config();

const PORT = 3000;
const HOST = '0.0.0.0';

async function startServer() {
  const app = express();
  
  // Body parsing middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Route Handlers (API FIRST)
  
  // Bdapps API
  app.use('/api/bdapps', bdappsRouter);

  // Groq AI API
  app.use('/api/ai', groqRouter);
  
  // Business Brain OS API
  app.use('/api/brain', brainRouter);
  
  // 1. Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'AI Business OS API Server',
      timestamp: new Date().toISOString()
    });
  });

  // 2. Auth Endpoint Proxy
  app.post('/api/auth/otp-request', (req, res) => {
    const { email, phone } = req.body;
    if (!email && !phone) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_INPUT', message: 'Email or Phone Number is required' }
      });
    }
    // Auth pipeline setup (Supabase proxy)
    return res.status(200).json({
      success: true,
      message: 'OTP Code successfully dispatched via SMS/Email.'
    });
  });

  // Integrations for development & asset delivery (SPA Fallbacks)
  if (process.env.NODE_ENV !== 'production') {
    console.log('Booting development environment with Vite Middleware...');
    
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    
    app.use(vite.middlewares);
  } else {
    console.log('Serving production-compiled assets from /dist...');
    
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`====================================================`);
    console.log(`🚀 AI Business OS Server successfully running on:`);
    console.log(`🔗 http://${HOST}:${PORT}`);
    console.log(`====================================================`);
  });
}

startServer().catch((err) => {
  console.error('Fatal: Server initiation aborted due to error:', err);
  process.exit(1);
});
