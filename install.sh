#!/bin/bash

echo "🚀 CodeCraft - Online Code Editor Platform"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ Node.js and npm are installed"
echo ""

# Install server dependencies
echo "📦 Installing server dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Server dependencies installed successfully"
else
    echo "❌ Failed to install server dependencies"
    exit 1
fi

echo ""

# Install client dependencies
echo "📦 Installing client dependencies..."
cd client
npm install

if [ $? -eq 0 ]; then
    echo "✅ Client dependencies installed successfully"
else
    echo "❌ Failed to install client dependencies"
    exit 1
fi

cd ..

echo ""
echo "🎉 Installation completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Create a .env file in the root directory (see env.example)"
echo "2. Get a RapidAPI key for Judge0 CE"
echo "3. Start MongoDB"
echo "4. Run 'npm run dev' to start the application"
echo ""
echo "📖 For detailed instructions, see README.md"
echo ""
echo "Happy Coding! 🚀" 