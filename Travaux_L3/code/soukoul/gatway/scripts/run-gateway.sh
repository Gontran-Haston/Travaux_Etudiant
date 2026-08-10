#!/usr/bin/env bash
# Small helper to build and run the gateway locally
set -euo pipefail
cd "$(dirname "$0")/.."
./mvnw -DskipTests package
java -jar target/gateway-0.0.1-SNAPSHOT.jar
