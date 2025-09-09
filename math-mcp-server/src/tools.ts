/**
 * @file This file defines all the math-related tools that our MCP server will provide.
 *
 * Each tool is composed of two main parts:
 * 1. A `definition` object: This describes the tool, its purpose, and what kind of input it expects.
 *    We use the 'zod' library to define a clear and type-safe schema for the inputs.
 * 2. A `handler` function: This is the actual implementation of the tool. It contains the logic
 *    that runs when the tool is called.
 *
 * Finally, we export a single function, `registerMathTools`, which takes an MCP server instance
 * and registers all the tools defined in this file. This keeps our code organized and easy to manage.
 */

import { z } from 'zod';
import { McpServer } from '@modelcontextprotocol/sdk/server';

// To avoid repeating ourselves, we can define a common input schema for tools
// that take two numbers. The `.describe()` method from Zod is a great way
// to add human-readable descriptions to your schema, which can be picked up by AI models.
const twoNumberInput = {
  a: z.number().describe('The first number.'),
  b: z.number().describe('The second number.'),
};

// --- 1. Addition Tool ---

const addToolDefinition = {
  title: 'Addition',
  description: 'Calculates the sum of two numbers (a + b).',
  inputSchema: twoNumberInput,
};

async function addToolHandler(input: z.infer<typeof twoNumberInput>) {
  const result = input.a + input.b;
  return {
    content: [{ type: 'text', text: String(result) }],
  };
}

// --- 2. Subtraction Tool ---

const subtractToolDefinition = {
  title: 'Subtraction',
  description: 'Calculates the difference between two numbers (a - b).',
  inputSchema: twoNumberInput,
};

async function subtractToolHandler(input: z.infer<typeof twoNumberInput>) {
  const result = input.a - input.b;
  return {
    content: [{ type: 'text', text: String(result) }],
  };
}

// --- 3. Multiplication Tool ---

const multiplyToolDefinition = {
  title: 'Multiplication',
  description: 'Calculates the product of two numbers (a * b).',
  inputSchema: twoNumberInput,
};

async function multiplyToolHandler(input: z.infer<typeof twoNumberInput>) {
  const result = input.a * input.b;
  return {
    content: [{ type: 'text', text: String(result) }],
  };
}

// --- 4. Division Tool ---

const divideToolDefinition = {
  title: 'Division',
  description: 'Calculates the quotient of two numbers (a / b).',
  inputSchema: twoNumberInput,
};

async function divideToolHandler(input: z.infer<typeof twoNumberInput>) {
  // It's crucial to handle edge cases and potential errors in your tools.
  // Here, we prevent a "division by zero" error, which would crash the program.
  if (input.b === 0) {
    // Returning an error message as the content is a simple way to inform
    // the user or AI model that something went wrong.
    return {
      content: [{ type: 'text', text: 'Error: Division by zero is not allowed.' }],
    };
  }
  const result = input.a / input.b;
  return {
    content: [{ type: 'text', text: String(result) }],
  };
}


/**
 * Registers all the math tools with the provided MCP server instance.
 * @param server The McpServer instance to register the tools with.
 */
export function registerMathTools(server: McpServer) {
  server.registerTool('add', addToolDefinition, addToolHandler);
  server.registerTool('subtract', subtractToolDefinition, subtractToolHandler);
  server.registerTool('multiply', multiplyToolDefinition, multiplyToolHandler);
  server.registerTool('divide', divideToolDefinition, divideToolHandler);
}
