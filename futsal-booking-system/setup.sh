#!/bin/bash

# Futsal Booking System Setup Script
echo "🏟️ Setting up Futsal Booking System..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d 'v' -f 2)
REQUIRED_VERSION="16.0.0"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    print_error "Node.js version $REQUIRED_VERSION or higher is required. Current version: $NODE_VERSION"
    exit 1
fi

print_status "Node.js version check passed: $NODE_VERSION"

# Check if MySQL is installed and running
if ! command -v mysql &> /dev/null; then
    print_warning "MySQL command not found. Please ensure MySQL is installed and accessible."
else
    print_status "MySQL found"
fi

# Install root dependencies
print_status "Installing root dependencies..."
npm install

# Install server dependencies
print_status "Installing server dependencies..."
cd server
npm install
cd ..

# Install client dependencies
print_status "Installing client dependencies..."
cd client
npm install
cd ..

# Copy environment file
print_status "Setting up environment configuration..."
if [ ! -f "server/.env" ]; then
    cp server/.env.example server/.env
    print_warning "Please update server/.env with your database credentials"
else
    print_status "Environment file already exists"
fi

print_status "Setup complete! 🎉"
echo ""
echo "📋 Next steps:"
echo "1. Update server/.env with your MySQL credentials"
echo "2. Create MySQL database: mysql -u root -p -e \"CREATE DATABASE futsal_booking;\""
echo "3. Run migrations: cd server && npm run migrate"
echo "4. Seed initial data: cd server && npm run seed"
echo "5. Start development: npm run dev"
echo ""
echo "🔗 URLs:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "🔑 Demo credentials:"
echo "   Admin: admin@futsalbooking.com / admin123"
echo "   User:  john@example.com / user123"
