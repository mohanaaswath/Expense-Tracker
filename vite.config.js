import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
const base = process.env.VERCEL ? "/" : "/Expense-Tracker/";

export default defineConfig({
  base,
  plugins: [react()],
});
