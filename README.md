
[![Build Status](https://dev.azure.com/gravitas-it-solution/npm-security-lab/_apis/build/status%2Fdhanendrapratap55.npm-security-lab-react%20(33)?branchName=main)](https://dev.azure.com/gravitas-it-solution/npm-security-lab/_build/latest?definitionId=33&branchName=main)

https://dev.azure.com/gravitas-it-solution/npm-security-lab/_apis/build/status%2Fdhanendrapratap55.npm-security-lab-react%20(33)?branchName=main


# Azure Artifacts npm Lab – React application

This is a small React + Vite application for the manual Azure Artifacts npm-feed lab.

## Requirements

- Node.js (LTS) and npm
- Access to the Azure DevOps `Company-NPM` feed

## Files

- `package.json`: declares the application's direct npm dependencies.
- `.npmrc`: points npm to the Azure Artifacts feed configured for this lab.
- `src/`: React application source code.
- `package-lock.json`: generated locally by `npm install`; commit it to Git after installation.

## Manual lab steps

1. Extract this ZIP file.
2. Open PowerShell in the extracted `npm-security-lab-react` folder.
3. Check that `node` and `npm` are installed:
   ```powershell
   node --version
   npm --version
   ```
4. Authenticate to Azure Artifacts using the instructions shown by **Artifacts → Company-NPM → Connect to Feed → npm**.
5. Install the dependencies:
   ```powershell
   npm install
   ```
6. Start the development server:
   ```powershell
   npm run dev
   ```
7. Create a production build:
   ```powershell
   npm run build
   ```

Do not commit authentication tokens or credentials. The project `.npmrc` contains only the feed URL.
