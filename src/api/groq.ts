import express from 'express';
import { generateChatStream, generateChatResponse, getChatHistory, saveMessage, createChat, ChatMessage } from '../lib/groq';
import { createClient } from '@supabase/supabase-js';

const router = express.Router();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// In-memory rate limiting simple implementation
const rateLimits = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(userId: string) {
  const limit = 50; // requests per window
  const windowMs = 60 * 1000; // 1 minute
  const now = Date.now();

  let userRateData = rateLimits.get(userId);
  if (!userRateData || userRateData.resetTime < now) {
    userRateData = { count: 0, resetTime: now + windowMs };
  }

  if (userRateData.count >= limit) {
    return false;
  }

  userRateData.count += 1;
  rateLimits.set(userId, userRateData);
  return true;
}

// 1. Chat Completion & Streaming
router.post('/chat', async (req, res) => {
  try {
    const { userId, chatId, messages, agentType, systemPrompt } = req.body;

    if (!userId || !messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'userId and messages array are required' });
    }

    if (!checkRateLimit(userId)) {
      return res.status(429).json({ error: 'Too many requests. Please try again later.' });
    }

    let currentChatId = chatId;
    
    // Create new chat if not provided
    if (!currentChatId) {
      currentChatId = await createChat(userId, agentType || 'general', 'New Chat');
    }

    // Save the incoming user message
    const lastMessage = messages[messages.length - 1];
    if (lastMessage.role === 'user') {
      await saveMessage(currentChatId, 'user', lastMessage.content);
    }

    // Prepare system prompt based on agent type
    const systemPrompts: Record<string, string> = {
      'coach': 'You are an AI Business Coach. Guide the user strategically.',
      'marketing': 'You are an AI Marketing Assistant. Suggest creative campaigns.',
      'sales': 'You are an AI Sales Expert. Help close deals and optimize funnels.',
      'general': 'You are a helpful AI Assistant.',
    };

    const prompt = systemPrompt || systemPrompts[agentType || 'general'] || systemPrompts['general'];
    const formattedMessages: ChatMessage[] = [
      { role: 'system', content: prompt },
      ...messages.map((m: any) => {
        // Placeholder for future Image Analysis support
        // Groq llama-3.2-11b-vision-preview supports multimodal inputs
        if (m.imageUrl) {
           return {
             role: m.role,
             content: `[Image Placeholder] ${m.content}`
           };
        }
        return m;
      })
    ];

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const stream = await generateChatStream(formattedMessages);
    let fullResponse = '';

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      fullResponse += content;
      res.write(`data: ${JSON.stringify({ content })}\n\n`);
    }

    res.write('data: [DONE]\n\n');
    res.end();

    // Save assistant response
    if (fullResponse) {
      await saveMessage(currentChatId, 'assistant', fullResponse);
    }

  } catch (error: any) {
    console.error('Groq Chat Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 2. Generate Chat Title
router.post('/title', async (req, res) => {
  try {
    const { userId, chatId, messages } = req.body;
    
    if (!userId || !chatId || !messages || messages.length === 0) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }
    
    const formattedMessages: ChatMessage[] = [
      { role: 'system', content: 'You are an expert copywriter. Generate a concise, 3-5 word title for the following conversation. Reply ONLY with the title. Do not use quotes.' },
      { role: 'user', content: JSON.stringify(messages.slice(-3)) }
    ];
    
    let title = await generateChatResponse(formattedMessages, 'llama-3.1-8b-instant', 0.5);
    title = title.replace(/['"]/g, '').trim();
    
    await supabase.from('chat_history').update({ title }).eq('id', chatId);
    
    res.json({ success: true, title });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Suggestions
router.post('/suggestions', async (req, res) => {
  try {
    const { context, agentType } = req.body;
    
    const formattedMessages: ChatMessage[] = [
      { role: 'system', content: `You are an AI generating suggestions for a ${agentType} context. Return a JSON array of 3 strings representing suggested questions.` },
      { role: 'user', content: context || 'Provide general suggestions' }
    ];
    
    const response = await generateChatResponse(formattedMessages, 'llama-3.1-8b-instant', 0.8);
    let suggestions = [];
    try {
      suggestions = JSON.parse(response);
    } catch {
      suggestions = ['How can I grow my business?', 'Give me a marketing strategy.', 'Help me analyze my sales.'];
    }
    
    res.json({ success: true, suggestions });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Fetch Chat History
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const { data, error } = await supabase
      .from('chat_history')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });
      
    if (error) {
       console.error('Supabase chat_history error:', error);
       return res.json({ success: true, histories: [] });
    }
    
    res.json({ success: true, histories: data });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/history/:userId/:chatId', async (req, res) => {
  try {
    const { chatId } = req.params;
    
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('chat_id', chatId)
      .order('timestamp', { ascending: true });
      
    if (error) {
       console.error('Supabase messages error:', error);
       return res.json({ success: true, messages: [] });
    }
    
    res.json({ success: true, messages: data });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
