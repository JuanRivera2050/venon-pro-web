import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const src = join(process.cwd(), "public", "api", "contacto.php");
const dest = join(process.cwd(), "out", "api", "contacto.php");

if (!existsSync(src)) {
  console.error("✗ Missing public/api/contacto.php");
  process.exit(1);
}

if (!existsSync(join(process.cwd(), "out"))) {
  console.warn("⚠ out/ not found — run next build first");
  process.exit(0);
}

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
console.log("✓ out/api/contacto.php ensured");
