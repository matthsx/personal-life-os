import SwiftUI
import UserNotifications

struct ContentView: View {
    @State private var lines: [String] = ["Toque nos botões para testar."]

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Life OS — PoC Swift").font(.title2.bold())
            Button("Testar banco + Keychain") { runDatabaseTest() }
                .buttonStyle(.borderedProminent)
            Button("Agendar notificação (10 s)") { Task { await scheduleNotification() } }
                .buttonStyle(.bordered)
            Divider()
            ScrollView {
                VStack(alignment: .leading, spacing: 6) {
                    ForEach(Array(lines.enumerated()), id: \.offset) { _, line in
                        Text(line).font(.footnote.monospaced())
                    }
                }
            }
        }
        .padding()
    }

    private func log(_ text: String) { lines.append(text) }

    private func databaseURL() throws -> URL {
        let base = try FileManager.default.url(
            for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
        return base.appendingPathComponent("poc.db")
    }

    private func runDatabaseTest() {
        lines = []
        do {
            let (key, created) = try KeychainKey.loadOrCreate()
            log(created ? "Chave NOVA criada no Keychain" : "Chave EXISTENTE lida do Keychain")
            let url = try databaseURL()
            let database = try EncryptedDatabase(path: url.path, key: key)
            try database.execute("CREATE TABLE IF NOT EXISTS item (id INTEGER PRIMARY KEY, created TEXT);")
            try database.execute("INSERT INTO item (created) VALUES (datetime('now'));")
            log("Linhas na tabela: \(try database.scalarInt("SELECT count(*) FROM item;"))")

            let header = try Data(contentsOf: url).prefix(15)
            let plain = String(data: header, encoding: .utf8) == "SQLite format 3"
            log(plain ? "FALHA: arquivo em texto claro" : "OK: cabeçalho cifrado (não é SQLite em claro)")

            var wrong = key
            wrong[0] ^= 0xFF
            do {
                _ = try EncryptedDatabase(path: url.path, key: wrong)
                log("FALHA: abriu com chave errada")
            } catch {
                log("OK: chave errada foi recusada")
            }
        } catch {
            log("ERRO: \(error)")
        }
    }

    private func scheduleNotification() async {
        let center = UNUserNotificationCenter.current()
        do {
            let granted = try await center.requestAuthorization(options: [.alert, .sound])
            log("Permissão de notificação: \(granted ? "concedida" : "negada")")
            guard granted else { return }
            let content = UNMutableNotificationContent()
            content.title = "Life OS"
            content.body = "Lembrete de teste local"
            let trigger = UNTimeIntervalNotificationTrigger(timeInterval: 10, repeats: false)
            try await center.add(UNNotificationRequest(identifier: "poc", content: content, trigger: trigger))
            log("Agendada. Saia do app (tela inicial) e espere 10 s.")
        } catch {
            log("ERRO notificação: \(error)")
        }
    }
}
