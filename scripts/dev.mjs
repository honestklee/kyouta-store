import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const port = process.env.PORT || "3000";
const networkMode = process.argv.includes("--network");

function lanIPv4() {
  const nets = os.networkInterfaces();
  const candidates = [];

  for (const [name, addrs] of Object.entries(nets)) {
    const n = name.toLowerCase();
    if (
      /virtual|vmware|vbox|hyper-v|loopback|docker|wsl|bluetooth|vethernet|tunnel|isatap|pseudo/.test(
        n
      )
    ) {
      continue;
    }
    for (const addr of addrs || []) {
      const v4 = addr.family === "IPv4" || addr.family === 4;
      if (!v4 || addr.internal) continue;
      candidates.push(addr.address);
    }
  }

  const rank = (ip) =>
    ip.startsWith("192.168.")
      ? 3
      : ip.startsWith("10.")
        ? 2
        : /^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)
          ? 1
          : 0;

  candidates.sort((a, b) => rank(b) - rank(a));
  return candidates[0] || null;
}

const lan = lanIPv4();
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const hostname = networkMode ? "0.0.0.0" : "localhost";

const child = spawn(
  process.execPath,
  [nextBin, "dev", "--hostname", hostname, "--port", String(port)],
  {
    cwd: root,
    env: process.env,
    stdio: ["inherit", "pipe", "pipe"],
  }
);

const rewrite = (chunk, stream) => {
  let text = chunk.toString();
  if (networkMode && lan) {
    text = text.replaceAll("0.0.0.0", lan);
  }
  stream.write(text);
};

child.stdout.on("data", (chunk) => rewrite(chunk, process.stdout));
child.stderr.on("data", (chunk) => rewrite(chunk, process.stderr));
child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 0);
});
