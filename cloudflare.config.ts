import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "opq-pyramid",
    compatibilityDate: "2026-11-10",
  },
});
