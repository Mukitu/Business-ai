import express from 'express';
import { createClient } from '@supabase/supabase-js';
import { generateChatResponse, ChatMessage } from '../lib/groq';

const router = express.Router();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// 1. Get or Create Business Brain Profile
router.get('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    let { data, error } = await supabase.from('business_brain').select('*').eq('user_id', userId).single();
    
    if (error || !data) {
      // Create empty profile
      const newProfile = {
        user_id: userId,
        business_name: 'My Business',
        industry: 'General',
        products: [],
        services: [],
        target_customers: [],
        business_goals: [],
        sales_history: [],
        offers: [],
        pricing: [],
        competitors: [],
        swot: {},
        kpis: { overall: 85, sales: 92, marketing: 78, finance: 88, customer: 95, growth: 72 }
      };
      
      try {
        const { data: inserted, error: insertError } = await supabase.from('business_brain').insert(newProfile).select().single();
        if (!insertError && inserted) {
          data = inserted;
        } else {
          data = newProfile;
        }
      } catch (e) {
        data = newProfile;
      }
    }
    
    res.json({ success: true, profile: data });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update Business Brain Profile
router.post('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const updates = req.body;
    
    const { data, error } = await supabase.from('business_brain')
      .update(updates)
      .eq('user_id', userId)
      .select()
      .single();
      
    if (error) throw error;
    res.json({ success: true, profile: data });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Helper to fetch brain context
async function getBrainContext(userId: string) {
  const { data } = await supabase.from('business_brain').select('*').eq('user_id', userId).single();
  if (!data) return "No specific business context available.";
  return `Business Context:
Name: ${data.business_name}
Industry: ${data.industry}
Products: ${JSON.stringify(data.products)}
Services: ${JSON.stringify(data.services)}
Target Customers: ${JSON.stringify(data.target_customers)}
Goals: ${JSON.stringify(data.business_goals)}
Marketing Strategy: ${data.marketing_strategy || 'None'}
Brand Voice: ${data.brand_voice || 'Professional'}
Competitors: ${JSON.stringify(data.competitors)}
`;
}

// 2. Multi-Agent Council Chat
router.post('/chat', async (req, res) => {
  try {
    const { userId, prompt } = req.body;
    if (!userId || !prompt) return res.status(400).json({ error: 'Missing userId or prompt' });
    
    const context = await getBrainContext(userId);
    
    const systemPrompt = `You are the ultimate AI Business Operating System. You contain a council of expert agents: CEO, Marketing Manager, Sales Manager, Financial Advisor, Strategy Expert, and Customer Support Manager.
    
${context}

When the user asks a question or presents a problem:
1. Reason internally by simulating a quick discussion among the relevant agents.
2. Provide a single, cohesive, unified final answer representing the best consensus of the executive team.

Format your response exactly like this:
<internal_reasoning>
[Agent Name]: [Brief insight]
[Agent Name]: [Brief insight]
...
</internal_reasoning>

<final_answer>
[The comprehensive, professional, CEO-level response to the user, formatted in Markdown]
</final_answer>`;

    const messages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: prompt }
    ];

    const aiResponse = await generateChatResponse(messages, 'llama-3.3-70b-versatile', 0.7);
    
    // Save to some memory or chat history if needed...
    
    res.json({ success: true, response: aiResponse });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Business Intelligence
router.post('/intel', async (req, res) => {
  try {
    const { userId, type } = req.body; // e.g., 'SWOT', 'Competitor Analysis', 'Growth Opportunities'
    const context = await getBrainContext(userId);
    
    const messages: ChatMessage[] = [
      { role: 'system', content: `You are an elite Business Strategy AI. Based on the following business context, generate a detailed ${type}.\n\n${context}\n\nFormat your response in clean Markdown with clear headings and bullet points. Do not include introductory filler.` },
      { role: 'user', content: `Generate my ${type}.` }
    ];
    
    const intel = await generateChatResponse(messages, 'llama-3.1-8b-instant', 0.6);
    res.json({ success: true, intel });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Daily Mission
router.post('/mission', async (req, res) => {
  try {
    const { userId } = req.body;
    const context = await getBrainContext(userId);
    
    const messages: ChatMessage[] = [
      { role: 'system', content: `You are a CEO's Chief of Staff. Based on the business context, generate a daily mission plan.\n\n${context}\n\nReturn EXACTLY a JSON object with the following schema, no markdown blocks, no extra text:\n{\n  "priorities": ["item1", "item2"],\n  "salesTasks": ["task1"],\n  "marketingTasks": ["task1"],\n  "growthTasks": ["task1"],\n  "customerFollowUps": ["task1"]\n}` },
      { role: 'user', content: `Generate today's mission.` }
    ];
    
    let missionText = await generateChatResponse(messages, 'llama-3.1-8b-instant', 0.5);
    missionText = missionText.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const mission = JSON.parse(missionText);
    
    // Save to daily_missions
    const { data, error } = await supabase.from('daily_missions').insert({
      user_id: userId,
      priorities: mission.priorities || [],
      sales_tasks: mission.salesTasks || [],
      marketing_tasks: mission.marketingTasks || [],
      growth_tasks: mission.growthTasks || [],
      customer_follow_ups: mission.customerFollowUps || []
    }).select().single();
    
    if (error) throw error;
    
    res.json({ success: true, mission: data });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Decision Engine
router.post('/decision', async (req, res) => {
  try {
    const { userId, scenario } = req.body;
    const context = await getBrainContext(userId);
    
    const messages: ChatMessage[] = [
      { role: 'system', content: `You are a Board of Directors AI. The user is facing a decision scenario. Provide analysis.\n\n${context}\n\nReturn EXACTLY a JSON object with this schema (no extra text, no markdown):\n{\n  "bestDecision": "Detailed description of the best decision",\n  "secondBestDecision": "Description of the alternative",\n  "risks": ["risk1", "risk2"],\n  "benefits": ["benefit1", "benefit2"],\n  "successRate": 85\n}` },
      { role: 'user', content: `Scenario: ${scenario}` }
    ];
    
    let decisionText = await generateChatResponse(messages, 'llama-3.1-8b-instant', 0.6);
    decisionText = decisionText.replace(/```json/g, '').replace(/```/g, '').trim();
    const decision = JSON.parse(decisionText);
    
    const { data, error } = await supabase.from('business_decisions').insert({
      user_id: userId,
      scenario: scenario,
      best_decision: decision.bestDecision,
      second_best_decision: decision.secondBestDecision,
      risks: decision.risks || [],
      benefits: decision.benefits || [],
      success_rate: decision.successRate || 50
    }).select().single();
    
    if (error) throw error;
    
    res.json({ success: true, decision: data });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Business Simulator
router.post('/simulate', async (req, res) => {
  try {
    const { userId, action } = req.body;
    const context = await getBrainContext(userId);
    
    const messages: ChatMessage[] = [
      { role: 'system', content: `You are a highly advanced Business Simulator AI. Predict the outcome of the proposed action based on the business context.\n\n${context}\n\nFormat your response in Markdown, detailing:\n- Immediate Impact (1-3 months)\n- Long-term Impact (6-12 months)\n- Financial Forecast\n- Brand Perception Impact` },
      { role: 'user', content: `Simulate this action: ${action}` }
    ];
    
    const simulation = await generateChatResponse(messages, 'llama-3.1-8b-instant', 0.7);
    res.json({ success: true, simulation });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
