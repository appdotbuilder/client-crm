
import { z } from 'zod';

// User roles enum
export const userRoleSchema = z.enum(['admin', 'staff', 'client']);
export type UserRole = z.infer<typeof userRoleSchema>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  password_hash: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  role: userRoleSchema,
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Client schema
export const clientSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  company_name: z.string().nullable(),
  phone: z.string().nullable(),
  address: z.string().nullable(),
  city: z.string().nullable(),
  state: z.string().nullable(),
  postal_code: z.string().nullable(),
  country: z.string().nullable(),
  notes: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Client = z.infer<typeof clientSchema>;

// Project status enum
export const projectStatusSchema = z.enum(['planning', 'active', 'on_hold', 'completed', 'cancelled']);
export type ProjectStatus = z.infer<typeof projectStatusSchema>;

// Project schema
export const projectSchema = z.object({
  id: z.number(),
  client_id: z.number(),
  assigned_staff_id: z.number().nullable(),
  title: z.string(),
  description: z.string().nullable(),
  status: projectStatusSchema,
  start_date: z.coerce.date().nullable(),
  end_date: z.coerce.date().nullable(),
  budget: z.number().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Project = z.infer<typeof projectSchema>;

// Invoice status enum
export const invoiceStatusSchema = z.enum(['draft', 'sent', 'paid', 'overdue', 'cancelled']);
export type InvoiceStatus = z.infer<typeof invoiceStatusSchema>;

// Invoice schema
export const invoiceSchema = z.object({
  id: z.number(),
  client_id: z.number(),
  project_id: z.number().nullable(),
  invoice_number: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  amount: z.number(),
  tax_amount: z.number(),
  total_amount: z.number(),
  status: invoiceStatusSchema,
  issue_date: z.coerce.date(),
  due_date: z.coerce.date(),
  paid_date: z.coerce.date().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Invoice = z.infer<typeof invoiceSchema>;

// File schema
export const fileSchema = z.object({
  id: z.number(),
  client_id: z.number().nullable(),
  project_id: z.number().nullable(),
  uploaded_by: z.number(),
  filename: z.string(),
  original_filename: z.string(),
  file_path: z.string(),
  file_size: z.number().int(),
  mime_type: z.string(),
  description: z.string().nullable(),
  created_at: z.coerce.date()
});

export type File = z.infer<typeof fileSchema>;

// Chat room schema
export const chatRoomSchema = z.object({
  id: z.number(),
  client_id: z.number(),
  project_id: z.number().nullable(),
  name: z.string(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ChatRoom = z.infer<typeof chatRoomSchema>;

// Chat message schema
export const chatMessageSchema = z.object({
  id: z.number(),
  room_id: z.number(),
  sender_id: z.number(),
  message: z.string(),
  is_read: z.boolean(),
  created_at: z.coerce.date()
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

// Input schemas for creating entities
export const createUserInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  first_name: z.string(),
  last_name: z.string(),
  role: userRoleSchema
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const createClientInputSchema = z.object({
  user_id: z.number(),
  company_name: z.string().nullable(),
  phone: z.string().nullable(),
  address: z.string().nullable(),
  city: z.string().nullable(),
  state: z.string().nullable(),
  postal_code: z.string().nullable(),
  country: z.string().nullable(),
  notes: z.string().nullable()
});

export type CreateClientInput = z.infer<typeof createClientInputSchema>;

export const createProjectInputSchema = z.object({
  client_id: z.number(),
  assigned_staff_id: z.number().nullable(),
  title: z.string(),
  description: z.string().nullable(),
  status: projectStatusSchema,
  start_date: z.coerce.date().nullable(),
  end_date: z.coerce.date().nullable(),
  budget: z.number().nullable()
});

export type CreateProjectInput = z.infer<typeof createProjectInputSchema>;

export const createInvoiceInputSchema = z.object({
  client_id: z.number(),
  project_id: z.number().nullable(),
  invoice_number: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  amount: z.number().positive(),
  tax_amount: z.number().nonnegative(),
  total_amount: z.number().positive(),
  status: invoiceStatusSchema,
  issue_date: z.coerce.date(),
  due_date: z.coerce.date()
});

export type CreateInvoiceInput = z.infer<typeof createInvoiceInputSchema>;

export const createFileInputSchema = z.object({
  client_id: z.number().nullable(),
  project_id: z.number().nullable(),
  uploaded_by: z.number(),
  filename: z.string(),
  original_filename: z.string(),
  file_path: z.string(),
  file_size: z.number().int().positive(),
  mime_type: z.string(),
  description: z.string().nullable()
});

export type CreateFileInput = z.infer<typeof createFileInputSchema>;

export const createChatRoomInputSchema = z.object({
  client_id: z.number(),
  project_id: z.number().nullable(),
  name: z.string()
});

export type CreateChatRoomInput = z.infer<typeof createChatRoomInputSchema>;

export const createChatMessageInputSchema = z.object({
  room_id: z.number(),
  sender_id: z.number(),
  message: z.string()
});

export type CreateChatMessageInput = z.infer<typeof createChatMessageInputSchema>;

// Update schemas
export const updateClientInputSchema = z.object({
  id: z.number(),
  company_name: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  postal_code: z.string().nullable().optional(),
  country: z.string().nullable().optional(),
  notes: z.string().nullable().optional()
});

export type UpdateClientInput = z.infer<typeof updateClientInputSchema>;

export const updateProjectInputSchema = z.object({
  id: z.number(),
  assigned_staff_id: z.number().nullable().optional(),
  title: z.string().optional(),
  description: z.string().nullable().optional(),
  status: projectStatusSchema.optional(),
  start_date: z.coerce.date().nullable().optional(),
  end_date: z.coerce.date().nullable().optional(),
  budget: z.number().nullable().optional()
});

export type UpdateProjectInput = z.infer<typeof updateProjectInputSchema>;

export const updateInvoiceInputSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  description: z.string().nullable().optional(),
  amount: z.number().positive().optional(),
  tax_amount: z.number().nonnegative().optional(),
  total_amount: z.number().positive().optional(),
  status: invoiceStatusSchema.optional(),
  due_date: z.coerce.date().optional(),
  paid_date: z.coerce.date().nullable().optional()
});

export type UpdateInvoiceInput = z.infer<typeof updateInvoiceInputSchema>;

// Query schemas
export const getClientProjectsInputSchema = z.object({
  client_id: z.number()
});

export type GetClientProjectsInput = z.infer<typeof getClientProjectsInputSchema>;

export const getClientInvoicesInputSchema = z.object({
  client_id: z.number()
});

export type GetClientInvoicesInput = z.infer<typeof getClientInvoicesInputSchema>;

export const getChatMessagesInputSchema = z.object({
  room_id: z.number(),
  limit: z.number().int().positive().optional(),
  offset: z.number().int().nonnegative().optional()
});

export type GetChatMessagesInput = z.infer<typeof getChatMessagesInputSchema>;

export const loginInputSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

export type LoginInput = z.infer<typeof loginInputSchema>;
