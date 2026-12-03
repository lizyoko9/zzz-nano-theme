import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
if (args.length > 1 || (args[0] && args[0] !== "--check")) {
  console.error("Usage: node scripts/sync-themes.mjs [--check]");
  process.exit(2);
}
const check = args[0] === "--check";
const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const readJSON = (path) => JSON.parse(read(path));
let dirty = false;

function update(path, content) {
  if (read(path) === content) return;
  if (check) {
    console.error(path + " is out of sync");
    dirty = true;
  } else {
    writeFileSync(new URL("../" + path, import.meta.url), content);
  }
}

function writeJSON(path, content) {
  update(path, JSON.stringify(content, null, 2) + "\n");
}

const variantRoles = {
  dark: {
    added: "#79CCA9",
    modified: "#E1B56B",
    removed: "#89AFFF",
    ansi: [
      "base00", "#DC83AD", "added", "modified", "removed", "#BD9CF4", "#65C5CF", "base05",
      "base03", "#F2ABD0", "#9DE4C6", "#F4D39A", "#B3CAFF", "#D8BCFF", "#98E2E7", "base07",
    ],
  },
  light: {
    added: "#2C6A57",
    modified: "#8A550D",
    removed: "#3153A0",
    ansi: [
      "base07", "#89325D", "added", "modified", "base0E", "#6943A1", "#296670", "base05",
      "base09", "#76264F", "#165945", "#6E430D", "#203EA6", "#573586", "#005961", "base06",
    ],
  },
};

const ansiNames = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"];

function paletteFor(variant) {
  const yaml = read("base24/zzz-nano-" + variant + ".yaml");
  const entries = [...yaml.matchAll(/^  (base[\dA-F]{2}): "([\dA-F]{6})"$/gm)]
    .map(([, name, color]) => [name, "#" + color]);
  const base = Object.fromEntries(entries);
  const requiredBases = Array.from({ length: 24 }, (_, index) =>
    "base" + index.toString(16).toUpperCase().padStart(2, "0"));
  if (entries.length !== 24 || requiredBases.some((name) => !base[name])) {
    throw new Error("Expected exactly 24 Base24 colors for " + variant);
  }
  const { added, modified, removed, ansi } = variantRoles[variant];
  const palette = {
    ...base, added, modified, removed,
    pill: "#D4F600",
    pillText: "#111111",
    focus: variant === "dark" ? "#D4F600" : base.base0E,
  };
  palette.ansi = ansi.map((value) => palette[value] ?? value);
  return palette;
}

function assignColors(target, palette, groups) {
  for (const [reference, properties] of Object.entries(groups)) {
    const [role, opacity = ""] = reference.split("/");
    for (const property of properties.split(/\s+/).filter(Boolean)) {
      target[property] = palette[role] + opacity;
    }
  }
}

function mix(background, foreground, opacity) {
  let result = "#";
  for (const offset of [1, 3, 5]) {
    const start = parseInt(background.slice(offset, offset + 2), 16);
    const end = parseInt(foreground.slice(offset, offset + 2), 16);
    result += Math.round(start + (end - start) * opacity)
      .toString(16).toUpperCase().padStart(2, "0");
  }
  return result;
}

