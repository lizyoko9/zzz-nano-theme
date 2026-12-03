local M = {}
local palettes = require("zzz-nano.palette")

function M.load(variant)
  variant = variant or (vim.o.background == "light" and "light" or "dark")
  local p = palettes[variant] or palettes.dark

  vim.cmd("hi clear")
  if vim.fn.exists("syntax_on") then
    vim.cmd("syntax reset")
  end
  vim.o.termguicolors = true
  vim.o.background = variant
  vim.g.colors_name = "zzz-nano-" .. variant

  local hi = function(group, opts)
    vim.api.nvim_set_hl(0, group, opts)
  end

  -- Editor UI
  hi("Normal",        { fg = p.fg, bg = p.bg })
  hi("NormalFloat",   { fg = p.fg, bg = p.bg_dark })
  hi("FloatBorder",   { fg = p.bg_sel, bg = p.bg_dark })
  hi("CursorLine",    { bg = p.bg_alt })
  hi("CursorLineNr",  { fg = p.fg_strong, bold = true })
  hi("LineNr",        { fg = p.comment })
  hi("SignColumn",    { bg = p.bg })
  hi("Visual",        { bg = p.bg_sel })
  hi("Search",        { fg = p.ui_fg, bg = p.ui_bg, bold = true })
  hi("IncSearch",     { fg = p.ui_fg, bg = p.ui_bg, bold = true })
  hi("StatusLine",    { fg = p.muted, bg = p.bg_alt })
  hi("StatusLineNC",  { fg = p.comment, bg = p.bg_dark })
  hi("VertSplit",     { fg = p.bg_sel })
  hi("WinSeparator",  { fg = p.bg_sel })
  hi("Pmenu",         { fg = p.fg, bg = p.bg_dark })
  hi("PmenuSel",      { fg = p.ui_fg, bg = p.ui_bg, bold = true })
  hi("MatchParen",    { fg = p.accent, bg = p.bg_sel, bold = true })

  -- Core Syntax (Nano Philosophy)
  hi("Comment",       { fg = p.comment, italic = true })
  hi("Keyword",       { fg = p.accent, bold = true })
  hi("Conditional",   { fg = p.accent, bold = true })
  hi("Repeat",        { fg = p.accent, bold = true })
  hi("Statement",     { fg = p.accent, bold = true })
  hi("Exception",     { fg = p.error, bold = true })
  hi("Include",       { fg = p.accent, bold = true })
  hi("String",        { fg = p.string })
  hi("Character",     { fg = p.string })
  hi("Function",      { fg = p.func, bold = true })
  hi("Identifier",    { fg = p.fg })
  hi("Type",          { fg = p.type })
  hi("Constant",      { fg = p.constant })
  hi("Number",        { fg = p.constant })
  hi("Boolean",       { fg = p.constant })
  hi("Operator",      { fg = p.operator })
  hi("Delimiter",     { fg = p.operator })
  hi("PreProc",       { fg = p.misc })
  hi("Special",       { fg = p.operator })
  hi("Error",         { fg = p.error, bold = true, underline = true })
  hi("Todo",          { fg = p.ui_fg, bg = p.ui_bg, bold = true })

  -- Treesitter
  hi("@comment",              { link = "Comment" })
  hi("@keyword",              { fg = p.accent, bold = true })
  hi("@keyword.return",       { fg = p.accent, bold = true })
  hi("@keyword.conditional",  { fg = p.accent, bold = true })
  hi("@keyword.repeat",       { fg = p.accent, bold = true })
  hi("@keyword.exception",    { fg = p.error, bold = true })
  hi("@string",               { fg = p.string })
  hi("@function",             { fg = p.func, bold = true })
  hi("@function.call",        { fg = p.func })
  hi("@method",               { fg = p.func, bold = true })
  hi("@variable",             { fg = p.fg })
  hi("@variable.parameter",   { fg = p.fg })
  hi("@variable.member",      { fg = p.fg })
  hi("@type",                 { fg = p.type })
  hi("@type.builtin",         { fg = p.type })
  hi("@number",               { fg = p.constant })
  hi("@boolean",              { fg = p.constant })
  hi("@operator",             { fg = p.operator })
  hi("@punctuation",          { fg = p.operator })
  hi("@attribute",            { fg = p.misc })

  -- LSP Diagnostics (Unified Accent + Bold, Zero Red)
  hi("DiagnosticError",          { fg = p.error, bold = true })
  hi("DiagnosticWarn",           { fg = p.string, bold = true })
  hi("DiagnosticInfo",           { fg = p.muted })
  hi("DiagnosticHint",           { fg = p.comment })
  hi("DiagnosticUnderlineError", { sp = p.error, undercurl = true })
  hi("DiagnosticUnderlineWarn",  { sp = p.string, undercurl = true })
  hi("DiagnosticVirtualTextError", { fg = p.ui_fg, bg = p.ui_bg, bold = true })

  -- Terminal ANSI 16
  vim.g.terminal_color_0  = variant == "dark" and p.bg or p.fg
  vim.g.terminal_color_1  = p.error
  vim.g.terminal_color_2  = p.string
  vim.g.terminal_color_3  = p.type
  vim.g.terminal_color_4  = p.func
  vim.g.terminal_color_5  = p.accent
  vim.g.terminal_color_6  = p.operator
  vim.g.terminal_color_7  = variant == "dark" and p.fg or p.bg
  vim.g.terminal_color_8  = p.comment
  vim.g.terminal_color_9  = p.error
  vim.g.terminal_color_10 = p.string
  vim.g.terminal_color_11 = p.constant
  vim.g.terminal_color_12 = p.fg_light
  vim.g.terminal_color_13 = p.accent
  vim.g.terminal_color_14 = p.muted
  vim.g.terminal_color_15 = p.fg_strong
end

return M
