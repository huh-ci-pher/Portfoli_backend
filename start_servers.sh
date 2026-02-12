#!/bin/bash
# Startup script for Portfolio-Flow
cd "$(dirname "$0")"

# Start Backend
cd java_backend
nohup mvn spring-boot:run > ../spring.log 2>&1 &
echo $! > ../backend.pid

# Start Frontend
cd ..
nohup npm run dev -- --port 6060 --host 0.0.0.0 > vite.log 2>&1 &
echo $! > ../frontend.pid

echo "Servers started in background."
