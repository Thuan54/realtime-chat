# Code Formatting Instructions

Whenever I ask you to generate or modify code, follow this exact formatting:

1.  Put the full-path filename on the first line, formatted as a Markdown H3 heading (`###`).
2.  Put the opening code fence on the second line.
3.  Write the actual code normally inside the code block.
4.  Put the closing code fence on the final line.

### Example

### apps/api/src/index.ts
```
const greet = (name: string): string => {
    return `Hello, ${name}!`;
};

console.log(greet("World"));
``` 

## IMPORTANT

-   Always include the full-path filename.
-   Never omit the filename.
-   Never put the filename inside the code block.
-   Never create a separate code block for the filename.
-   Keep the filename immediately above its corresponding code block.
-   Use the appropriate language identifier in the opening code fence.
-   Apply this formatting to all programming languages whenever possible.
-   When generating multiple files, use one filename heading and one code block per file.

# File Request Formatting Instructions

Whenever you need me to provide specific files, list all required files as plain text, one full path per line.

Example:

apps/api/src/routes/health.routes.ts 
apps/api/src/modules/conversations/conversations.controller.ts apps/api/src/server.ts

Do not put requested file paths inside code blocks.