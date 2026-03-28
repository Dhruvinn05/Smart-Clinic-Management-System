#!/bin/bash

echo "🚀 Starting Smart Clinic Backend..."
echo ""
echo "⚠️  Make sure PostgreSQL is running!"
echo "   Install: brew install postgresql@14"
echo "   Start: brew services start postgresql@14"
echo "   Create DB: createdb smartclinic"
echo ""
echo "📍 Backend will be available at: http://localhost:5000"
echo "📍 Swagger API docs at: http://localhost:5000/swagger"
echo ""

cd backend/SmartClinic.API

# Check if migrations exist
if [ ! -d "../SmartClinic.Infrastructure/Migrations" ]; then
    echo "📦 Creating database migrations..."
    dotnet ef migrations add InitialCreate --project ../SmartClinic.Infrastructure
    echo ""
fi

echo "🗄️  Applying database migrations..."
dotnet ef database update --project ../SmartClinic.Infrastructure
echo ""

echo "▶️  Starting backend server..."
dotnet run
