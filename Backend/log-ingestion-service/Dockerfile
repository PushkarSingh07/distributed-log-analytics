# Use an official lightweight Java 21 image
FROM eclipse-temurin:21-jdk-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy the Maven wrapper and pom.xml first (for better caching)
COPY .mvn/ .mvn
COPY mvnw pom.xml ./

# Make the Maven wrapper executable
RUN chmod +x mvnw

# Download dependencies (this layer is cached if pom.xml doesn't change)
RUN ./mvnw dependency:go-offline

# Copy the rest of the source code
COPY src ./src

# Build the application, skipping tests to speed up deployment
RUN ./mvnw clean package -DskipTests

# Expose the port the app runs on
EXPOSE 8081

# Run the application
CMD ["java", "-jar", "target/log-ingestion-service-0.0.1-SNAPSHOT.jar"]