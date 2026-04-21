# UI Verification Rules

## Auto-Trigger Files
Verify automatically when ANY of these change:
.tsx, .jsx, .vue, .svelte, .html, .css, .scss, .sass,
.module.css, tailwind.config.*, globals.css,
layout.tsx, _app.tsx, +layout.svelte

## Verification Sequence (mandatory after every visual change)
1. Ensure dev server is running
2. Navigate to affected page
3. Desktop screenshot (1440x900)
4. Mobile screenshot (375x812)
5. Tablet screenshot (768x1024)
6. Check accessibility snapshot
7. Show screenshots to user, ask: "კარგად გამოიყურება?"

## What to Check Per Screenshot
- No horizontal scrollbar
- Text is readable (min 14px mobile, 16px desktop)
- Touch targets min 44x44px on mobile
- Navigation accessible
- Images scale properly
- No layout overflow or overlapping

## Accessibility Checks
- Every <img> has alt attribute
- Only one <h1> per page, no skipped heading levels
- Keyboard navigation works (Tab through all interactive elements)
- Visible focus indicators on every focusable element
- Color contrast: 4.5:1 for normal text, 3:1 for large text

## Performance Checks
- No console errors
- No broken resources (images, fonts, scripts)
- No 4xx/5xx network responses
- Page load < 3 seconds

## Interactive Elements
- Every visible button must be clickable
- Forms: fill + submit + verify success/error messages
- Links: verify they navigate correctly
- Modals: open, close with X/overlay/Escape

## Before/After Comparison
When modifying existing UI:
1. Take "before" screenshots first
2. Make changes
3. Take "after" screenshots
4. Show both to user
