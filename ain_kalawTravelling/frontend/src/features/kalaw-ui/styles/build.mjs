import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";
import postcss from "postcss";

const directory = path.dirname(fileURLToPath(import.meta.url));
const rootDirectory = path.dirname(directory);
const source = await fs.readFile(path.join(directory, "source.css"), "utf8");
const compiler = await compile(source, { base: directory, onDependency() {} });
const scanner = new Scanner({
  sources: [{ base: rootDirectory, pattern: "**/*.{js,jsx}", negated: false }],
});
const css = postcss.parse(compiler.build(scanner.scan()));

// Keep resets, typography, theme variables, and utilities inside the UI wrapper.
css.walkRules((rule) => {
  let parent = rule.parent;
  while (parent) {
    if (parent.type === "rule" || (parent.type === "atrule" && /keyframes$/.test(parent.name)))
      return;
    parent = parent.parent;
  }
  rule.selectors = rule.selectors.flatMap((selector) => {
    if (selector.includes(".kalaw-ui")) return selector;
    if (
      selector === "*" ||
      selector === "::before" ||
      selector === "::after" ||
      selector === "::backdrop"
    ) {
      return selector === "*"
        ? [".kalaw-ui", ".kalaw-ui *"]
        : [".kalaw-ui" + selector, ".kalaw-ui *" + selector];
    }
    if (selector === "html" || selector === ":host" || selector === ":root" || selector === "body")
      return ".kalaw-ui";
    return ".kalaw-ui " + selector;
  });
});
const animations = new Map();
css.walkAtRules("keyframes", (rule) => {
  animations.set(rule.params, "kalaw-" + rule.params);
  rule.params = "kalaw-" + rule.params;
});
css.walkDecls((declaration) => {
  if (declaration.prop.startsWith("animation") || declaration.prop.startsWith("--animate-")) {
    for (const [name, replacement] of animations) {
      declaration.value = declaration.value.replace(
        new RegExp("\\b" + name + "\\b", "g"),
        replacement,
      );
    }
  }
});

const fonts =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600;700&family=Karla:wght@400;500;600;700&family=Noto+Sans+Myanmar:wght@400;500;600;700&display=swap";
await fs.writeFile(
  path.join(rootDirectory, "styles.css"),
  '@import url("' +
    fonts +
    '");\n/* Generated from styles/source.css by npm run build:styles. */\n' +
    css.toString(),
);
console.log("Built scoped kalaw-ui/styles.css");
