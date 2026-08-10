# Multi-stage Dockerfile for Soukoul Gateway
# Stage 1: build with Maven
FROM maven:3.9.6-eclipse-temurin-17 AS builder
WORKDIR /app
COPY pom.xml mvnw mvnw.cmd .mvn/ ./
COPY src ./src
# Use the wrapper if present, otherwise mvn
RUN --mount=type=cache,target=/root/.m2 \
    ./mvnw -DskipTests package -DskipITs || mvn -DskipTests package

# Stage 2: runtime
FROM eclipse-temurin:17-jdk-jammy
WORKDIR /app

# Install curl for healthchecks
RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*

# Copy the fat jar produced by the builder
COPY --from=builder /app/target/*.jar ./app.jar

# Health check against actuator
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8080/actuator/health || exit 1

EXPOSE 8080

# Create a non-root user and switch to it
RUN groupadd -g 1000 appuser \
  && useradd -u 1000 -g appuser -s /sbin/nologin -M appuser \
  && mkdir -p /app && chown -R appuser:appuser /app

USER appuser

ENTRYPOINT ["java", "-jar", "app.jar"]