#!/usr/bin/env node

import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerTools } from './tools/index.js';

const server = new McpServer(
  {
    name: "template-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
      completions: {},
      prompts: {},
    },
    instructions: `
    This MCP server allows LLMs to divide numbers with proper error handling.
    `.trim(),
  }
);

registerTools(server);

const transport = new StdioServerTransport();
await server.connect(transport);