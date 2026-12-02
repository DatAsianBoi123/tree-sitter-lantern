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

"=" @operator

(type_path) @type

(fun_name (ident) @function)
(fun_args (ident) @variable.parameter)

(item_using (path (ident) @module))
(import_name) @variable
(import_glob (ident) @type)
(import_glob "*" @punctuation.delimiter)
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

(expr_variable) @variable

(comment) @comment
