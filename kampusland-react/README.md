# Kampusland – React + TypeScript (Vite)

A lightweight front‑end implementation of the **Kampusland** page for Primary Care Solutions, built with React + TypeScript and minimal CSS.

## Quick start

```bash
npm i
npm run dev
# open http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```

## Where to put your submit logic
- `src/components/forms/AdultForm.tsx` -> replace the `alert(...)` in `onSubmit`
- `src/components/forms/ChildForm.tsx` -> replace the `alert(...)` in `onSubmit`

You can POST to any backend (Firebase, Node/Express, etc.).

## Styling
Colors and global layout live in:
- `src/styles/variables.css`
- `src/styles/global.css`

## Structure
```text
src/
  pages/KampuslandPage.tsx
  components/
    Header.tsx
    Hero.tsx
    TransportationCTA.tsx
    NEMTInfo.tsx
    forms/
      AdultForm.tsx
      ChildForm.tsx
    Footer.tsx
  styles/
    variables.css
    global.css
  App.tsx
  main.tsx
```

---

_Note_: The copy is paraphrased from the public page to avoid long verbatim text; feel free to adjust wording to match your brand.
