/**
 * @file Tree-sitter grammar for Bikeshed metadata and datablocks
 * @author Rene Leveille <reneb.leveille@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "bikeshed_block",

  extras: (_) => [],

  rules: {
    document: ($) => repeat(choice(
      $.entry,
      $.raw_line,
    )),

    entry: ($) => prec.right(2, seq(
      optional(field("indent", $.indent)),
      field("key", $.key),
      field("delimiter", ":"),
      optional(field("value", $.value)),
      optional($.line_break),
    )),

    indent: (_) => /[ \t]+/,

    key: (_) => /!?[A-Za-z][A-Za-z0-9 _-]*[A-Za-z0-9_-]|!?[A-Za-z]/,

    value: (_) => token.immediate(/[^\r\n]+/),

    raw_line: ($) => choice(
      prec.right(seq($.raw_text, optional($.line_break))),
      $.line_break,
    ),

    raw_text: (_) => /[^\r\n]+/,

    line_break: (_) => /\r?\n/,
  },
});