const vsCodeColors = {
  focus: "focusBorder tab.activeBorderTop panelTitle.activeBorder",
  pill: "activityBarBadge.background statusBar.debuggingBackground statusBarItem.remoteBackground button.background",
  pillText: "activityBarBadge.foreground statusBar.debuggingForeground statusBarItem.remoteForeground button.foreground",
  "pill/66": "editor.findMatchBackground",
  base00: "editor.background editorGutter.background tab.activeBackground",
  base01: "editor.lineHighlightBackground editor.inactiveSelectionBackground statusBar.background statusBar.noFolderBackground list.hoverBackground input.background diffEditor.unchangedRegionBackground",
  base02: `editor.selectionBackground editorIndentGuide.background1 editorWhitespace.foreground editorWidget.border
    editorSuggestWidget.selectedBackground sideBar.border tab.border list.activeSelectionBackground panel.border input.border
    diffEditor.border diffEditor.diagonalFill`,
  "base02/99": "editor.wordHighlightBackground",
  base03: "editorLineNumber.foreground editorIndentGuide.activeBackground1 activityBar.inactiveForeground titleBar.inactiveForeground tab.inactiveForeground gitDecoration.ignoredResourceForeground",
  base04: "descriptionForeground editorInfo.foreground sideBar.foreground statusBar.foreground diffEditor.unchangedRegionForeground git.blame.editorDecorationForeground",
  base05: "foreground editor.foreground sideBarTitle.foreground titleBar.activeForeground terminal.foreground input.foreground",
  base07: "editorLineNumber.activeForeground activityBar.foreground tab.activeForeground list.activeSelectionForeground panelTitle.activeForeground",
  base08: "errorForeground editorError.foreground",
  base0B: "editorWarning.foreground",
  base0C: "gitDecoration.submoduleResourceForeground",
  base0E: "editorCursor.foreground",
  "base0E/33": "editor.findMatchHighlightBackground",
  base10: "editorWidget.background editorSuggestWidget.background sideBar.background sideBarSectionHeader.background tab.inactiveBackground editorGroupHeader.tabsBackground panel.background",
  base11: "activityBar.background titleBar.activeBackground titleBar.inactiveBackground terminal.background",
  "base11/55": "diffEditor.unchangedRegionShadow",
  added: "gitDecoration.addedResourceForeground gitDecoration.untrackedResourceForeground editorGutter.addedBackground minimapGutter.addedBackground editorOverviewRuler.addedForeground diffEditorOverview.insertedForeground",
  modified: `gitDecoration.modifiedResourceForeground gitDecoration.renamedResourceForeground gitDecoration.stageModifiedResourceForeground
    gitDecoration.conflictingResourceForeground editorGutter.modifiedBackground minimapGutter.modifiedBackground editorOverviewRuler.modifiedForeground
    diffEditor.move.border diffEditor.moveActive.border`,
  removed: "gitDecoration.deletedResourceForeground gitDecoration.stageDeletedResourceForeground editorGutter.deletedBackground minimapGutter.deletedBackground editorOverviewRuler.deletedForeground diffEditorOverview.removedForeground",
  "added/28": "diffEditor.insertedLineBackground diffEditorGutter.insertedLineBackground editorGutter.addedSecondaryBackground",
  "modified/28": "editorGutter.modifiedSecondaryBackground",
  "removed/28": "diffEditor.removedLineBackground diffEditorGutter.removedLineBackground editorGutter.deletedSecondaryBackground",
  "added/50": "diffEditor.insertedTextBackground",
  "removed/50": "diffEditor.removedTextBackground",
};

const textMateRoles = {
  Comments: "base03",
  "Keywords & Control Flow": "base0E",
  Strings: "base0B",
  "Functions & Methods": "base0D",
  "Classes & Types": "base0A",
  "Constants & Numbers": "base09",
  "Variables & Parameters": "base05",
  "Operators & Punctuation": "base0C",
  "Decorators & Tags": "base0F",
  "Invalid / Errors": "base08",
};

const semanticRoles = {
  variable: "base05", parameter: "base05", function: "base0D", method: "base0D",
  keyword: "base0E", string: "base0B", comment: "base03", type: "base0A",
  class: "base0A", number: "base09",
};

