import Foundation
import Security

enum PocError: Error, CustomStringConvertible {
    case sqlite(String)
    case keychain(OSStatus)

    var description: String {
        switch self {
        case .sqlite(let message): return "SQLite: \(message)"
        case .keychain(let status): return "Keychain erro \(status)"
        }
    }
}

enum KeychainKey {
    private static let service = "com.personallifeos.poc.dbkey"

    /// Devolve a chave de 32 bytes do banco; cria e guarda no Keychain na primeira vez.
    static func loadOrCreate() throws -> (key: Data, wasCreated: Bool) {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecReturnData as String: true,
            kSecMatchLimit as String: kSecMatchLimitOne,
        ]
        var result: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &result)
        if status == errSecSuccess, let data = result as? Data {
            return (data, false)
        }
        guard status == errSecItemNotFound else { throw PocError.keychain(status) }

        var bytes = [UInt8](repeating: 0, count: 32)
        let randomStatus = SecRandomCopyBytes(kSecRandomDefault, bytes.count, &bytes)
        guard randomStatus == errSecSuccess else { throw PocError.keychain(randomStatus) }
        let data = Data(bytes)
        let attributes: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecValueData as String: data,
            kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly,
        ]
        let addStatus = SecItemAdd(attributes as CFDictionary, nil)
        guard addStatus == errSecSuccess else { throw PocError.keychain(addStatus) }
        return (data, true)
    }
}
