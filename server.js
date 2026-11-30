const { spawn } = require("node:child_process");

const port = process.env.PORT || 3000;

const app = spawn(
  "./node_modules/.bin/next",
  ["start", "-p", String(port)],
  {
    stdio: "inherit",
    env: process.env,
  }
);

app.on("error", (error) => {
  console.error("Failed to start Next.js:", error);
  process.exit(1);
});

app.on("exit", (code) => {
  process.exit(code ?? 1);
});
