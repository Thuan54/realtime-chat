# Style Guide

## 1\. Purpose

This document is the central CSS usage reference for the project.

AI agents and developers MUST use this document to identify existing CSS classes before implementing UI components.

### Important Rules

1. Read `design.md` for design tokens and visual guidelines.
2. Read `style.md` for CSS class names and usage.
3. DO NOT read individual CSS files to discover available classes.
4. Reuse existing classes whenever possible.
5. DO NOT create duplicate CSS classes.
6. DO NOT use inline styles for standard design-system components.
7. Use CSS variables for colors, spacing, typography, and other design tokens.
8. Only create new classes when existing classes cannot satisfy the requirement.
9. When creating new classes, follow the naming conventions below.
10. Update this document whenever new reusable classes are introduced.

---

## 2\. CSS Architecture

All CSS is located in `/frontent/styles/`. Read  `css-arch.md` to know responsibility for each file. **Only for modifying or adding new class**

---

## 3\. Global Layout Classes

| Class | Purpose |
| --- | --- |
| `.app-layout` | Main application wrapper |
| `.app-container` | Main content container |
| `.app-header` | Application header |
| `.app-content` | Main content area |
| `.app-sidebar` | Generic sidebar |
| `.app-overlay` | Full-screen overlay |
| `.app-page` | Page wrapper |

## 4\. Typography Classes

| Class | Purpose |
| --- | --- |
| `.text-display` | Large display text |
| `.text-heading` | Main heading |
| `.text-title` | Section title |
| `.text-body` | Standard body text |
| `.text-small` | Small text |
| `.text-muted` | Secondary text |
| `.text-link` | Link text |
| `.text-bold` | Bold text |
| `.text-center` | Center-aligned text |

## 5\. Button Classes

| Class | Purpose |
| --- | --- |
| `.btn` | Base button |
| `.btn-primary` | Primary brand button |
| `.btn-secondary` | Secondary button |
| `.btn-outline` | Outlined button |
| `.btn-danger` | Destructive action |
| `.btn-ghost` | Transparent button |
| `.btn-sm` | Small button |
| `.btn-md` | Medium button |
| `.btn-lg` | Large button |
| `.btn-icon` | Icon-only button |
| `.btn-disabled` | Disabled appearance |

Usage:

`className="btn btn-primary btn-md"`

## 6\. Input Classes

| Class | Purpose |
| --- | --- |
| `.input-group` | Input wrapper |
| `.input-field` | Standard input |
| `.input-search` | Search input |
| `.input-textarea` | Multiline input |
| `.input-label` | Input label |
| `.input-error` | Error state |
| `.input-disabled` | Disabled state |

## 7\. Card Classes

| Class | Purpose |
| --- | --- |
| `.card` | Base card |
| `.card-default` | Standard card |
| `.card-elevated` | Elevated card |
| `.card-header` | Card header |
| `.card-body` | Card content |
| `.card-footer` | Card footer |
| `.card-interactive` | Interactive card |

## 8\. Avatar Classes

| Class | Purpose |
| --- | --- |
| `.avatar` | Base avatar |
| `.avatar-xs` | Extra small |
| `.avatar-sm` | Small |
| `.avatar-md` | Medium |
| `.avatar-lg` | Large |
| `.avatar-xl` | Extra large |
| `.avatar-status` | Status indicator |
| `.avatar-group` | Avatar collection |

## 9\. Badge Classes

| Class | Purpose |
| --- | --- |
| `.badge` | Base badge |
| `.badge-primary` | Brand badge |
| `.badge-success` | Success badge |
| `.badge-warning` | Warning badge |
| `.badge-danger` | Error badge |
| `.badge-neutral` | Neutral badge |

## 10\. Navigation Classes

| Class | Purpose |
| --- | --- |
| `.nav-sidebar` | Navigation sidebar |
| `.nav-item` | Navigation item |
| `.nav-item-active` | Active navigation item |
| `.nav-icon` | Navigation icon |
| `.nav-label` | Navigation label |
| `.nav-divider` | Navigation separator |
| `.nav-header` | Navigation heading |
| `.nav-user` | User navigation section |

## 11\. Modal Classes

| Class | Purpose |
| --- | --- |
| `.modal-overlay` | Modal backdrop |
| `.modal-container` | Modal wrapper |
| `.modal-header` | Modal header |
| `.modal-body` | Modal content |
| `.modal-footer` | Modal actions |
| `.modal-close` | Close button |

