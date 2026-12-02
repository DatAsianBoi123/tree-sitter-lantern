/**
 * @file Lantern grammer for tree-sitter
 * @author DatAsianBoi123 <contact@datasiqn.com>
 * @license GPL-3.0
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "lantern",

  word: $ => $.ident,

  extras: $ => [
    /\s/,
    $.comment,
  ],

  supertypes: $ => [
    $._item,
    $._type,
  ],

  rules: {
    source_file: $ => choice($._item),

    _item: $ => choice(
      $.item_fun,
    ),

    item_fun: $ => seq(
      optional('pub'),
      'fun',
      $.fun_sig,
      $.expr_block,
    ),

    fun_sig: $ => seq(
      $.fun_name,
      $.fun_args,
      optional(seq('->', $._type)),
    ),

    fun_args: $ => seq(
      '(',
      sepBy(',', seq($.ident, ':', $._type)),
      optional(','),
      ')',
    ),

    fun_name: $ => seq(
      field('base', optional(seq(
        choice(
          seq('(', $._type, ')'),
          $._type,
        ),
        '.',
      ))),
      $.ident,
    ),

    expr_block: $ => seq(
      '{',
      // TODO: expressions
      '}',
    ),

    _type: $ => choice(
      $.type_optional,
      $.type_array,
      $.type_fun,
      $.path,
    ),

    type_optional: $ => seq('?', $._type),

    type_array: $ => seq('[', $._type, ']'),

    type_fun: $ => seq(
      'fun',
      '(',
      sepBy(',', $._type),
      ')',
      optional(seq('->', $._type)),
    ),

    path: $ => prec.left(sepBy1('.', $.ident)),

    ident: $ => /(i?)[a-z_][a-z0-9_]*/,

    comment: $ => seq('//', /.*/),
  }
});

/**
  * @param {RuleOrLiteral} sep
  * @param {RuleOrLiteral} rule
  */
function sepBy1(sep, rule) {
  return seq(rule, repeat(seq(sep, rule)));
}

/**
  * @param {RuleOrLiteral} sep
  * @param {RuleOrLiteral} rule
  */
function sepBy(sep, rule) {
  return optional(sepBy1(sep, rule));
}
