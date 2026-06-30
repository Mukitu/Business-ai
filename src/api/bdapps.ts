import express from 'express';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// Initialize Supabase Admin Client
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''; // TODO: Ensure this is set in production
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Bdapps Environment Variables
const BDAPPS_APP_ID = process.env.BDAPPS_APP_ID || '';
const BDAPPS_APP_PASSWORD = process.env.BDAPPS_APP_PASSWORD || '';
const BDAPPS_SUBSCRIPTION_URL = process.env.BDAPPS_SUBSCRIPTION_URL || 'https://developer.bdapps.com/subscription/send';
const BDAPPS_STATUS_URL = process.env.BDAPPS_STATUS_URL || 'https://developer.bdapps.com/subscription/getStatus';
const BDAPPS_OTP_REQUEST_URL = process.env.BDAPPS_OTP_REQUEST_URL || 'https://developer.bdapps.com/otp/request';
const BDAPPS_OTP_VERIFY_URL = process.env.BDAPPS_OTP_VERIFY_URL || 'https://developer.bdapps.com/otp/verify';
const BDAPPS_NOTIFY_URL = process.env.BDAPPS_NOTIFY_URL || 'https://developer.bdapps.com/subscription/notify';
const BDAPPS_BASESIZE_URL = process.env.BDAPPS_BASESIZE_URL || 'https://developer.bdapps.com/subscription/query-base';
const BDAPPS_CALLBACK_URL = process.env.BDAPPS_CALLBACK_URL || 'https://aibusinessai.vercel.app/api/bdapps/subscription/notify';

// Generic helper to handle bdapps API requests
async function bdappsRequest(url: string, payload: any) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        applicationId: BDAPPS_APP_ID,
        password: BDAPPS_APP_PASSWORD,
        ...payload,
      }),
    });
    return await response.json();
  } catch (error) {
    console.error(`Bdapps API Error (${url}):`, error);
    throw error;
  }
}

// 1. Subscribe
router.post('/subscription', async (req, res) => {
  try {
    const { userId, phone } = req.body;
    if (!userId || !phone) {
      return res.status(400).json({ success: false, error: 'User ID and phone number are required.' });
    }

    const initResponse = await bdappsRequest(BDAPPS_SUBSCRIPTION_URL, {
      action: '1', // 1 for subscribe
      subscriberId: phone,
    });

    if (initResponse && initResponse.statusCode === 'S1000') {
      await supabase.from('subscriptions').insert({
        user_id: userId,
        subscriber_id: phone,
        subscription_status: 'pending',
        subscription_provider: 'bdapps',
      });
      return res.json({ success: true, message: 'Subscription initiated.', data: initResponse });
    }
    return res.status(400).json({ success: false, error: 'Failed to initiate subscription', details: initResponse });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Unsubscribe
router.post('/unsubscribe', async (req, res) => {
  try {
    const { userId, phone } = req.body;
    if (!userId || !phone) {
      return res.status(400).json({ success: false, error: 'User ID and phone number are required.' });
    }

    const cancelResponse = await bdappsRequest(BDAPPS_SUBSCRIPTION_URL, {
      action: '0', // 0 for unsubscribe
      subscriberId: phone,
    });

    if (cancelResponse && cancelResponse.statusCode === 'S1000') {
      await supabase.from('subscriptions').update({
        subscription_status: 'cancelled',
      }).eq('user_id', userId).eq('subscriber_id', phone);

      return res.json({ success: true, message: 'Subscription cancelled.', data: cancelResponse });
    }
    return res.status(400).json({ success: false, error: 'Failed to cancel subscription', details: cancelResponse });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// 3. Check Status
router.post('/status', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ success: false, error: 'Phone number is required.' });
    }

    const statusResponse = await bdappsRequest(BDAPPS_STATUS_URL, {
      subscriberId: phone,
    });

    return res.json({ success: true, data: statusResponse });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Request OTP
router.post('/otp/request', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ success: false, error: 'Phone number is required.' });
    }

    const otpResponse = await bdappsRequest(BDAPPS_OTP_REQUEST_URL, {
      subscriberId: phone,
    });

    return res.json({ success: true, data: otpResponse });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// 5. Verify OTP
router.post('/otp/verify', async (req, res) => {
  try {
    const { referenceNo, otp } = req.body;
    if (!referenceNo || !otp) {
      return res.status(400).json({ success: false, error: 'referenceNo and otp are required.' });
    }

    const verifyResponse = await bdappsRequest(BDAPPS_OTP_VERIFY_URL, {
      referenceNo,
      otp,
    });

    return res.json({ success: true, data: verifyResponse });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// 6. Notification Webhook
router.post('/subscription/notify', async (req, res) => {
  try {
    const payload = req.body;
    console.log('Bdapps Webhook Received:', payload);

    if (!payload.subscriberId || !payload.status) {
      return res.status(400).json({ success: false, error: 'Invalid payload.' });
    }

    let newStatus = 'inactive';
    if (payload.status === 'REGISTERED') {
      newStatus = 'active';
    } else if (payload.status === 'UNREGISTERED') {
      newStatus = 'cancelled';
    } else if (payload.status === 'PENDING') {
      newStatus = 'pending';
    }

    const { data: existingSub } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('subscriber_id', payload.subscriberId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (existingSub) {
      await supabase.from('subscriptions').update({
        subscription_status: newStatus,
        last_notification: new Date().toISOString(),
        subscription_start: newStatus === 'active' && existingSub.subscription_status !== 'active' 
          ? new Date().toISOString() 
          : existingSub.subscription_start,
      }).eq('id', existingSub.id);
    }

    return res.status(200).json({ success: true, message: 'Webhook processed.' });
  } catch (error: any) {
    console.error('Bdapps Webhook Error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
