"fun" @keyword.function
(visibility) @keyword.modifier
"using" @keyword.import
"struct" @keyword.type
"native" @keyword.modifier
"if" @keyword.conditional
"else" @keyword.conditional
"match" @keyword.conditional
"while" @keyword.repeat
"val" @keyword
"return" @keyword.return
"pass" @keyword.return
"continue" @keyword.return
"break" @keyword.return
"throw" @keyword.exception

"(" @punctuation.bracket
")" @punctuation.bracket
"[" @punctuation.bracket
"]" @punctuation.bracket
"{" @punctuation.bracket
"}" @punctuation.bracket
"?" @punctuation.delimiter
"->" @punctuation.delimiter
"=>" @punctuation.delimiter
"." @punctuation.delimiter
":" @punctuation.delimiter
"," @punctuation.delimiter
";" @punctuation.delimiter

"+" @operator
"-" @operator
"*" @operator
"/" @operator
"%" @operator

"<" @operator
"<=" @operator
">" @operator
">=" @operator
"==" @operator
"!=" @operator

"!" @operator
"&&" @operator
"||" @operator

"=" @operator
"+=" @operator
"-=" @operator
"*=" @operator
"/=" @operator
"%=" @operator

(type_path) @type

(simple_fun_name (ident) @function)
(associated_fun_name (ident) @function.method)
(fun_args (ident) @variable.parameter)

(item_using (path (ident) @module))
(import_name) @variable
(import_glob (ident) @type)
(import_glob "*" @function)
(import_associated (ident) @function)

(item_struct (ident) @type)
(item_native_type (ident) @type)
(struct_field (ident) @variable.member)
(annotation "@" @attribute)
(annotation (ident) @attribute)
(annotation_arg) @variable

(match_pattern (ident) @variable.parameter)
(match_pattern "?" @variable.parameter.builtin)

(val_declaration (ident) @variable)

(literal_string) @string
(escape_sequence) @string.escape

(literal_int) @number

(literal_float) @number.float

(literal_bool) @boolean

(literal_none) @constant.builtin

(expr_variable) @variable

(expr_field (ident) @variable.member)

(expr_fun_call (expr_variable) @function.call)

(expr_method_call (ident) @function.method.call)

(expr_struct (ident) @type)
(expr_struct_field (ident) @variable.member)

(lambda_param) @variable.parameter
(expr_lambda "|") @punctuation.delimiter

(comment) @comment
