import Foundation
import SQLCipher

// O cabeçalho do SQLCipher só declara sqlite3_key com SQLITE_HAS_CODEC no módulo C; ligamos o símbolo direto.
@_silgen_name("sqlite3_key")
private func sqlite3_key(_ db: OpaquePointer?, _ key: UnsafeRawPointer?, _ length: Int32) -> Int32

final class EncryptedDatabase {
    private var handle: OpaquePointer?

    init(path: String, key: Data) throws {
        guard sqlite3_open(path, &handle) == SQLITE_OK else {
            throw PocError.sqlite("abrir falhou")
        }
        let hex = key.map { String(format: "%02x", $0) }.joined()
        let rawKey = "x'\(hex)'"
        guard sqlite3_key(handle, rawKey, Int32(rawKey.utf8.count)) == SQLITE_OK else {
            throw PocError.sqlite("definir chave falhou")
        }
        // Lê o esquema: falha aqui se a chave estiver errada.
        _ = try scalarInt("SELECT count(*) FROM sqlite_master;")
    }

    deinit { sqlite3_close(handle) }

    func execute(_ sql: String) throws {
        var message: UnsafeMutablePointer<CChar>?
        guard sqlite3_exec(handle, sql, nil, nil, &message) == SQLITE_OK else {
            let text = message.map { String(cString: $0) } ?? "erro desconhecido"
            sqlite3_free(message)
            throw PocError.sqlite(text)
        }
    }

    func scalarInt(_ sql: String) throws -> Int {
        var statement: OpaquePointer?
        guard sqlite3_prepare_v2(handle, sql, -1, &statement, nil) == SQLITE_OK else {
            throw PocError.sqlite(String(cString: sqlite3_errmsg(handle)))
        }
        defer { sqlite3_finalize(statement) }
        guard sqlite3_step(statement) == SQLITE_ROW else { throw PocError.sqlite("sem linha") }
        return Int(sqlite3_column_int64(statement, 0))
    }
}
