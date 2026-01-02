#!/bin/bash

# Todo API Advanced - Run Script

echo "🚀 Starting Todo API Advanced..."
echo ""

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17+"
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven"
    exit 1
fi

# Check Java version
JAVA_VERSION=$(java -version 2>&1 | head -n 1 | cut -d'"' -f2 | sed '/^1\./s///' | cut -d'.' -f1)
if [ "$JAVA_VERSION" -lt 17 ]; then
    echo "❌ Java version must be 17 or higher. Current: $JAVA_VERSION"
    exit 1
fi

echo "✅ Java version: $(java -version 2>&1 | head -n 1)"
echo "✅ Maven version: $(mvn -version | head -n 1)"
echo ""

# Check if MySQL is running (optional check)
if command -v mysql &> /dev/null; then
    if mysql -u root -e "SELECT 1" &> /dev/null; then
        echo "✅ MySQL is running"
    else
        echo "⚠️  Warning: Could not connect to MySQL. Make sure MySQL is running."
        echo "   Update password in application.properties if needed."
    fi
else
    echo "⚠️  MySQL command not found. Make sure MySQL is installed and running."
fi

echo ""
echo "📦 Building project..."
mvn clean install -DskipTests

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check errors above."
    exit 1
fi

echo ""
echo "🚀 Starting application..."
echo ""
mvn spring-boot:run

