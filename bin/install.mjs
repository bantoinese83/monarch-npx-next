#!/usr/bin/env node
import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectName = process.argv[2];

if (!projectName) {
  console.error('❌ Please specify a project name.');
  console.log('Usage: npx monarch-npx-next <project-name>');
  process.exit(1);
}

const projectPath = path.join(process.cwd(), projectName);

if (fs.existsSync(projectPath)) {
  console.error(`❌ Directory "${projectName}" already exists.`);
  process.exit(1);
}

console.log(`🚀 Creating Next.js project "${projectName}"...`);

// Create project directory
fs.mkdirSync(projectPath, { recursive: true });

// Copy template files
const templateDir = path.join(__dirname, '..', 'template');
const copyRecursive = (src, dest) => {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const files = fs.readdirSync(src);
    files.forEach(file => {
      copyRecursive(path.join(src, file), path.join(dest, file));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
};

try {
  copyRecursive(templateDir, projectPath);
  console.log('✅ Template files copied successfully');
} catch (error) {
  console.error('❌ Error copying template files:', error.message);
  process.exit(1);
}

// Update package.json with project name
const packageJsonPath = path.join(projectPath, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
packageJson.name = projectName;
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log('📦 Installing dependencies...');

// Install dependencies
exec('npm install', { cwd: projectPath }, (err, stdout, stderr) => {
  if (err) {
    console.error('❌ Error installing dependencies:', err.message);
    process.exit(1);
  }
  
  console.log('✅ Dependencies installed successfully');
  console.log('\n🎉 Project created successfully!');
  console.log('\n📋 Next steps:');
  console.log(`   cd ${projectName}`);
  console.log('   npm run dev');
  console.log('\n🌐 Open http://localhost:3000 in your browser');
  console.log('\n📚 Check the README.md for more information');
});
