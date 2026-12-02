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
    $._stmt,
    $._expr,
  ],

  rules: {
    source_file: $ => repeat($._item),

    _item: $ => choice(
      $.item_fun,
      $.item_using,
      $.item_struct,
      $.item_native_fun,
      $.item_native_type,
    ),

    _stmt: $ => choice(
      $._item,
      $.if_stmt,
      $.match_stmt,
      $.while_stmt,
      $.val_declaration,
      $.return_stmt,
      $.pass_stmt,
      $.continue_stmt,
      $.break_stmt,
      $.expr_stmt,
      $.throw_stmt,
    ),

    expr_stmt: $ => seq(
      $._expr,
      ';',
    ),

    _expr: $ => choice(
      $.expr_block,
      alias($.ident, $.expr_variable),
      // TODO: expressions
    ),

    item_fun: $ => seq(
      optional($.visibility),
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

    item_using: $ => seq(
      'using',
      $.path,
      optional($.using_items),
      ';',
    ),

    using_items: $ => seq(
      '{',
      sepBy(',', $.import_item),
      optional(','),
      '}',
    ),

    import_item: $ => choice(
      alias($.ident, $.import_name),
      $.import_glob,
      $.import_associated,
    ),

    import_glob: $ => seq(
      $.ident,
      '*',
    ),

    import_associated: $ => seq(
      $._type,
      '.',
      $.ident,
    ),

    item_struct: $ => seq(
      repeat($.annotation),
      optional($.visibility),
      'struct',
      $.ident,
      '{',
      sepBy(',', $.struct_field),
      optional(','),
      '}',
    ),

    struct_field: $ => seq(
      optional($.visibility),
      $.ident,
      ':',
      $._type,
    ),

    annotation: $ => seq(
      '@',
      $.ident,
      optional(seq(
        '(',
        sepBy(',', alias($.ident, $.annotation_arg)),
        optional(','),
        ')',
      )),
    ),

    item_native_fun: $ => seq(
      optional($.visibility),
      'native',
      'fun',
      $.fun_sig,
      ';',
    ),

    item_native_type: $ => seq(
      optional($.visibility),
      'native',
      $.ident,
      ';',
    ),

    if_stmt: $ => seq(
      'if',
      '(',
      $._expr,
      ')',
      $.expr_block,
      optional(choice($.else_if_branch, $.else_branch)),
    ),

    else_if_branch: $ => seq(
      'else',
      $.if_stmt,
    ),

    else_branch: $ => seq(
      'else',
      $.expr_block,
    ),

    match_stmt: $ => seq(
      'match',
      '(',
      $._expr,
      ')',
      '{',
      repeat($.match_arm),
      '}',
    ),

    match_arm: $ => seq(
      $.match_pattern,
      '=>',
      $.expr_block,
    ),

    match_pattern: $ => choice(
      $.ident,
      '?',
    ),

    while_stmt: $ => seq(
      'while',
      '(',
      $._expr,
      ')',
      $.expr_block,
    ),

    val_declaration: $ => seq(
      'val',
      $.ident,
      optional(seq(':', $._type)),
      '=',
      $._expr,
      ';',
    ),

    return_stmt: $ => seq(
      'return',
      optional($._expr),
      ';',
    ),

    pass_stmt: $ => seq(
      'pass',
      optional($._expr),
      ';',
    ),

    continue_stmt: $ => seq(
      'continue',
      ';',
    ),

    break_stmt: $ => seq(
      'break',
      ';',
    ),

    throw_stmt: $ => seq(
      'throw',
      $._expr,
      ';',
    ),

    expr_block: $ => seq(
      '{',
      repeat($._stmt),
      '}',
    ),

    _type: $ => choice(
      $.type_optional,
      $.type_array,
      $.type_fun,
      alias($.path, $.type_path),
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

    visibility: $ => 'pub',

    path: $ => prec.left(sepBy1('.', $.ident)),

    ident: $ => /[a-zA-Z_][a-zA-Z0-9_]*/,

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
