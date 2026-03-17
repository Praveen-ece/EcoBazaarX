# How to Install Java 17 for EcoBazzer

## Problem
Your system has Java 24, which is too new for Spring Boot 3.2.0. You need Java 17 or Java 21.

## Solution - Install Java 17

### Option 1: Eclipse Temurin (Recommended - Free & Open Source)

1. Visit: https://adoptium.net/temurin/releases/?version=17
2. Select:
   - Operating System: Windows
   - Architecture: x64
   - Package Type: JDK
   - Version: 17 - LTS
3. Download the `.msi` installer
4. Run the installer
5. **IMPORTANT**: During installation, check the box "Set JAVA_HOME variable"
6. Complete the installation

### Option 2: Oracle JDK 17

1. Visit: https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html
2. Download "Windows x64 Installer"
3. Run the installer
4. After installation, set JAVA_HOME manually:
   - Open "Environment Variables" (Search in Windows)
   - Under "System Variables", click "New"
   - Variable name: `JAVA_HOME`
   - Variable value: `C:\Program Files\Java\jdk-17` (or wherever it installed)
   - Click OK
   - Find "Path" variable, click "Edit"
   - Add new entry: `%JAVA_HOME%\bin`
   - Click OK

## After Installing Java 17

### Verify Installation
Open a NEW Command Prompt and run:
```cmd
java -version
```

You should see something like:
```
java version "17.0.x"
```

### Run the Backend
```cmd
mvnw.cmd clean spring-boot:run
```

Or simply double-click:
```
start-backend.bat
```

## Alternative - Use Java 21 (Also Compatible)

If you prefer Java 21 (newer LTS version):
- Download from: https://adoptium.net/temurin/releases/?version=21
- Follow the same installation steps

## Why Not Java 24?

Java 24 is an early-access/preview release with breaking changes. Spring Boot 3.2.0 and Maven compiler plugins don't fully support it yet. Java 17 and 21 are Long-Term Support (LTS) versions and are recommended for production applications.
