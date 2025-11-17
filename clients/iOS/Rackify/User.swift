//
//  User.swift
//  Rackify
//
//  Created by Ricky Jones on 10/11/25.
//

import Foundation
import SwiftData

@Model
final class User {
    var firstName: String
    var lastName: String

    init(firstName: String, lastName: String) {
        self.firstName = firstName
        self.lastName = lastName
    }
}
