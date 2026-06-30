import { pgTable, uuid, text, boolean, timestamp, integer, jsonb, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const subscriptionStatusEnum = pgEnum('subscription_status', ['active', 'inactive', 'pending', 'expired', 'cancelled']);
export const priorityEnum = pgEnum('priority', ['low', 'medium', 'high']);
export const roleEnum = pgEnum('role', ['user', 'admin']);

// 1. Users table (mirrors auth.users)
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').unique(),
  phone: text('phone').unique(),
  role: text('role').default('user').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 2. Profiles table (extends user details)
export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).unique().notNull(),
  displayName: text('display_name'),
  avatarUrl: text('avatar_url'),
  languagePreference: text('language_preference').default('bn').notNull(), // 'bn' | 'en' | 'banglish'
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 3. Subscriptions table (bdapps integration)
export const subscriptions = pgTable('subscriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  subscriberId: text('subscriber_id'), // bdapps subscriber id
  subscriptionStatus: text('subscription_status').default('inactive').notNull(),
  subscriptionProvider: text('subscription_provider').default('bdapps').notNull(),
  subscriptionStart: timestamp('subscription_start'),
  subscriptionExpiry: timestamp('subscription_expiry'),
  lastCharge: timestamp('last_charge'),
  lastNotification: timestamp('last_notification'),
  transactionId: text('transaction_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 4. Business Profiles (multiple businesses per merchant)
export const businessProfiles = pgTable('business_profiles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  businessName: text('business_name').notNull(),
  industry: text('industry').notNull(),
  targetAudience: text('target_audience').notNull(),
  mainGoals: jsonb('main_goals').default([]).notNull(), // string[]
  description: text('description').notNull(),
  monthlyRevenueEstimate: integer('monthly_revenue_estimate'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 5. Chat History
export const chatHistory = pgTable('chat_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  agentType: text('agent_type').notNull(), // 'coach' | 'marketing' | 'sales' | 'analytics'
  title: text('title').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 6. Messages (Sub-items of Chat History)
export const messages = pgTable('messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  chatId: uuid('chat_id').references(() => chatHistory.id, { onDelete: 'cascade' }).notNull(),
  role: text('role').notNull(), // 'user' | 'assistant' | 'system'
  content: text('content').notNull(),
  timestamp: timestamp('timestamp').defaultNow().notNull(),
});

// 7. Tasks (Merchant roadmap / AI generated checklists)
export const tasks = pgTable('tasks', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  description: text('description'),
  isCompleted: boolean('is_completed').default(false).notNull(),
  dueDate: timestamp('due_date'),
  priority: text('priority').default('medium').notNull(), // 'low' | 'medium' | 'high'
  aiGenerated: boolean('ai_generated').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 8. Notifications
export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  isRead: boolean('is_read').default(false).notNull(),
  type: text('type').default('system').notNull(), // 'system' | 'billing' | 'ai'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 9. Feedback
export const feedback = pgTable('feedback', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  rating: integer('rating').notNull(), // 1 to 5
  comment: text('comment').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 10. Settings
export const settings = pgTable('settings', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).unique().notNull(),
  theme: text('theme').default('dark').notNull(), // 'light' | 'dark'
  emailNotifications: boolean('email_notifications').default(true).notNull(),
  pushNotifications: boolean('push_notifications').default(true).notNull(),
  aiMemoryEnabled: boolean('ai_memory_enabled').default(true).notNull(),
  aiMemoryRaw: jsonb('ai_memory_raw').default({}).notNull(), // Extracted facts
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 11. Analytics (Financial logs for local merchants)
export const analytics = pgTable('analytics', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  metricName: text('metric_name').notNull(), // 'revenue' | 'expense' | 'sales_count'
  metricValue: integer('metric_value').notNull(), // numerical value
  recordedAt: timestamp('recorded_at').defaultNow().notNull(),
  metadata: jsonb('metadata').default({}).notNull(), // structured info
});

// 12. Admin Logs (Auditing system failures and activity)
export const adminLogs = pgTable('admin_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  action: text('action').notNull(),
  details: text('details'),
  severity: text('severity').default('info').notNull(), // 'info' | 'warning' | 'error'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 13. Business Brain (Knowledge Graph & Memory)
export const businessBrain = pgTable('business_brain', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).unique().notNull(),
  businessName: text('business_name').notNull(),
  industry: text('industry').notNull(),
  products: jsonb('products').default([]).notNull(),
  services: jsonb('services').default([]).notNull(),
  targetCustomers: jsonb('target_customers').default([]).notNull(),
  businessGoals: jsonb('business_goals').default([]).notNull(),
  marketingStrategy: text('marketing_strategy'),
  salesHistory: jsonb('sales_history').default([]).notNull(),
  customerBehaviour: text('customer_behaviour'),
  brandVoice: text('brand_voice'),
  offers: jsonb('offers').default([]).notNull(),
  pricing: jsonb('pricing').default([]).notNull(),
  competitors: jsonb('competitors').default([]).notNull(),
  swot: jsonb('swot').default({}).notNull(),
  kpis: jsonb('kpis').default({}).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 14. Daily Missions
export const dailyMissions = pgTable('daily_missions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  date: timestamp('date').defaultNow().notNull(),
  priorities: jsonb('priorities').default([]).notNull(),
  salesTasks: jsonb('sales_tasks').default([]).notNull(),
  marketingTasks: jsonb('marketing_tasks').default([]).notNull(),
  growthTasks: jsonb('growth_tasks').default([]).notNull(),
  customerFollowUps: jsonb('customer_follow_ups').default([]).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 15. Business Decisions
export const businessDecisions = pgTable('business_decisions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  scenario: text('scenario').notNull(),
  bestDecision: text('best_decision').notNull(),
  secondBestDecision: text('second_best_decision'),
  risks: jsonb('risks').default([]).notNull(),
  benefits: jsonb('benefits').default([]).notNull(),
  successRate: integer('success_rate').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const businessBrainRelations = relations(businessBrain, ({ one }) => ({
  user: one(users, { fields: [businessBrain.userId], references: [users.id] }),
}));

// Define relations
export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, { fields: [users.id], references: [profiles.userId] }),
  settings: one(settings, { fields: [users.id], references: [settings.userId] }),
  subscriptions: many(subscriptions),
  businessProfiles: many(businessProfiles),
  chatHistories: many(chatHistory),
  tasks: many(tasks),
  notifications: many(notifications),
}));

export const chatHistoryRelations = relations(chatHistory, ({ one, many }) => ({
  user: one(users, { fields: [chatHistory.userId], references: [users.id] }),
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  chat: one(chatHistory, { fields: [messages.chatId], references: [chatHistory.id] }),
}));
