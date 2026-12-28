# --- BUILD STAGE ---
# Use a Maven image that already has Java and Maven installed
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy only pom.xml first (to cache dependencies)
COPY pom.xml .
RUN mvn dependency:go-offline

# Copy the source code and build the jar
COPY src ./src
RUN mvn clean package -DskipTests

# --- RUN STAGE ---
# Use a lightweight Java image to run the app
FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app

# Copy the built jar from the build stage
COPY --from=build /app/target/*.jar app.jar

# Expose the port
EXPOSE 8081

# Run the application
# Force IPv4 to prevent "Network unreachable" errors in cloud environments
CMD ["java", "-Djava.net.preferIPv4Stack=true", "-jar", "app.jar"]