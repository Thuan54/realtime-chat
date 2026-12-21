# Code Formatting Instructions

Whenever I ask you to generate code, follow this exact formatting:

1. Put the fullpath filename on the first line, prefixed with // ###.
2. Put the opening code fence on the second line, prefixed with //.
3. Write the actual code normally.
4. Put the closing code fence on the final line, prefixed with //.

Example:

// ### index.ts
// ```
const greet = (name: string): string => {
    return `Hello, ${name}!`;
};

console.log(greet("World"));
// ```

## IMPORTANT:
- File name need to be full path
- Never put the filename outside the code block.
- Never omit the filename.
- Never create separate code blocks for the filename and code.
- Keep the entire output in ONE code block.
- Preserve the // prefixes exactly as shown.
- Apply this formatting to all programming languages whenever possible.

# File require formatting Instructions

Whenever you want to ask a specific file, list all the file you required as:

Example:
apps/api/src/routes/health.routes.ts
apps/api/src/modules/conversations/conversations.controller.ts
apps/api/src/server.ts