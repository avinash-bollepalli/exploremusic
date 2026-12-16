# syntax=docker/dockerfile:1

# 1) Build the React UI into static files.
FROM node:20-alpine AS ui-build
WORKDIR /ui
COPY ui/package.json ui/package-lock.json ./
RUN npm ci
COPY ui/ ./
RUN npm run build

# 2) Build the Spring Boot service with the UI bundled into its static resources,
#    so one jar serves both the SPA and /api/*.
FROM maven:3.9-eclipse-temurin-21 AS service-build
WORKDIR /build
COPY service/pom.xml service/pom.xml
RUN mvn -B -f service/pom.xml dependency:go-offline
COPY service/src service/src
COPY --from=ui-build /ui/dist/ service/src/main/resources/static/
RUN mvn -B -f service/pom.xml -DskipTests package \
    && mv service/target/service-*[0-9].jar /build/app.jar

# 3) Minimal runtime image. Spotify credentials are NOT baked in; pass them at `docker run`.
FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY --from=service-build /build/app.jar app.jar
USER app
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
