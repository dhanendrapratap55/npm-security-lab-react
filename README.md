# npm-security-lab-react

[![Build Status](https://dev.azure.com/gravitas-it-solution/npm-security-lab/_apis/build/status%2Fdhanendrapratap55.npm-security-lab-react%20(33)?branchName=main)](https://dev.azure.com/gravitas-it-solution/npm-security-lab/_build/latest?definitionId=33&branchName=main)

## Azure Artifacts npm Lab – React Application

This is a small React + Vite application created for practising Azure Artifacts npm feed integration.

The purpose of this lab is to understand how npm dependencies can be fetched from Azure Artifacts and used in a React application.

## Requirements

- Node.js (LTS) and npm.
- Access to the Azure DevOps `Company-NPM` feed.
- Git installed locally.
- Access to the GitHub repository.

## Project Structure

```text
npm-security-lab-react/
│
├── src/
│   └── React application source code
│
├── .gitignore
├── .npmrc
├── index.html
├── package.json
├── package-lock.json
└── azure-pipelines.yml
```

## Important Files

- `package.json`: Declares the application's direct npm dependencies.
- `.npmrc`: Configures npm to use the Azure Artifacts feed.
- `src/`: Contains React application source code.
- `package-lock.json`: Locks dependency versions for consistent installations.
- `azure-pipelines.yml`: Contains Azure DevOps CI pipeline configuration.

## Manual Lab Steps

### 1. Install Node.js and npm

Check the installed versions:

```powershell
node --version
npm --version
```

### 2. Authenticate with Azure Artifacts

Navigate to:

**Azure DevOps → Artifacts → Company-NPM → Connect to Feed → npm**

Follow the authentication instructions.

### 3. Install dependencies

Run:

```powershell
npm install
```

### 4. Start the development server

```powershell
npm run dev
```

### 5. Create a production build

```powershell
npm run build
```

The production build will generate the `dist/` directory.

## Azure DevOps CI/CD Integration

This repository can be connected to Azure Pipelines to automate application build and validation.

The pipeline can:

1. Check out the source code.
2. Install the required Node.js version.
3. Authenticate with Azure Artifacts.
4. Install npm dependencies.
5. Build the React application.
6. Publish build artifacts.

## Build Status

The Azure Pipelines badge above displays the build status for the `main` branch.

- **Succeeded:** Pipeline completed successfully.
- **Failed:** Pipeline encountered an error.
- **Running:** Pipeline execution is in progress.

## Security Notes

- Never commit authentication tokens or credentials.
- The project `.npmrc` should contain only the feed configuration URL.
- Use Azure DevOps authentication mechanisms to access private npm feeds.
- Store sensitive credentials securely using Azure DevOps service connections or secret variables.
