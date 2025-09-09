/**
 * @file This is the main entry point for our File System MCP Server.
 *
 * This script initializes an MCP server, registers a suite of tools for interacting
 * with the file system, and starts listening for client connections over stdio.
 * It also ensures that a safe 'workspace' directory exists for the tools to operate in.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio';
import { registerFileSystemTools } from './tools.js';
import { promises as fs } from 'fs';
import * as path from 'path';

const WORKSPACE_DIR = './filesystem_workspace';

/**
 * Ensures that the workspace directory exists. If it doesn't, it will be created.
 * This prevents errors when the file system tools try to access it.
 */
async function ensureWorkspaceExists() {
  try {
    await fs.mkdir(WORKSPACE_DIR, { recursive: true });
    console.log(`Workspace directory is ready at: ${path.resolve(WORKSPACE_DIR)}`);
  } catch (error) {
    console.error('Failed to create workspace directory:', error);
    process.exit(1); // Exit if we can't create the essential workspace.
  }
}

/**
 * The main function that sets up and runs the server.
 */
async function main() {
  // First, ensure the safe workspace directory is available.
  await ensureWorkspaceExists();

  // --- Step 1: Create the MCP Server ---
  console.log('Initializing MCP File System Server...');
  const server = new McpServer({
    name: 'filesystem-tools-server',
    version: '1.0.0',
  });

  // --- Step 2: Register the Tools ---
  registerFileSystemTools(server);
  console.log(`Tools registered: ${server.getToolNames().join(', ')}`);

  // --- Step 3: Create a Transport and Start the Server ---
  console.log('Creating Stdio transport and starting server...');
  const transport = new StdioServerTransport({ server });
  transport.start();

  console.log('File System MCP Server is running.');
}

// Start the application by calling the main function.
main();
