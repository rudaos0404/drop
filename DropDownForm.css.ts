import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.75rem",
  padding: "1rem",
  borderRadius: "0.75rem",
  border: "1px solid #e2e2e2",
  backgroundColor: "#ffffff",
});

export const labelStyle = style({
  fontSize: "0.875rem",
  fontWeight: 600,
});

export const selectStyle = style({
  padding: "0.5rem 0.75rem",
  borderRadius: "0.5rem",
  border: "1px solid #d0d0d0",
  fontSize: "0.9rem",
  outline: "none",
  selectors: {
    "&:focus": {
      borderColor: "#4f46e5",
      boxShadow: "0 0 0 2px rgba(79, 70, 229, 0.15)",
    },
  },
});

export const buttons = style({
  display: "flex",
  justifyContent: "flex-end",
  gap: "0.5rem",
  marginTop: "0.5rem",
});

const baseButton = style({
  padding: "0.45rem 0.9rem",
  borderRadius: "999px",
  fontSize: "0.85rem",
  border: "none",
  cursor: "pointer",
  selectors: {
    "&:disabled": {
      opacity: 0.5,
      cursor: "default",
    },
  },
});

export const primaryBtn = style([
  baseButton,
  {
    backgroundColor: "#4f46e5",
    color: "#ffffff",
  },
]);

export const secondaryBtn = style([
  baseButton,
  {
    backgroundColor: "#f3f4f6",
    color: "#111827",
  },
]);
