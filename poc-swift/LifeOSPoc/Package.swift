// swift-tools-version: 6.0

import PackageDescription

let package = Package(
    name: "LifeOSPoc",
    platforms: [
        .iOS(.v17),
        .macOS(.v14),
    ],
    products: [
        .library(name: "LifeOSPoc", targets: ["LifeOSPoc"]),
    ],
    dependencies: [
        .package(url: "https://github.com/sqlcipher/SQLCipher.swift.git", from: "4.10.0"),
    ],
    targets: [
        .target(
            name: "LifeOSPoc",
            dependencies: [.product(name: "SQLCipher", package: "SQLCipher.swift")],
            swiftSettings: [.define("SQLITE_HAS_CODEC")]
        ),
    ]
)
