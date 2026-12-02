"fun" @keyword.function
(visibility) @keyword.modifier
"using" @keyword.import
"struct" @keyword.type
"native" @keyword.modifier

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

(comment) @comment

"(" @punctuation.bracket
")" @punctuation.bracket
"[" @punctuation.bracket
"]" @punctuation.bracket
"{" @punctuation.bracket
"}" @punctuation.bracket
"?" @punctuation.delimiter
"->" @punctuation.delimiter
"." @punctuation.delimiter
":" @punctuation.delimiter
"," @punctuation.delimiter
";" @punctuation.delimiter
