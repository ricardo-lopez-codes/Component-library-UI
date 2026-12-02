# UI_KIT — React Component Library

## Overview

This project delivers a reusable, accessible React + Vite UI component library featuring customizable `Button`, `Card`, and `Modal` primitives alongside an interactive dark-mode showcase playground.

**Live Demo:** https://component-library-ui.onrender.com

## Quick Start

```bash
npm install
npm run dev
```

To create a production bundle:

```bash
npm run build
```

## Component API Reference

Import any component from the barrel entry point:

```jsx
import { Button, Card, Modal } from './components/ui';
```

### `Button`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'primary'` | Visual style variant of the button. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls padding and font size. |
| `disabled` | `boolean` | `false` | Disables interaction and applies muted opacity. |
| `loading` | `boolean` | `false` | Displays a spinner, sets `aria-busy`, and blocks clicks. |
| `fullWidth` | `boolean` | `false` | Expands the button to 100% container width. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native HTML button type attribute. |
| `onClick` | `(event) => void` | `undefined` | Click handler (suppressed when `disabled` or `loading`). |
| `className` | `string` | `''` | Optional additional CSS class names. |
| `children` | `ReactNode` | `undefined` | Button label or inner content. |

```jsx
<Button variant="primary" size="md" loading={isSaving} onClick={handleSave}>
  Save Changes
</Button>
```

### `Card`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string \| ReactNode` | `undefined` | Optional heading rendered in the card header. |
| `subtitle` | `string \| ReactNode` | `undefined` | Optional secondary text below the title. |
| `badge` | `string \| ReactNode` | `undefined` | Optional status pill aligned to the header right. |
| `footer` | `ReactNode` | `undefined` | Optional footer slot for actions or metadata. |
| `variant` | `'default' \| 'elevated' \| 'outlined'` | `'default'` | Surface treatment and elevation style. |
| `interactive` | `boolean` | `false` | Adds hover border highlight and subtle lift. |
| `className` | `string` | `''` | Optional additional CSS class names. |
| `children` | `ReactNode` | `undefined` | Main card body content. |

```jsx
<Card
  variant="elevated"
  interactive
  title="Deployment Status"
  subtitle="us-east-1"
  badge="ACTIVE"
  footer={<Button size="sm">View Logs</Button>}
>
  All production instances are healthy.
</Card>
```

### `Modal`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | `false` | Controls whether the modal is mounted and visible. |
| `onClose` | `() => void` | `undefined` | Callback invoked on close button, `Escape`, or backdrop click. |
| `title` | `string` | `undefined` | Modal header title linked via `aria-labelledby`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sets maximum dialog width (`400px`, `540px`, or `720px`). |
| `closeOnBackdrop` | `boolean` | `true` | Allows closing the modal when clicking outside the dialog. |
| `footer` | `ReactNode` | `undefined` | Optional footer slot for confirmation or form buttons. |
| `children` | `ReactNode` | `undefined` | Scrollable body content inside the dialog. |

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Deletion"
  size="sm"
  footer={
    <>
      <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
      <Button variant="danger" onClick={handleDelete}>Delete</Button>
    </>
  }
>
  This action cannot be undone.
</Modal>
```

## Submission Note

- **Component Architecture:** Each primitive in `src/components/ui/` pairs a focused functional component with a dedicated stylesheet and is re-exported through `src/components/ui/index.js`. Slot props (`badge`, `footer`, `children`) are conditionally rendered so omitted sections leave no empty wrappers, while `...rest` forwarding keeps native attributes intact.
- **Accessibility Choices:** `Button` preserves `:focus-visible` outlines, native `disabled` semantics, and `aria-busy` during loading states. `Modal` implements `role="dialog"`, `aria-modal="true"`, and `useId()`-linked `aria-labelledby`, registers a `window` `keydown` listener for `Escape` dismissal, locks `document.body.style.overflow` while open, and restores both listeners and previous overflow styles in its `useEffect` cleanup.
- **Lessons Learned:** Isolating modal side effects into a single `useEffect` gated by `isOpen` prevents orphaned listeners or stuck scroll locks, and centralizing shared design tokens in `src/index.css` keeps component stylesheets small and consistent.
