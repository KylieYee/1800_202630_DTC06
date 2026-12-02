// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        login: resolve(__dirname, "login.html"),
        main: resolve(__dirname, "main.html"),
        goal: resolve(__dirname, "goal.html"),
        createReminder: resolve(__dirname, "createReminder.html"),
        addGoal: resolve(__dirname, "add-goal.html"),
        newEvent: resolve(__dirname, "newEvent.html"),
        reminder: resolve(__dirname, "reminder.html"),
        tracker: resolve(__dirname, "tracker.html"),
        profile: resolve(__dirname, "profile.html"),
      },
    },
  },
});
