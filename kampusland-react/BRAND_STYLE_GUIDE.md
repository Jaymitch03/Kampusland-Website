# Kampusland Brand Style Guide

This guide defines the core design tokens and usage rules for the Kampusland frontend project.

---

## Colors

| Name            | Variable         | Hex     | Usage                                   |
|-----------------|------------------|---------|-----------------------------------------|
| Primary Green   | `--green`        | #2e7d32 | Buttons, adult form border/header, links |
| Dark Green      | `--green-600`    | #1b5e20 | Hover states for primary actions         |
| Olive Green     | `--sky`          | #558b2f | Children's form border/header, accents   |
| Dark Brown      | `--text`         | #3e2723 | Main text                                |
| Soft Brown      | `--muted`        | #5d4037 | Secondary text, subtitles                |
| Warm Beige      | `--border`       | #d7ccc8 | Borders, dividers                        |
| Off-White       | `--bg`           | #fdfcf9 | Background                               |

---

## Typography

- **Font Family**: `system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`
- **Headings**: Bold, uppercase tracking for labels; `.h1`, `.h2` classes defined in CSS.
- **Body**: 16px base size, normal weight, dark brown (`--text`).

---

## Components

### Header & Footer
- Use the **Kampusland logo** (`/src/assets/kampusland-logo.png`).
- Navigation items styled as **pills** with neutral border.

### Buttons
- `.btn.primary` → green background, white text.
- `.btn.sky` → olive background, white text (used in child form).
- `.btn.outline` → white background, brown text, beige border.

### Forms
- **Adult Form** → green header background, white text, green border.
- **Children's Form** → olive header background, white text, olive border.
- Inputs styled with rounded corners, beige border, and consistent padding.

---

## Usage Rules

- **Consistency**: Always use variables from `variables.css` for colors. Do not hard-code hex values.
- **Accessibility**: Ensure sufficient contrast (WCAG AA). Green and olive are paired with white text; body text uses dark brown for readability.
- **Spacing**: Use `.container`, `.stack`, `.row`, and `.grid` classes to maintain consistent layout and rhythm.
- **Responsive**: `.grid-2` breaks into a single column below 900px. Forms and CTA adapt accordingly.

---

## Assets

- Logo: `/src/assets/kampusland-logo.png` (PNG)
- Favicon: Linked in `index.html` using the same logo.

---

_Last updated: Sept 2025_
