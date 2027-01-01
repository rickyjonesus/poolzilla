//
//  RackifyTests.swift
//  RackifyTests
//
//  Created by Ricky Jones on 10/11/25.
//

import SwiftData
import Testing
@testable import Rackify

@MainActor
struct RackifyTests {

    @Test func savedUserCanBeFetchedFromAnotherContext() throws {
        let container = try ModelContainer(
            for: User.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let context = ModelContext(container)
        context.insert(User(firstName: "Ada", lastName: "Lovelace"))
        try context.save()

        let users = try ModelContext(container).fetch(FetchDescriptor<User>())

        #expect(users.count == 1)
        #expect(users.first?.firstName == "Ada")
        #expect(users.first?.lastName == "Lovelace")
    }

}