function syncVSCode(variant, palette) {
  const path = "vscode/themes/zzz-nano-" + variant + ".json";
  const theme = readJSON(path);
  assignColors(theme.colors, palette, vsCodeColors);
  palette.ansi.forEach((color, index) => {
    const name = (index < 8 ? "" : "Bright") + ansiNames[index % 8];
    theme.colors["terminal.ansi" + name] = color;
  });
  for (const token of theme.tokenColors) {
    const role = textMateRoles[token.name];
    if (role) token.settings.foreground = palette[role];
  }
  for (const [token, role] of Object.entries(semanticRoles)) {
    const style = theme.semanticTokenColors[token];
    if (typeof style === "object") {
      style.foreground = palette[role];
    } else {
      theme.semanticTokenColors[token] = palette[role];
    }
  }
  writeJSON(path, theme);
}

const zedColors = {
  focus: "border.focused border.selected",
  base00: "toolbar.background tab.active_background editor.background editor.gutter.background",
  base01: "border.variant elevated_surface.background element.background status_bar.background editor.active_line.background error.background",
  base02: "border element.hover element.selected editor.indent_guide",
  base03: "text.placeholder text.disabled icon.muted editor.line_number editor.indent_guide_active hint ignored",
  base04: "text.muted icon info",
  base05: "text editor.foreground terminal.foreground",
  base07: "editor.active_line_number",
  base08: "error error.border",
  base0B: "warning",
  base0E: "text.accent icon.accent",
  base10: "surface.background tab_bar.background tab.inactive_background panel.background",
  base11: "background title_bar.background terminal.background",
  added: "created created.border",
  modified: "modified modified.border renamed renamed.border conflict conflict.border",
  removed: "deleted deleted.border",
  "added/28": "created.background",
  "modified/28": "modified.background renamed.background conflict.background",
  "removed/28": "deleted.background",
};

const zedSyntax = {
  base03: "comment comment.doc",
  base05: "variable variable.special property",
  base07: "title",
  base09: "constant number boolean",
  base0A: "constructor type",
  base0B: "string string.regex",
  base0C: "string.escape operator punctuation punctuation.bracket",
  base0D: "function function.method",
  base0E: "keyword",
  base0F: "attribute tag",
};

function syncZed(palettes) {
  const path = "zed/themes/zzz-nano.json";
  const family = readJSON(path);
  for (const theme of family.themes) {
    const palette = palettes[theme.appearance];
    assignColors(theme.style, palette, zedColors);
    for (const [role, captures] of Object.entries(zedSyntax)) {
      for (const name of captures.split(" ")) theme.style.syntax[name].color = palette[role];
    }
    palette.ansi.forEach((color, index) => {
      const name = (index < 8 ? "" : "bright_") + ansiNames[index % 8].toLowerCase();
      theme.style["terminal.ansi." + name] = color;
    });
    const localPlayer = theme.style.players[0];
    localPlayer.cursor = palette.base0E;
    localPlayer.background = palette.pill;
    localPlayer.selection = palette.base02 + "CC";
  }
  writeJSON(path, family);
}

const luaRoles = {
  bg: "base00", bg_alt: "base01", bg_sel: "base02", bg_dark: "base10", bg_deep: "base11",
  comment: "base03", muted: "base04", fg: "base05", fg_light: "base06", fg_strong: "base07",
  accent: "base0E", error: "base08", string: "base0B", func: "base0D", type: "base0A",
  constant: "base09", operator: "base0C", misc: "base0F", ui_bg: "pill", ui_fg: "pillText",
  focus: "focus", added: "added", modified: "modified", removed: "removed",
};

function syncLua(palettes) {
  const lines = ["-- Generated by scripts/sync-themes.mjs.", "local M = {}", ""];
  for (const [variant, palette] of Object.entries(palettes)) {
    lines.push("M." + variant + " = {");
    for (const [name, role] of Object.entries(luaRoles)) {
      lines.push('  ' + name + ' = "' + palette[role] + '",');
    }
    for (const name of ["added", "modified", "removed"]) {
      lines.push('  ' + name + '_bg = "' + mix(palette.base00, palette[name], 0.16) + '",');
    }
    lines.push('  modified_text_bg = "' + mix(palette.base00, palette.modified, 0.33) + '",');
    lines.push("  ansi = {");
    for (let index = 0; index < 16; index += 4) {
      const colors = palette.ansi.slice(index, index + 4).map((hex) => JSON.stringify(hex));
      lines.push("    " + colors.join(", ") + ",");
    }
    lines.push("  },", "}", "");
  }
  lines.push("return M", "");
  update("lua/zzz-nano/palette.lua", lines.join("\n"));
}

