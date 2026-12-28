# --- BUILD STAGE ---
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy pom.xml and download dependencies
COPY pom.xml .
RUN mvn dependency:go-offline

# Copy source code and build the jar
COPY src ./src
RUN mvn clean package -DskipTests

# --- RUN STAGE ---
FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app

# Copy the built jar (the *.jar wildcard catches any version name)
COPY --from=build /app/target/*.jar app.jar

# Force IPv4 to prevent cloud routing drops
CMD ["java", "-Djava.net.preferIPv4Stack=true", "-jar", "app.jar"]