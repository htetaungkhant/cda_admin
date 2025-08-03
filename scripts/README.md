# Scripts Directory

This directory contains automation and development scripts for the CDA Admin Panel project.

## Available Scripts

### setup.sh
Automated setup script that handles initial project configuration.

**What it does:**
- Installs missing Radix UI dependencies required by Shadcn UI
- Installs additional peer dependencies (React Hook Form, resolvers)
- Creates `.env.local` from example if it doesn't exist
- Clears Next.js cache for a fresh start
- Provides setup completion instructions

**Usage:**
```bash
# Direct execution
chmod +x scripts/setup.sh && ./scripts/setup.sh

# Or via npm script
npm run setup
```

**When to use:**
- First time setting up the project
- After cloning the repository
- When dependencies seem out of sync
- When starting fresh after issues

### validate.sh
Project validation script that checks if everything is properly configured.

**What it checks:**
- Required project files exist
- All Shadcn UI components are installed
- Environment file is configured
- Dependencies are properly installed
- TypeScript compilation works

**Usage:**
```bash
# Direct execution
chmod +x scripts/validate.sh && ./scripts/validate.sh

# Or via npm script
npm run validate
```

**When to use:**
- Before starting development
- After making configuration changes
- Troubleshooting setup issues
- Verifying project health

## Script Output Examples

### Successful Setup
```
🚀 Setting up CDA Admin Panel...
📦 Installing Radix UI dependencies...
📦 Installing additional dependencies...
⚙️  Creating environment file...
🧹 Clearing Next.js cache...
✅ Setup complete!

Next steps:
1. Update .env.local with your API URL and API key
2. Run 'npm run dev' to start the development server
3. Open http://localhost:3000 in your browser
```

### Successful Validation
```
🔍 Validating CDA Admin Panel setup...
📁 Checking file structure...
✅ All required files are present
🎨 Checking UI components...
✅ All UI components are present
⚙️  Checking environment configuration...
✅ Environment file is configured
📦 Checking dependencies...
✅ React Hook Form dependencies are installed
✅ Radix UI dependencies are installed
🔧 Checking TypeScript compilation...
✅ TypeScript compilation successful

🎯 Validation complete!

If all checks pass, run 'npm run dev' to start the development server.
```

## Adding New Scripts

When adding new scripts to this directory:

1. **Follow naming conventions**: Use descriptive names with `.sh` extension
2. **Make them executable**: `chmod +x scripts/your-script.sh`
3. **Add npm script**: Add corresponding entry in `package.json`
4. **Update documentation**: Document the script in this README
5. **Include error handling**: Handle both success and failure cases
6. **Provide user feedback**: Use emojis and clear status messages

### Example Script Template

```bash
#!/bin/bash

# Description of what this script does
# Usage: ./scripts/your-script.sh

echo "🎯 Starting your script..."

# Your script logic here
if [ condition ]; then
    echo "✅ Success message"
else
    echo "❌ Error message"
    exit 1
fi

echo "🎉 Script completed successfully!"
```

## Best Practices

- **Test scripts locally** before committing
- **Handle edge cases** and provide helpful error messages
- **Use absolute paths** when referencing files
- **Check prerequisites** before executing main logic
- **Provide clear output** with status indicators
- **Exit with appropriate codes** (0 for success, non-zero for errors)

## Troubleshooting

If scripts fail to execute:

1. **Check permissions**: `ls -la scripts/`
2. **Make executable**: `chmod +x scripts/script-name.sh`
3. **Check shell**: Ensure you're using bash/zsh
4. **Verify paths**: Make sure you're running from project root
5. **Check dependencies**: Ensure required tools are installed

For more detailed troubleshooting, see [docs/TROUBLESHOOTING.md](../docs/TROUBLESHOOTING.md).
