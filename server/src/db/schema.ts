
import { serial, text, pgTable, timestamp, numeric, integer, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', ['admin', 'staff', 'client']);
export const projectStatusEnum = pgEnum('project_status', ['planning', 'active', 'on_hold', 'completed', 'cancelled']);
export const invoiceStatusEnum = pgEnum('invoice_status', ['draft', 'sent', 'paid', 'overdue', 'cancelled']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  first_name: text('first_name').notNull(),
  last_name: text('last_name').notNull(),
  role: userRoleEnum('role').notNull(),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Clients table
export const clientsTable = pgTable('clients', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id),
  company_name: text('company_name'),
  phone: text('phone'),
  address: text('address'),
  city: text('city'),
  state: text('state'),
  postal_code: text('postal_code'),
  country: text('country'),
  notes: text('notes'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Projects table
export const projectsTable = pgTable('projects', {
  id: serial('id').primaryKey(),
  client_id: integer('client_id').notNull().references(() => clientsTable.id),
  assigned_staff_id: integer('assigned_staff_id').references(() => usersTable.id),
  title: text('title').notNull(),
  description: text('description'),
  status: projectStatusEnum('status').notNull().default('planning'),
  start_date: timestamp('start_date'),
  end_date: timestamp('end_date'),
  budget: numeric('budget', { precision: 12, scale: 2 }),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Invoices table
export const invoicesTable = pgTable('invoices', {
  id: serial('id').primaryKey(),
  client_id: integer('client_id').notNull().references(() => clientsTable.id),
  project_id: integer('project_id').references(() => projectsTable.id),
  invoice_number: text('invoice_number').notNull().unique(),
  title: text('title').notNull(),
  description: text('description'),
  amount: numeric('amount', { precision: 12, scale: 2 }).notNull(),
  tax_amount: numeric('tax_amount', { precision: 12, scale: 2 }).notNull().default('0'),
  total_amount: numeric('total_amount', { precision: 12, scale: 2 }).notNull(),
  status: invoiceStatusEnum('status').notNull().default('draft'),
  issue_date: timestamp('issue_date').notNull(),
  due_date: timestamp('due_date').notNull(),
  paid_date: timestamp('paid_date'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Files table
export const filesTable = pgTable('files', {
  id: serial('id').primaryKey(),
  client_id: integer('client_id').references(() => clientsTable.id),
  project_id: integer('project_id').references(() => projectsTable.id),
  uploaded_by: integer('uploaded_by').notNull().references(() => usersTable.id),
  filename: text('filename').notNull(),
  original_filename: text('original_filename').notNull(),
  file_path: text('file_path').notNull(),
  file_size: integer('file_size').notNull(),
  mime_type: text('mime_type').notNull(),
  description: text('description'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Chat rooms table
export const chatRoomsTable = pgTable('chat_rooms', {
  id: serial('id').primaryKey(),
  client_id: integer('client_id').notNull().references(() => clientsTable.id),
  project_id: integer('project_id').references(() => projectsTable.id),
  name: text('name').notNull(),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Chat messages table
export const chatMessagesTable = pgTable('chat_messages', {
  id: serial('id').primaryKey(),
  room_id: integer('room_id').notNull().references(() => chatRoomsTable.id),
  sender_id: integer('sender_id').notNull().references(() => usersTable.id),
  message: text('message').notNull(),
  is_read: boolean('is_read').notNull().default(false),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(usersTable, ({ one, many }) => ({
  client: one(clientsTable, {
    fields: [usersTable.id],
    references: [clientsTable.user_id],
  }),
  assignedProjects: many(projectsTable),
  uploadedFiles: many(filesTable),
  sentMessages: many(chatMessagesTable),
}));

export const clientsRelations = relations(clientsTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [clientsTable.user_id],
    references: [usersTable.id],
  }),
  projects: many(projectsTable),
  invoices: many(invoicesTable),
  files: many(filesTable),
  chatRooms: many(chatRoomsTable),
}));

export const projectsRelations = relations(projectsTable, ({ one, many }) => ({
  client: one(clientsTable, {
    fields: [projectsTable.client_id],
    references: [clientsTable.id],
  }),
  assignedStaff: one(usersTable, {
    fields: [projectsTable.assigned_staff_id],
    references: [usersTable.id],
  }),
  invoices: many(invoicesTable),
  files: many(filesTable),
  chatRooms: many(chatRoomsTable),
}));

export const invoicesRelations = relations(invoicesTable, ({ one }) => ({
  client: one(clientsTable, {
    fields: [invoicesTable.client_id],
    references: [clientsTable.id],
  }),
  project: one(projectsTable, {
    fields: [invoicesTable.project_id],
    references: [projectsTable.id],
  }),
}));

export const filesRelations = relations(filesTable, ({ one }) => ({
  client: one(clientsTable, {
    fields: [filesTable.client_id],
    references: [clientsTable.id],
  }),
  project: one(projectsTable, {
    fields: [filesTable.project_id],
    references: [projectsTable.id],
  }),
  uploadedBy: one(usersTable, {
    fields: [filesTable.uploaded_by],
    references: [usersTable.id],
  }),
}));

export const chatRoomsRelations = relations(chatRoomsTable, ({ one, many }) => ({
  client: one(clientsTable, {
    fields: [chatRoomsTable.client_id],
    references: [clientsTable.id],
  }),
  project: one(projectsTable, {
    fields: [chatRoomsTable.project_id],
    references: [projectsTable.id],
  }),
  messages: many(chatMessagesTable),
}));

export const chatMessagesRelations = relations(chatMessagesTable, ({ one }) => ({
  room: one(chatRoomsTable, {
    fields: [chatMessagesTable.room_id],
    references: [chatRoomsTable.id],
  }),
  sender: one(usersTable, {
    fields: [chatMessagesTable.sender_id],
    references: [usersTable.id],
  }),
}));

// Export all tables for drizzle queries
export const tables = {
  users: usersTable,
  clients: clientsTable,
  projects: projectsTable,
  invoices: invoicesTable,
  files: filesTable,
  chatRooms: chatRoomsTable,
  chatMessages: chatMessagesTable,
};

// TypeScript types
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;
export type Client = typeof clientsTable.$inferSelect;
export type NewClient = typeof clientsTable.$inferInsert;
export type Project = typeof projectsTable.$inferSelect;
export type NewProject = typeof projectsTable.$inferInsert;
export type Invoice = typeof invoicesTable.$inferSelect;
export type NewInvoice = typeof invoicesTable.$inferInsert;
export type File = typeof filesTable.$inferSelect;
export type NewFile = typeof filesTable.$inferInsert;
export type ChatRoom = typeof chatRoomsTable.$inferSelect;
export type NewChatRoom = typeof chatRoomsTable.$inferInsert;
export type ChatMessage = typeof chatMessagesTable.$inferSelect;
export type NewChatMessage = typeof chatMessagesTable.$inferInsert;
