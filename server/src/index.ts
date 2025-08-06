
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import all schemas
import { 
  createUserInputSchema,
  createClientInputSchema,
  updateClientInputSchema,
  createProjectInputSchema,
  updateProjectInputSchema,
  createInvoiceInputSchema,
  updateInvoiceInputSchema,
  createFileInputSchema,
  createChatRoomInputSchema,
  createChatMessageInputSchema,
  getClientProjectsInputSchema,
  getClientInvoicesInputSchema,
  getChatMessagesInputSchema,
  loginInputSchema
} from './schema';

// Import all handlers
import { loginUser, getCurrentUser } from './handlers/auth';
import { createUser } from './handlers/create_user';
import { createClient } from './handlers/create_client';
import { getClients, getClientById } from './handlers/get_clients';
import { updateClient } from './handlers/update_client';
import { createProject } from './handlers/create_project';
import { getProjects, getProjectById, getClientProjects } from './handlers/get_projects';
import { updateProject } from './handlers/update_project';
import { createInvoice } from './handlers/create_invoice';
import { getInvoices, getInvoiceById, getClientInvoices } from './handlers/get_invoices';
import { updateInvoice } from './handlers/update_invoice';
import { createFile } from './handlers/create_file';
import { getFiles, getFileById, getClientFiles, getProjectFiles } from './handlers/get_files';
import { createChatRoom } from './handlers/create_chat_room';
import { getChatRooms, getClientChatRooms, getChatRoomById } from './handlers/get_chat_rooms';
import { createChatMessage } from './handlers/create_chat_message';
import { getChatMessages, markMessagesAsRead } from './handlers/get_chat_messages';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Authentication
  login: publicProcedure
    .input(loginInputSchema)
    .mutation(({ input }) => loginUser(input)),
  
  getCurrentUser: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getCurrentUser(input.userId)),

  // User management
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),

  // Client management
  createClient: publicProcedure
    .input(createClientInputSchema)
    .mutation(({ input }) => createClient(input)),
  
  getClients: publicProcedure
    .query(() => getClients()),
  
  getClientById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getClientById(input.id)),
  
  updateClient: publicProcedure
    .input(updateClientInputSchema)
    .mutation(({ input }) => updateClient(input)),

  // Project management
  createProject: publicProcedure
    .input(createProjectInputSchema)
    .mutation(({ input }) => createProject(input)),
  
  getProjects: publicProcedure
    .query(() => getProjects()),
  
  getProjectById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getProjectById(input.id)),
  
  getClientProjects: publicProcedure
    .input(getClientProjectsInputSchema)
    .query(({ input }) => getClientProjects(input)),
  
  updateProject: publicProcedure
    .input(updateProjectInputSchema)
    .mutation(({ input }) => updateProject(input)),

  // Invoice management
  createInvoice: publicProcedure
    .input(createInvoiceInputSchema)
    .mutation(({ input }) => createInvoice(input)),
  
  getInvoices: publicProcedure
    .query(() => getInvoices()),
  
  getInvoiceById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getInvoiceById(input.id)),
  
  getClientInvoices: publicProcedure
    .input(getClientInvoicesInputSchema)
    .query(({ input }) => getClientInvoices(input)),
  
  updateInvoice: publicProcedure
    .input(updateInvoiceInputSchema)
    .mutation(({ input }) => updateInvoice(input)),

  // File management
  createFile: publicProcedure
    .input(createFileInputSchema)
    .mutation(({ input }) => createFile(input)),
  
  getFiles: publicProcedure
    .query(() => getFiles()),
  
  getFileById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getFileById(input.id)),
  
  getClientFiles: publicProcedure
    .input(z.object({ clientId: z.number() }))
    .query(({ input }) => getClientFiles(input.clientId)),
  
  getProjectFiles: publicProcedure
    .input(z.object({ projectId: z.number() }))
    .query(({ input }) => getProjectFiles(input.projectId)),

  // Chat management
  createChatRoom: publicProcedure
    .input(createChatRoomInputSchema)
    .mutation(({ input }) => createChatRoom(input)),
  
  getChatRooms: publicProcedure
    .query(() => getChatRooms()),
  
  getClientChatRooms: publicProcedure
    .input(z.object({ clientId: z.number() }))
    .query(({ input }) => getClientChatRooms(input.clientId)),
  
  getChatRoomById: publicProcedure
    .input(z.object({ roomId: z.number() }))
    .query(({ input }) => getChatRoomById(input.roomId)),
  
  createChatMessage: publicProcedure
    .input(createChatMessageInputSchema)
    .mutation(({ input }) => createChatMessage(input)),
  
  getChatMessages: publicProcedure
    .input(getChatMessagesInputSchema)
    .query(({ input }) => getChatMessages(input)),
  
  markMessagesAsRead: publicProcedure
    .input(z.object({ roomId: z.number(), userId: z.number() }))
    .mutation(({ input }) => markMessagesAsRead(input.roomId, input.userId)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`CRM TRPC server listening at port: ${port}`);
}

start();
