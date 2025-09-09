# File System Explorer MCP Server

This project is an MCP server that provides tools for interacting with the local file system. It's a powerful example of how MCP can be used to give AI models capabilities beyond simple text generation.

## ⚠️ Important Security Notice ⚠️

This server is designed to read and write files on your computer. This is a potentially dangerous capability to expose to an AI. To mitigate the risk, this server is "sandboxed" to a specific directory named `filesystem_workspace`.

-   All file operations (`listFiles`, `readFile`, `writeFile`) are restricted to this directory.
-   The server will automatically create the `filesystem_workspace` directory in the root of the repository when it starts.
-   **You should not run this server in a production environment without fully understanding the security implications and adding more robust sandboxing and permissions.**

## How to Use

### 1. Install Dependencies

From within the `filesystem-mcp-server` directory, run:

```bash
npm install
```

### 2. Compile and Run the Server

You can run the server using `ts-node` for development or by compiling it first with `tsc`.

**Run with `ts-node`:**
```bash
npx ts-node src/index.ts
```

**Compile and Run Manually:**
```bash
npx tsc
node dist/index.js
```

When the server starts, it will create the `filesystem_workspace` directory if it doesn't already exist.

## Using the Tools

Once the server is running, an MCP client can connect and issue tool calls. Here's how you would use each tool:

### `writeFile`

This tool writes content to a file inside the workspace.

**Example Request:**
```json
{
  "tool": "writeFile",
  "input": {
    "filePath": "hello.txt",
    "content": "Hello from MCP!"
  }
}
```

**Result:** This will create a file named `hello.txt` inside the `filesystem_workspace` directory with the content "Hello from MCP!".

You can also create files in subdirectories:
```json
{
  "tool": "writeFile",
  "input": {
    "filePath": "notes/today.md",
    "content": "# To-Do List"
  }
}
```
This will create a `notes` folder inside the workspace and place `today.md` inside it.

### `listFiles`

This tool shows the contents of a directory within the workspace.

**Example Request (listing the root of the workspace):**
```json
{
  "tool": "listFiles",
  "input": {
    "directory": "."
  }
}
```
**Result:** After running the `writeFile` examples above, this would return something like: `Files in '.':\n- hello.txt\n- notes`

### `readFile`

This tool reads the content of a file from the workspace.

**Example Request:**
```json
{
  "tool": "readFile",
  "input": {
    "filePath": "hello.txt"
  }
}
```

**Result:** This would return the content of the file: `Hello from MCP!`
