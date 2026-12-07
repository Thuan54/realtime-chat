version: "1.0" name: "Discord" description: "A social communication platform for communities, gaming, messaging, and voice interaction." sourceUrl: "[https://discord.com](<https://discord.com>)"

theme: default: dark modes: \[dark, light\]

colors: brand: primary: "#5865F2" hover: "#4752C4" active: "#3C45A5" on-primary: "#FFFFFF"

background: primary: "#313338" secondary: "#2B2D31" tertiary: "#1E1F22" elevated: "#383A40"

surface: primary: "#2B2D31" secondary: "#232428" hover: "#35373C" selected: "#404249"

text: primary: "#F2F3F5" secondary: "#B5BAC1" muted: "#949BA4" link: "#00A8FC" inverse: "#232428"

status: success: "#23A55A" warning: "#F0B232" danger: "#F23F43" info: "#5865F2"

border: subtle: "#3F4147" default: "#4E5058" strong: "#6D6F78"

chat: mention: "#41405D" message-hover: "#2E3035" unread: "#FFFFFF"

typography: fontFamily: display: "Abcgintodiscordnord, Arial, sans-serif" body: "Abcgintodiscord, Arial, sans-serif" fallback: "Arial, sans-serif"

scale: xs: 12px sm: 14px md: 16px lg: 18px xl: 24px 2xl: 32px 3xl: 44px 4xl: 61px

weights: regular: 400 medium: 500 semibold: 600 bold: 700

lineHeight: tight: 1.15 normal: 1.5 relaxed: 1.7

spacing: base: 4px scale: \[4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80\]

radius: sm: 4px md: 8px lg: 12px xl: 16px pill: 999px

shadows: sm: "0 2px 4px rgba(0,0,0,0.15)" md: "0 4px 12px rgba(0,0,0,0.25)" lg: "0 8px 24px rgba(0,0,0,0.35)"

borders: thin: 1px normal: 2px

motion: fast: 150ms normal: 250ms slow: 350ms easing: "ease-in-out"

breakpoints: xs: 320px sm: 480px md: 768px lg: 1024px xl: 1280px 2xl: 1536px

layout: sidebar: serverNavigation: 72px channelNavigation: 240px memberList: 240px

header: height: 48px

content: maxWidth: 1440px padding: 24px

zIndex: base: 0 dropdown: 100 sticky: 200 overlay: 300 modal: 400 tooltip: 500

components: button: heights: sm: 32px md: 40px lg: 48px radius: 8px variants: - primary - secondary - outline - danger - ghost

input: height: 40px radius: 8px padding: 12px background: "#1E1F22" border: "#4E5058"

card: radius: 12px padding: 16px background: "#2B2D31"

avatar: sizes: \[24, 32, 40, 48, 64, 80, 128\] shape: circle

badge: radius: 999px padding: "2px 8px"

modal: radius: 16px padding: 24px overlay: "rgba(0,0,0,0.65)"

tooltip: radius: 6px padding: "6px 10px"

dropdown: radius: 8px padding: 8px

scrollbar: width: 8px radius: 8px

interaction: states:

```
- default
- hover
- focus
- active
- selected
- disabled
- loading
```

keyboard: escape: closeOverlay enter: activate tab: nextFocusableElement

transitions: hover: 150ms dropdown: 200ms modal: 250ms

responsive: mobile: maxWidth: 767px serverNavigation: compact channelNavigation: hidden memberList: hidden contentColumns: 1

tablet: minWidth: 768px maxWidth: 1023px channelNavigation: collapsible memberList: hidden contentColumns: 2

desktop: minWidth: 1024px channelNavigation: visible memberList: optional contentColumns: 3

## accessibility: minimumTouchTarget: 44px focusOutline: "2px solid #00A8FC" focusOffset: 2px respectReducedMotion: true keyboardNavigation: true semanticHTML: true

# Discord Design System

## 1\. Visual Identity

Discord uses a dark-first visual system with vibrant indigo accents, rounded surfaces, compact navigation, and friendly typography.

Design principles:

- Dark, comfortable interfaces.
- Clear visual hierarchy.
- Compact but readable layouts.
- Consistent spacing and alignment.
- Friendly, rounded components.
- Immediate interaction feedback.

## 2\. Color Usage

- Primary brand color: buttons, active navigation, and highlights.
- Primary background: main application workspace.
- Secondary background: sidebars and secondary panels.
- Elevated surfaces: menus, cards, and dialogs.
- Muted text: timestamps, descriptions, and secondary information.
- Status colors: success, warning, error, and information.

Never rely on color alone to communicate interaction states.

## 3\. Typography

- Display: marketing headlines and major page titles.
- Headings: section titles and dialog headings.
- Body: messages, descriptions, and general content.
- Small: metadata, timestamps, and labels.

Use consistent font weights and avoid excessively compressed line heights.

## 4\. Layout Architecture

The desktop application follows a multi-panel structure:

1. Server navigation.
2. Channel navigation.
3. Main content area.
4. Optional member list.

The mobile interface prioritizes the main content and uses compact or hidden navigation panels.

Use CSS Grid and Flexbox for flexible layouts.

## 5\. Component Guidelines

All reusable components must support:

- Consistent dimensions and spacing.
- Defined color variants.
- Hover, focus, active, and disabled states.
- Keyboard accessibility.
- Responsive sizing.
- Consistent border radius.
- Appropriate loading and error states.

Components should use shared design tokens rather than hardcoded styling.

## 6\. Interaction Guidelines

- Use subtle transitions for hover and focus.
- Provide immediate feedback for actions.
- Close overlays using Escape.
- Support keyboard navigation.
- Prevent background interaction when modal dialogs are active.
- Respect reduced-motion preferences.
- Clearly distinguish selected and disabled elements.

## 7\. Responsive Guidelines

- Mobile: prioritize content and simplify navigation.
- Tablet: use collapsible navigation and reduced panels.
- Desktop: display the full multi-panel layout.

Avoid horizontal overflow and maintain usable touch targets.

## 8\. Accessibility

- Maintain WCAG AA contrast where applicable.
- Provide visible keyboard focus indicators.
- Use semantic HTML elements.
- Include accessible names for icon-only buttons.
- Support keyboard navigation.
- Respect reduced-motion preferences.
- Maintain a minimum 44px touch target where practical.

## 9\. Implementation Rules

1. Define global tokens as CSS custom properties.
2. Build reusable components.
3. Avoid duplicating styles.
4. Use consistent naming conventions.
5. Keep layout responsive.
6. Support dark and light themes.
7. Use SVG icons where appropriate.
8. Load custom fonts with fallback fonts.
9. Test interactive states.
10. Keep accessibility requirements throughout development.

## 10\. Design Fidelity

This document provides a Discord-inspired implementation baseline, not a verified extraction of every production Discord design token.

Use actual product screenshots and supplied assets as the source of truth for exact screen layouts, spacing, imagery, and component behavior.