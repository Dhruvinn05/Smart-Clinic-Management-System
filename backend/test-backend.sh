#!/bin/bash

# Test if backend is running
echo "Testing backend connection..."

# Test GET request
echo -e "\n1. Testing GET /api/doctors..."
curl -s -o /dev/null -w "Status: %{http_code}\n" http://localhost:5000/api/doctors

# Test if server is responding
echo -e "\n2. Testing server health..."
curl -s -o /dev/null -w "Status: %{http_code}\n" http://localhost:5000/api/test

echo -e "\nIf you see 'Failed to connect' or '000', the backend is not running."
echo "Start the backend with: cd backend/SmartClinic.API && dotnet run"
