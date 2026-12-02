import XCTest
import SwiftTreeSitter
import TreeSitterLantern

final class TreeSitterLanternTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_lantern())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Lantern grammar")
    }
}
