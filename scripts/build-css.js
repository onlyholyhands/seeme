/* eslint-disable @typescript-eslint/no-require-imports */
const { compile } = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");
const path = require("path");
const fs = require("fs");

async function buildCss() {
  const base = path.resolve(__dirname, "..");
  const srcDir = path.join(base, "src");

  const scanner = new Scanner({
    sources: [
      {
        base: srcDir,
        pattern: "**/*.{js,ts,jsx,tsx,html}",
        negated: false,
      },
    ],
  });

  const candidates = scanner.scan();

  const compiler = await compile('@import "tailwindcss";', {
    from: path.join(srcDir, "app/tailwind.css"),
    base,
    onDependency: () => {},
  });

  const css = compiler.build(candidates);
  const outPath = path.join(srcDir, "app/tailwind.css");
  fs.writeFileSync(outPath, css, "utf8");

  console.log(
    `[build-css] Successfully compiled ${candidates.length} candidates (${(
      css.length / 1024
    ).toFixed(1)} KB) to ${path.relative(base, outPath)}`
  );
}

buildCss().catch((err) => {
  console.error("[build-css] Compilation failed:", err);
  process.exit(1);
});