function replaceOrThrow(text, pattern, replacement, description) {
  if (!new RegExp(pattern.source, pattern.flags.replace("g", "")).test(text)) {
    throw new Error("Could not find " + description + ".");
  }
  return text.replace(pattern, replacement);
}

function syncPreview(palettes) {
  const path = "preview.html";
  let html = read(path);
  const { dark, light } = palettes;

  html = replaceOrThrow(
    html,
    /(<li data-key="(base[\dA-F]{2})" data-light=")#[\dA-F]{6}(">\s*<button[^>]*--chip: )#[\dA-F]{6}([\s\S]*?class="swatch-value">)#[\dA-F]{6}/g,
    (_, start, key, chip, value) => start + light[key] + chip + dark[key] + value + dark[key],
    "preview swatches",
  );

  const sampleRoles = { bg: "base00", ctrl: "base0E", str: "base0B", error: "base08" };
  const lightStart = html.indexOf('[data-variant="light"] {');
  const lightEnd = html.indexOf("}", lightStart);
  if (lightStart < 0 || lightEnd < 0) throw new Error("Could not find the light preview variables.");
  const setSamples = (css, palette) => {
    for (const [name, role] of Object.entries(sampleRoles)) {
      css = replaceOrThrow(css, new RegExp("(--sample-" + name + ": )#[\\dA-F]{6}"), "$1" + palette[role], "--sample-" + name);
    }
    return css;
  };
  html = setSamples(html.slice(0, lightStart), dark)
    + setSamples(html.slice(lightStart, lightEnd), light)
    + html.slice(lightEnd);

  html = replaceOrThrow(html, /(<meta name="theme-color" content=")#[\dA-F]{6}/, "$1" + dark.base11, "theme-color");
  html = replaceOrThrow(html, /(<span id="editor-background">)#[\dA-F]{6}/, "$1" + dark.base00, "editor background caption");
  update(path, html);
}

function syncReadme(palettes) {
  const path = "README.md";
  let readme = read(path);
  for (const [variant, palette] of Object.entries(palettes)) {
    const label = "ZZZ Nano " + variant[0].toUpperCase() + variant.slice(1);
    const cells = ["base00", "base0E", "base08", "base0B"].map((role) => "`" + palette[role] + "`");
    readme = replaceOrThrow(
      readme,
      new RegExp("^\\| \\*\\*" + label + "\\*\\* \\|.*$", "m"),
      "| **" + label + "** | " + cells.join(" | ") + " |",
      "the " + label + " row in README.md",
    );
  }
  update(path, readme);
}

const version = read("VERSION").trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error("VERSION must use major.minor.patch.");
const zedManifest = read("zed/extension.toml");
if (!/^version = "[^"]+"$/m.test(zedManifest)) {
  throw new Error("Could not find version in zed/extension.toml.");
}

const palettes = Object.fromEntries(
  Object.keys(variantRoles).map((variant) => [variant, paletteFor(variant)]),
);
for (const [variant, palette] of Object.entries(palettes)) syncVSCode(variant, palette);
syncZed(palettes);
syncLua(palettes);
syncPreview(palettes);
syncReadme(palettes);

const vsCodeManifest = readJSON("vscode/package.json");
vsCodeManifest.version = version;
writeJSON("vscode/package.json", vsCodeManifest);
update("zed/extension.toml", zedManifest.replace(/^version = "[^"]+"$/m, 'version = "' + version + '"'));
if (dirty) process.exitCode = 1;
