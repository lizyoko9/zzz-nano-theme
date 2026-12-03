# ZZZ Nano Theme

[**Open the interactive preview**](https://lizyoko9.github.io/zzz-nano-theme/preview.html) · [Download the VSIX](https://github.com/lizyoko9/zzz-nano-theme/releases/latest)

| ZZZ Nano Dark | ZZZ Nano Light |
| --- | --- |
| [![Dark theme in VS Code](assets/dark.png)](assets/dark.png) | [![Light theme in VS Code](assets/light.png)](assets/light.png) |

ZZZ Nano is a minimalist color theme for **Neovim**, **Zed**, **VS Code**, and **Base24** tools. Its high-contrast, Nano-inspired palette takes cues from *Zenless Zone Zero*.

| Variant | Editor background | Control flow | Errors | Strings |
| --- | --- | --- | --- | --- |
| **ZZZ Nano Dark** | `#111214` | `#C8EC18` | `#D4F600` | `#D6CFAF` |
| **ZZZ Nano Light** | `#F2F3F0` | `#004DE6` | `#003EC2` | `#9A5B13` |

Neutral tones and font weight establish the syntax hierarchy. Each variant uses its control-flow hue for errors, and both share the Volt Green UI accent (`#D4F600`).

## Interactive preview

[Open the online preview](https://lizyoko9.github.io/zzz-nano-theme/preview.html) to switch between the two editor screenshots and explore the 24-color palettes. To view it offline, clone or download the repository and open [preview.html](preview.html).

## Installation

### VS Code

1. Download the `.vsix` from the [latest GitHub Release](https://github.com/lizyoko9/zzz-nano-theme/releases/latest).
2. Run **Extensions: Install from VSIX…** from the Command Palette and select the file.
3. Run **Preferences: Color Theme** and choose **ZZZ Nano Dark** or **ZZZ Nano Light**.

The VS Code extension requires VS Code 1.80 or later and uses the extension ID `lizyoko9.zzz-nano-theme`.

### Zed

Clone the repository, run **zed: install dev extension** from the Command Palette, and select its `zed/` directory. In the theme selector, choose **ZZZ Nano Dark** or **ZZZ Nano Light**.

For a manual installation on macOS or Linux, copy the theme JSON into Zed's user themes directory:

```sh
theme_dir="${XDG_CONFIG_HOME:-$HOME/.config}/zed/themes"
mkdir -p "$theme_dir"
cp zed/themes/zzz-nano.json "$theme_dir/"
```

### Neovim with lazy.nvim

```lua
{
  "lizyoko9/zzz-nano-theme",
  lazy = false,
  priority = 1000,
  config = function()
    vim.cmd.colorscheme("zzz-nano-dark") -- or "zzz-nano-light"
  end,
}
```

### Base24 with tinty

```sh
scheme_dir="$(tinty config --data-dir-path)/custom-schemes/base24"
mkdir -p "$scheme_dir"
cp base24/*.yaml "$scheme_dir/"
tinty list --custom-schemes
tinty apply base24-zzz-nano-dark # or base24-zzz-nano-light
```

## Build the VS Code package

Run from the repository root with Node.js 22 or later:

```sh
mkdir -p dist
(cd vscode && npx --yes @vscode/vsce@4.1.1 package --no-dependencies --out ../dist/)
```

The package version is read from `vscode/package.json`. Update `zed/extension.toml` alongside it when releasing both editor packages.

## License

[MIT](LICENSE)
