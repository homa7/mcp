/**
 * @file This file defines a set of tools for interacting with the local file system.
 *
 * These tools provide basic capabilities to list files, read files, and write files.
 * This is a powerful but potentially dangerous set of tools, so it's important to
 * consider security. As an example, we've added a security check to the `writeFile`
 * tool to ensure it can only write to a designated 'workspace' directory.
 */

import { z } from 'zod';
import { McpServer } from '@modelcontextprotocol/sdk/server';
import { promises as fs } from 'fs';
import * as path from 'path';

// --- Security Configuration ---
// To prevent the AI from writing files anywhere on the system, we confine all
// write operations to a specific 'workspace' directory. The `path.resolve` function
// converts this relative path into an absolute path, which is essential for our security check.
const WORKSPACE_DIR = path.resolve('./filesystem_workspace');

// --- 1. List Files Tool ---

const listFilesDefinition = {
  title: 'List Files',
  description: 'Lists all files and directories within a specified directory.',
  inputSchema: {
    directory: z.string().describe("The path to the directory to inspect. Should be relative to the workspace."),
  },
};

async function listFilesHandler(input: { directory: string }) {
  try {
    const targetPath = path.join(WORKSPACE_DIR, input.directory);

    // Security Check: Ensure the target path is within the workspace
    if (!path.resolve(targetPath).startsWith(WORKSPACE_DIR)) {
      throw new Error('Access denied: Cannot list files outside of the workspace.');
    }

    const files = await fs.readdir(targetPath);
    return {
      content: [{ type: 'text', text: `Files in '${input.directory}':\n- ${files.join('\n- ')}` }],
    };
  } catch (error: any) {
    return { content: [{ type: 'text', text: `Error: ${error.message}` }] };
  }
}

// --- 2. Read File Tool ---

const readFileDefinition = {
  title: 'Read File',
  description: 'Reads the contents of a specified file.',
  inputSchema: {
    filePath: z.string().describe('The path of the file to read, relative to the workspace.'),
  },
};

async function readFileHandler(input: { filePath: string }) {
  try {
    const targetPath = path.join(WORKSPACE_DIR, input.filePath);

    // Security Check: Ensure the target path is within the workspace
    if (!path.resolve(targetPath).startsWith(WORKSPACE_DIR)) {
      throw new Error('Access denied: Cannot read files outside of the workspace.');
    }

    const fileContent = await fs.readFile(targetPath, 'utf-8');
    return { content: [{ type: 'text', text: fileContent }] };
  } catch (error: any) {
    return { content: [{ type: 'text', text: `Error: ${error.message}` }] };
  }
}

// --- 3. Write File Tool ---

const writeFileDefinition = {
  title: 'Write File',
  description: 'Writes content to a specified file. Creates the file if it does not exist.',
  inputSchema: {
    filePath: z.string().describe('The path of the file to write to, relative to the workspace.'),
    content: z.string().describe('The content to write to the file.'),
  },
};

async function writeFileHandler(input: { filePath: string; content: string }) {
  try {
    const targetPath = path.join(WORKSPACE_DIR, input.filePath);

    // Security Check: Crucial for preventing the AI from modifying system files.
    if (!path.resolve(targetPath).startsWith(WORKSPACE_DIR)) {
      throw new Error('Access denied: Cannot write files outside of the workspace.');
    }

    // Ensure the directory exists before writing the file.
    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, input.content, 'utf-8');
    return { content: [{ type: 'text', text: `Successfully wrote to '${input.filePath}'.` }] };
  } catch (error: any) {
    return { content: [{ type: 'text', text: `Error: ${error.message}` }] };
  }
}


/**
 * Registers all the file system tools with the provided MCP server instance.
 * @param server The McpServer instance to register the tools with.
 */
export function registerFileSystemTools(server: McpServer) {
  server.registerTool('listFiles', listFilesDefinition, listFilesHandler);
  server.registerTool('readFile', readFileDefinition, readFileHandler);
  server.registerTool('writeFile', writeFileDefinition, writeFileHandler);
}
