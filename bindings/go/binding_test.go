package tree_sitter_lantern_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_lantern "github.com/datasianboi123/tree-sitter-lantern.git/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_lantern.Language())
	if language == nil {
		t.Errorf("Error loading Lantern grammar")
	}
}
