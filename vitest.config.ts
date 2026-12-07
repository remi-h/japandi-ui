import viteReact from "@vitejs/plugin-react"
import viteTsConfigPaths from "vite-tsconfig-paths"
import { defineConfig } from "vitest/config"

// Kept separate from vite.config.ts so tests don't boot the TanStack Start server.
export default defineConfig({
	plugins: [viteTsConfigPaths({ projects: ["./tsconfig.json"] }), viteReact()],
	test: {
		environment: "jsdom",
		include: ["src/**/*.test.{ts,tsx}"],
	},
})
