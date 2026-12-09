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
## Global Layout & Navigation

| Class | Purpose |
| --- | --- |
| `.app-layout` | Main application wrapper |
| `.app-container` | Main content container |
| `.app-page` | Page wrapper |
| `.app-header` | Application header |
| `.app-content` | Main content area |
| `.app-sidebar` | Generic sidebar |
| `.app-server-sidebar` | Server navigation sidebar |
| `.app-dm-sidebar` | Direct messages sidebar |
| `.app-overlay` | Full-screen overlay |
| `.app-sidebar-link` | Sidebar navigation link |
| `.app-sidebar-link-active` | Active sidebar link |
| `.app-sidebar-section` | Sidebar section |
| `.app-sidebar-section-header` | Sidebar section heading |
| `.server-navigation` | Server navigation container |
| `.server-navigation-item` | Server navigation button |
| `.server-navigation-home` | Home navigation button |
| `.server-navigation-divider` | Navigation divider |
| `.dm-sidebar-header` | DM sidebar header |
| `.dm-sidebar-navigation` | DM navigation container |
| `.dm-sidebar-footer` | DM navigation footer |
| `.dm-empty` | Empty DM placeholder |
| `.user-panel` | Current user panel |
| `.user-panel-info` | Current user information |

## Typography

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

## Buttons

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

## Inputs & Forms

| Class | Purpose |
| --- | --- |
| `.input-group` | Input wrapper |
| `.input-field` | Standard input |
| `.input-search` | Search input |
| `.input-textarea` | Multiline input |
| `.input-label` | Input label |
| `.input-error` | Error state |
| `.input-disabled` | Disabled state |

## Cards

| Class | Purpose |
| --- | --- |
| `.card` | Base card |
| `.card-default` | Standard card |
| `.card-elevated` | Elevated card |
| `.card-header` | Card header |
| `.card-body` | Card content |
| `.card-footer` | Card footer |
| `.card-interactive` | Interactive card |

## Avatars

| Class | Purpose |
| --- | --- |
| `.avatar` | Base avatar |
| `.avatar-xs` | Extra small avatar |
| `.avatar-sm` | Small avatar |
| `.avatar-md` | Medium avatar |
| `.avatar-lg` | Large avatar |
| `.avatar-xl` | Extra large avatar |
| `.avatar-status` | Status indicator |
| `.avatar-group` | Avatar collection |

## Badges

| Class | Purpose |
| --- | --- |
| `.badge` | Base badge |
| `.badge-primary` | Brand badge |
| `.badge-success` | Success badge |
| `.badge-warning` | Warning badge |
| `.badge-danger` | Error badge |
| `.badge-neutral` | Neutral badge |

## Navigation Components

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

## Modals

| Class | Purpose |
| --- | --- |
| `.modal-overlay` | Modal backdrop |
| `.modal-container` | Modal wrapper |
| `.modal-header` | Modal header |
| `.modal-body` | Modal content |
| `.modal-footer` | Modal actions |
| `.modal-close` | Close button |

## Dropdowns

| Class | Purpose |
| --- | --- |
| `.dropdown` | Dropdown wrapper |
| `.dropdown-trigger` | Dropdown trigger |
| `.dropdown-menu` | Dropdown panel |
| `.dropdown-item` | Dropdown option |
| `.dropdown-divider` | Dropdown separator |
| `.dropdown-item-active` | Selected option |

## Tooltips

| Class | Purpose |
| --- | --- |
| `.tooltip` | Tooltip wrapper |
| `.tooltip-content` | Tooltip content |
| `.tooltip-top` | Top placement |
| `.tooltip-bottom` | Bottom placement |

## Chat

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

## Friends

| Class | Purpose |
| --- | --- |
| `.friends-layout` | Friends page wrapper |
| `.friends-header` | Friends header |
| `.friends-tabs` | Friends tab container |
| `.friends-tab` | Friends tab button |
| `.friends-tab-active` | Active friends tab |
| `.friends-page-content` | Friends content area |
| `.friends-list` | Friends collection |
| `.friends-list-heading` | Friends list heading |
| `.friends-state` | Loading, error, or empty state |
| `.friends-empty-icon` | Empty state illustration |
| `.friend-item` | Friend row |
| `.friend-avatar` | Friend avatar |
| `.friend-avatar-wrapper` | Friend avatar wrapper |
| `.friend-info` | Friend information |
| `.friend-actions` | Friend actions |
| `.friend-status` | Online status |
| `.friend-status-indicator` | Friend status indicator |
| `.friend-status-online` | Online status |
| `.friend-status-idle` | Idle status |
| `.friend-status-dnd` | Do not disturb status |
| `.friend-status-offline` | Offline status |

## Profile

| Class | Purpose |
| --- | --- |
| `.profile-container` | Profile wrapper |
| `.profile-banner` | Profile banner |
| `.profile-avatar` | Profile avatar |
| `.profile-header` | Profile heading |
| `.profile-info` | Profile information |
| `.profile-actions` | Profile actions |
| `.profile-bio` | Profile description |

## Settings

| Class | Purpose |
| --- | --- |
| `.settings-layout` | Settings layout |
| `.settings-sidebar` | Settings navigation |
| `.settings-content` | Settings content |
| `.settings-section` | Settings section |
| `.settings-title` | Section heading |
| `.settings-row` | Setting row |
| `.settings-description` | Setting description |

## Utility Classes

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

## 3\. Class Composition Rules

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

## 4\. Creating New Classes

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

## 5\. AI Agent Instructions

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
