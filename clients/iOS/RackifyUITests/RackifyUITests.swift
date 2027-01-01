//
//  RackifyUITests.swift
//  RackifyUITests
//
//  Created by Ricky Jones on 10/11/25.
//

import XCTest

final class RackifyUITests: XCTestCase {

    override func setUpWithError() throws {
        // Put setup code here. This method is called before the invocation of each test method in the class.

        // In UI tests it is usually best to stop immediately when a failure occurs.
        continueAfterFailure = false

        // In UI tests it’s important to set the initial state - such as interface orientation - required for your tests before they run. The setUp method is a good place to do this.
    }

    override func tearDownWithError() throws {
        // Put teardown code here. This method is called after the invocation of each test method in the class.
    }

    @MainActor
    func testAddingUserClosesFormAndListsUserOnce() throws {
        let app = XCUIApplication()
        app.launch()

        // The app stores users on disk, so use a name no earlier run has used.
        let name = "Test\(UUID().uuidString.prefix(8))"

        app.buttons["Add User"].tap()

        let save = app.buttons["Save"]
        XCTAssertTrue(save.waitForExistence(timeout: 5))
        XCTAssertFalse(save.isEnabled, "Save should be disabled while the names are empty")

        let firstName = app.textFields["First Name"]
        firstName.tap()
        firstName.typeText(name)
        XCTAssertFalse(save.isEnabled, "Save should be disabled without a last name")

        let lastName = app.textFields["Last Name"]
        lastName.tap()
        lastName.typeText("Player")
        XCTAssertTrue(save.isEnabled)
        save.tap()

        XCTAssertTrue(firstName.waitForNonExistence(timeout: 5), "Saving should close the form")
        XCTAssertTrue(app.staticTexts[name].waitForExistence(timeout: 5))
        XCTAssertEqual(app.staticTexts.matching(identifier: name).count, 1)
    }

    @MainActor
    func testLaunchPerformance() throws {
        // This measures how long it takes to launch your application.
        measure(metrics: [XCTApplicationLaunchMetric()]) {
            XCUIApplication().launch()
        }
    }
}
