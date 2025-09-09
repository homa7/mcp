# Math MCP Server: A Learning Project

Welcome to the Math MCP Server! This project is a simple, educational example of a server built using the **Model Context Protocol (MCP)**. Its purpose is to teach you the basic concepts of MCP by providing a clear, well-commented codebase.

This server exposes a set of basic arithmetic tools (add, subtract, multiply, divide) that an AI model or other client can use.

## What is MCP?

MCP (Model Context Protocol) is a standardized way for AI models (like Large Language Models) to interact with external tools and data. Think of it as a universal language that an AI can use to ask a program to do something for it, like perform a calculation, read a file, or look up information.

An MCP server, like this one, "exposes" a set of tools. An MCP client can then connect to the server, see what tools are available, and execute them.

## Project Structure

-   `src/`: Contains all the TypeScript source code.
    -   `index.ts`: The main entry point of the application. It sets up and starts the server.
    -   `tools.ts`: Defines all the tools that the server provides. This is where the core logic of our tools lives.
-   `package.json`: Defines the project's dependencies and scripts.
-   `tsconfig.json`: Configuration file for the TypeScript compiler.

## How to Use

### 1. Install Dependencies

Before you can run the server, you need to install the necessary Node.js packages. From within the `math-mcp-server` directory, run:

```bash
npm install
```

### 2. Compile and Run the Server

This project uses TypeScript. You will need to compile the TypeScript code into JavaScript before you can run it. The `tsconfig.json` is configured to place the output in a `dist` directory.

You can compile and run the server in two main ways:

**Option A: Using `ts-node` (for development)**

`ts-node` is a great tool that compiles and runs your TypeScript code in one step.

```bash
npx ts-node src/index.ts
```

**Option B: Compiling and Running Manually (for production)**

First, compile the project using the TypeScript compiler (`tsc`). This command will read the `tsconfig.json` and generate JavaScript files in the `dist/` directory.

```bash
npx tsc
```

Then, run the compiled JavaScript code with Node.js:

```bash
node dist/index.js
```

Once running, the server will print a message like "Math MCP Server is running." and will wait for an MCP client to connect to it over your computer's standard input/output streams.
