import Groq from 'groq-sdk';
import { createClient } from '@supabase/supabase-js';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function generateChatResponse(
  messages: ChatMessage[],
  model: string = 'llama-3.1-8b-instant',
  temperature: number = 0.7,
  retries: number = 3
): Promise<string> {
  let attempt = 0;
  while (attempt < retries) {
    try {
      const chatCompletion = await groq.chat.completions.create({
        messages,
        model,
        temperature,
      });
      
      return chatCompletion.choices[0]?.message?.content || '';
    } catch (error: any) {
      attempt++;
      console.error(`Groq API Error (Attempt ${attempt}/${retries}):`, error.message);
      if (attempt >= retries) {
        throw new Error('Failed to generate response from Groq AI after multiple attempts.');
      }
      // Backoff before retrying
      await new Promise(res => setTimeout(res, 1000 * Math.pow(2, attempt)));
    }
  }
  return '';
}

export async function generateChatStream(
  messages: ChatMessage[],
  model: string = 'llama-3.1-8b-instant',
  temperature: number = 0.7,
  retries: number = 3
): Promise<any> {
  let attempt = 0;
  while (attempt < retries) {
    try {
      return await groq.chat.completions.create({
        messages,
        model,
        temperature,
        stream: true,
      });
    } catch (error: any) {
      attempt++;
      console.error(`Groq API Error (Streaming Attempt ${attempt}/${retries}):`, error.message);
      if (attempt >= retries) {
        throw new Error('Failed to generate streaming response from Groq AI after multiple attempts.');
      }
      await new Promise(res => setTimeout(res, 1000 * Math.pow(2, attempt)));
    }
  }
}

// Database helper functions
export async function getChatHistory(userId: string, chatId: string) {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('chat_id', chatId)
    .order('timestamp', { ascending: true });

  if (error) {
    console.error('Supabase getChatHistory Error:', error);
    return [];
  }

  return data;
}

export async function saveMessage(chatId: string, role: string, content: string) {
  const { error } = await supabase
    .from('messages')
    .insert({
      chat_id: chatId,
      role,
      content,
    });

  if (error) {
    console.error('Supabase saveMessage Error:', error);
    // Ignore error so it doesn't crash the chat flow if tables don't exist
  }
}

export async function createChat(userId: string, agentType: string, title: string) {
  const { data, error } = await supabase
    .from('chat_history')
    .insert({
      user_id: userId,
      agent_type: agentType,
      title,
    })
    .select('id')
    .single();

  if (error) {
    console.error('Supabase createChat Error:', error);
    // Fallback to random UUID if table doesn't exist
    return 'fallback-' + Date.now();
  }

  return data.id;
}
