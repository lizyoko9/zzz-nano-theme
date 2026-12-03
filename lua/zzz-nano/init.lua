local M = {}
local palettes = require("zzz-nano.palette")

function M.load(variant)
  variant = variant or (vim.o.background == "light" and "light" or "dark")
  local p = palettes[variant] or palettes.dark

  vim.cmd("hi clear")
  if vim.fn.exists("syntax_on") == 1 then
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
  hi("FloatBorder",   { fg = p.focus, bg = p.bg_dark })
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
  hi("Folded",        { fg = p.comment, bg = p.bg_alt, italic = true })
  hi("FoldColumn",    { fg = p.comment, bg = p.bg })
  hi("NonText",       { fg = p.comment })
  hi("Whitespace",    { fg = p.bg_sel })

  -- Diff and file status
  hi("DiffAdd",           { bg = p.added_bg })
  hi("DiffChange",        { bg = p.modified_bg })
  hi("DiffDelete",        { fg = p.removed, bg = p.removed_bg })
  hi("DiffText",          { bg = p.modified_text_bg, bold = true })
  hi("Added",             { fg = p.added })
  hi("Changed",           { fg = p.modified })
  hi("Removed",           { fg = p.removed })
  hi("diffAdded",         { link = "Added" })
  hi("diffChanged",       { link = "Changed" })
  hi("diffRemoved",       { link = "Removed" })
  hi("GitSignsAdd",       { link = "Added" })
  hi("GitSignsChange",    { link = "Changed" })
  hi("GitSignsDelete",    { link = "Removed" })
  hi("GitSignsUntracked", { link = "Added" })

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
  hi("ErrorMsg",      { link = "Error" })
  hi("Todo",          { fg = p.ui_fg, bg = p.ui_bg, bold = true })

  -- Treesitter
  hi("@comment",              { link = "Comment" })
  hi("@keyword",              { fg = p.accent, bold = true })
  hi("@keyword.function",    { link = "Keyword" })
  hi("@keyword.return",       { fg = p.accent, bold = true })
  hi("@keyword.conditional",  { fg = p.accent, bold = true })
  hi("@keyword.repeat",       { fg = p.accent, bold = true })
  hi("@keyword.exception",    { fg = p.error, bold = true })
  hi("@string",               { fg = p.string })
  hi("@string.escape",       { link = "Special" })
  hi("@function",             { fg = p.func, bold = true })
  hi("@function.call",        { fg = p.func })
  hi("@function.method",     { link = "Function" })
  hi("@function.method.call", { link = "@function.call" })
  hi("@method",               { link = "@function.method" })
  hi("@method.call",          { link = "@function.method.call" })
  hi("@variable",             { fg = p.fg })
  hi("@variable.parameter",   { fg = p.fg })
  hi("@variable.member",      { fg = p.fg })
  hi("@property",             { link = "@variable.member" })
  hi("@type",                 { fg = p.type })
  hi("@type.builtin",         { fg = p.type })
  hi("@number",               { fg = p.constant })
  hi("@constant",             { link = "Constant" })
  hi("@constant.builtin",     { link = "Constant" })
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
  hi("LspReferenceText",           { bg = p.bg_sel })
  hi("LspReferenceRead",           { link = "LspReferenceText" })
  hi("LspReferenceWrite",          { bg = p.bg_sel, bold = true })

  -- Terminal ANSI 16
  for index, color in ipairs(p.ansi) do
    vim.g["terminal_color_" .. (index - 1)] = color
  end
end

return M
