/**
 * @file This is the main entry point for our Math MCP Server.
 *
 * This script performs the following actions:
 * 1. It creates a new MCP (Model Context Protocol) server instance.
 * 2. It imports the math tools we defined in `tools.ts`.
 * 3. It registers those tools with the server.
 * 4. It starts the server using StdioServerTransport, which means it will
 *    communicate over the standard input and output streams. This is a common
 *    way for an agent or model to communicate with a tool server locally.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio';
import { registerMathTools } from './tools.js';

// --- Step 1: Create the MCP Server ---
// We instantiate the McpServer, giving it a unique name and a version.
// This metadata helps clients identify what server they are connecting to.
console.log('Initializing MCP Math Server...');
const server = new McpServer({
  name: 'math-tools-server',
  version: '1.0.0',
});

// --- Step 2: Register the Tools ---
// We call the function we created in `tools.ts` to add our math tools
// to the server instance. This keeps our main file clean and organized.
registerMathTools(server);
console.log(`Tools registered: ${server.getToolNames().join(', ')}`);

// --- Step 3: Create a Transport and Start the Server ---
// The 'transport' is responsible for handling the communication layer.
// `StdioServerTransport` is perfect for local servers that an AI agent
// runs as a child process, as it communicates over stdin and stdout.
console.log('Creating Stdio transport and starting server...');
const transport = new StdioServerTransport({ server });

// The `start()` method begins the process of listening for incoming messages.
transport.start();

console.log('Math MCP Server is running.');
