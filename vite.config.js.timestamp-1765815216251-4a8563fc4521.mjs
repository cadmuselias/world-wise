// vite.config.js
import { defineConfig } from "file:///D:/Web%20Devlopment/React/React%20files/worldwise/node_modules/vite/dist/node/index.js";
import react from "file:///D:/Web%20Devlopment/React/React%20files/worldwise/node_modules/@vitejs/plugin-react/dist/index.js";
import eslint from "file:///D:/Web%20Devlopment/React/React%20files/worldwise/node_modules/vite-plugin-eslint/dist/index.mjs";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    eslint({
      include: ["src/**/*.js", "src/**/*.jsx"],
      exclude: ["node_modules/**"],
      failOnWarning: false,
      failOnError: false,
      emitWarning: true,
      emitError: true
    })
  ],
  server: {
    hmr: {
      overlay: false
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxXZWIgRGV2bG9wbWVudFxcXFxSZWFjdFxcXFxSZWFjdCBmaWxlc1xcXFx3b3JsZHdpc2VcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkQ6XFxcXFdlYiBEZXZsb3BtZW50XFxcXFJlYWN0XFxcXFJlYWN0IGZpbGVzXFxcXHdvcmxkd2lzZVxcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRDovV2ViJTIwRGV2bG9wbWVudC9SZWFjdC9SZWFjdCUyMGZpbGVzL3dvcmxkd2lzZS92aXRlLmNvbmZpZy5qc1wiO2ltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gXCJ2aXRlXCI7XG5pbXBvcnQgcmVhY3QgZnJvbSBcIkB2aXRlanMvcGx1Z2luLXJlYWN0XCI7XG5pbXBvcnQgZXNsaW50IGZyb20gXCJ2aXRlLXBsdWdpbi1lc2xpbnRcIjtcblxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgcGx1Z2luczogW1xuICAgIHJlYWN0KCksXG4gICAgZXNsaW50KHtcbiAgICAgIGluY2x1ZGU6IFtcInNyYy8qKi8qLmpzXCIsIFwic3JjLyoqLyouanN4XCJdLFxuICAgICAgZXhjbHVkZTogW1wibm9kZV9tb2R1bGVzLyoqXCJdLFxuICAgICAgZmFpbE9uV2FybmluZzogZmFsc2UsXG4gICAgICBmYWlsT25FcnJvcjogZmFsc2UsXG4gICAgICBlbWl0V2FybmluZzogdHJ1ZSxcbiAgICAgIGVtaXRFcnJvcjogdHJ1ZSxcbiAgICB9KSxcbiAgXSxcbiAgc2VydmVyOiB7XG4gICAgaG1yOiB7XG4gICAgICBvdmVybGF5OiBmYWxzZSxcbiAgICB9LFxuICB9LFxufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXVVLFNBQVMsb0JBQW9CO0FBQ3BXLE9BQU8sV0FBVztBQUNsQixPQUFPLFlBQVk7QUFFbkIsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUztBQUFBLElBQ1AsTUFBTTtBQUFBLElBQ04sT0FBTztBQUFBLE1BQ0wsU0FBUyxDQUFDLGVBQWUsY0FBYztBQUFBLE1BQ3ZDLFNBQVMsQ0FBQyxpQkFBaUI7QUFBQSxNQUMzQixlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixXQUFXO0FBQUEsSUFDYixDQUFDO0FBQUEsRUFDSDtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sS0FBSztBQUFBLE1BQ0gsU0FBUztBQUFBLElBQ1g7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
