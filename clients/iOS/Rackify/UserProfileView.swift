//
//  UserProfileView.swift
//  Rackify
//
//  Created by Ricky Jones on 10/11/25.
//

import SwiftUI
import SwiftData

struct UserProfileView: View {
    @State private var firstName = ""
    @State private var lastName = ""
    @Environment(\.modelContext) private var modelContext
    @Environment(\.dismiss) private var dismiss
    private var isSaveButtonDisabled: Bool {
        firstName.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ||
        lastName.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    var body: some View {
        Form {
            TextField("First Name", text: $firstName)
            TextField("Last Name", text: $lastName)
        }
        .navigationTitle("New User")
        .toolbar {
            ToolbarItem(placement: .primaryAction) {
                Button("Save") {
                    saveUser()
                }
                .disabled(isSaveButtonDisabled)
            }
        }
    }

    private func saveUser() {
        let newUser = User(firstName: firstName, lastName: lastName)
        modelContext.insert(newUser)
        dismiss()
    }
    

}

#Preview {
    NavigationStack {
        UserProfileView()
    }
}