## 12\. Dropdown Classes

| Class | Purpose |
| --- | --- |
| `.dropdown` | Dropdown wrapper |
| `.dropdown-trigger` | Dropdown trigger |
| `.dropdown-menu` | Dropdown panel |
| `.dropdown-item` | Dropdown option |
| `.dropdown-divider` | Dropdown separator |
| `.dropdown-item-active` | Selected option |

## 13\. Tooltip Classes

| Class | Purpose |
| --- | --- |
| `.tooltip` | Tooltip wrapper |
| `.tooltip-content` | Tooltip content |
| `.tooltip-top` | Top placement |
| `.tooltip-bottom` | Bottom placement |

## 14\. Chat Classes

| Class | Purpose |
| --- | --- |
| `.chat-layout` | Chat page layout |
| `.chat-sidebar` | Channel sidebar |
| `.chat-header` | Chat header |
| `.chat-messages` | Message list |
| `.chat-message` | Message wrapper |
| `.chat-message-avatar` | Message avatar |
| `.chat-message-content` | Message content |
| `.chat-message-author` | Message author |
| `.chat-message-time` | Message timestamp |
| `.chat-input` | Message composer |
| `.chat-mention` | Mention styling |
| `.chat-divider` | Message separator |

## 15\. Friends Classes

| Class | Purpose |
| --- | --- |
| `.friends-layout` | Friends page wrapper |
| `.friends-header` | Friends header |
| `.friends-list` | Friends collection |
| `.friend-item` | Friend row |
| `.friend-avatar` | Friend avatar |
| `.friend-info` | Friend information |
| `.friend-actions` | Friend actions |
| `.friend-status` | Online status |

## 16\. Profile Classes

| Class | Purpose |
| --- | --- |
| `.profile-container` | Profile wrapper |
| `.profile-banner` | Profile banner |
| `.profile-avatar` | Profile avatar |
| `.profile-header` | Profile heading |
| `.profile-info` | Profile information |
| `.profile-actions` | Profile actions |
| `.profile-bio` | Profile description |

## 17\. Settings Classes

| Class | Purpose |
| --- | --- |
| `.settings-layout` | Settings layout |
| `.settings-sidebar` | Settings navigation |
| `.settings-content` | Settings content |
| `.settings-section` | Settings section |
| `.settings-title` | Section heading |
| `.settings-row` | Setting row |
| `.settings-description` | Setting description |

## 18\. Utility Classes

| Class | Purpose |
| --- | --- |
| `.u-hidden` | Hide element |
| `.u-flex` | Display flex |
| `.u-grid` | Display grid |
| `.u-block` | Display block |
| `.u-relative` | Relative positioning |
| `.u-absolute` | Absolute positioning |
| `.u-full-width` | Full width |
| `.u-full-height` | Full height |
| `.u-overflow-hidden` | Hide overflow |
| `.u-truncate` | Truncate text |
| `.u-center` | Center content |
| `.u-gap-sm` | Small gap |
| `.u-gap-md` | Medium gap |
| `.u-gap-lg` | Large gap |

---

## 19\. Class Composition Rules

Combine classes to build component variations.

Example:

`className="btn btn-primary btn-lg"`

Example:

`className="card card-elevated"`

Example:

`className="avatar avatar-md"`

Example:

`className="nav-item nav-item-active"`

Do not create a new class for every visual combination.

---

## 20\. Creating New Classes

Create new classes only when:

- No existing class provides the required functionality.
- A new reusable component is introduced.
- A page-specific layout requires unique styling.

Naming conventions:

- Global components: `component-name`
- Component variants: `component-variant`
- Page components: `page-component`
- Utilities: `u-property`

When adding a new reusable class:

1. Add it to the appropriate CSS file.
2. Add its name and purpose to this document.
3. Include variants and states if applicable.
4. Reuse it throughout the project.

---

## 21\. AI Agent Instructions

Before implementing any UI:

1. Read `design.md`.
2. Read this `style.md`.
3. Identify the appropriate existing classes.
4. Compose components using those classes.
5. Do not inspect CSS files to search for class names.
6. Do not invent existing classes beyond this documented reference.
7. If a documented class is missing from the actual implementation, flag it instead of silently assuming it exists.
8. If new CSS is necessary, follow the architecture and update this document.

**Important:** This document is the CSS class reference. Individual CSS files are implementation details and should not need to be read during normal UI development.
