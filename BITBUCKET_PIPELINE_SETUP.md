# Bitbucket Pipeline Setup Guide - Web Portal

## Overview

This pipeline automatically builds the `aoap-webportal` Next.js frontend application and publishes Docker images to Docker Hub:

- **Production** builds on `main` branch (uses prod environment variables)
- **Development** builds on `feat/aoap-webportal*` branches (uses dev environment variables)

---

## Step 1: Add Repository Variables

1. Go to your repository: **Settings** → **Pipelines** → **Repository variables**

2. Add the following variables:

   ### Docker Credentials

   | Variable Name       | Value                            | Secured    |
   | ------------------- | -------------------------------- | ---------- |
   | `DOCKER_USERNAME`   | Your Docker Hub username         | No         |
   | `DOCKER_PASSWORD`   | Your Docker Hub password/token   | **Yes** ✅ |
   | `DOCKER_IMAGE_NAME` | `aoap/aoap` (or your image name) | No         |

   ### Next.js Build-Time Environment Variables

   #### Development Environment

   | Variable Name                  | Value                                                     | Secured |
   | ------------------------------ | --------------------------------------------------------- | ------- |
   | `DEV_NEXT_PUBLIC_API_BASE_URL` | Your DEV API base URL (e.g., `https://dev-api.aoap.com`)  | No      |
   | `DEV_NEXT_PUBLIC_BASE_URL`     | Your DEV frontend base URL (e.g., `https://dev.aoap.com`) | No      |
   | `DEV_NEXT_PUBLIC_CAMPSPOT_URL` | DEV Campspot integration URL                              | No      |
   | `DEV_NEXT_PUBLIC_S3_BASE_URL`  | DEV S3 base URL                                           | No      |

   #### Production Environment

   | Variable Name                   | Value                                                  | Secured |
   | ------------------------------- | ------------------------------------------------------ | ------- |
   | `PROD_NEXT_PUBLIC_API_BASE_URL` | Your PROD API base URL (e.g., `https://api.aoap.com`)  | No      |
   | `PROD_NEXT_PUBLIC_BASE_URL`     | Your PROD frontend base URL (e.g., `https://aoap.com`) | No      |
   | `PROD_NEXT_PUBLIC_CAMPSPOT_URL` | PROD Campspot integration URL                          | No      |
   | `PROD_NEXT_PUBLIC_S3_BASE_URL`  | PROD S3 base URL                                       | No      |

   **Important:**
   - Mark `DOCKER_PASSWORD` as **Secured**
   - `NEXT_PUBLIC_*` variables are embedded into the build at build-time (not runtime)
   - These variables will be visible in the browser, so don't put secrets here
   - The pipeline creates a `.env` file from these variables during Docker build
   - Use `DEV_` prefix for development variables and `PROD_` prefix for production variables

---

## Step 2: How the Pipeline Works

### Trigger Events

The pipeline runs on:

- ✅ Push to `main` branch → Format + Lint + Build + Docker Push (**PROD** environment)
- ✅ Push to `feat/aoap-webportal*` branches → Format + Lint + Build + Docker Push (**DEV** environment)
- ✅ Other `feat/*` branches → Format + Lint + Build only (no Docker push)
- ✅ All other branches → Format + Lint + Build only (via default pipeline)

### Pipeline Steps

1. **Install Dependencies** - `npm install`

2. **Format** - `npm run format:check` (runs in parallel with Lint)

3. **Lint** - `npm run lint` (runs in parallel with Format)

4. **Build** - `npm run build`

5. **Build and Push Docker** (main/feature branches only):
   - **For `main` branch (PROD)**:
     - Creates `.env` file with `PROD_NEXT_PUBLIC_*` variables
     - Builds Docker image with tags:
       - `aoap/aoap:aoap-webportal-prod-{commit-hash}`
       - `aoap/aoap:aoap-webportal-prod-latest`
     - Pushes both tags to Docker Hub
   - **For `feat/aoap-webportal*` branches (DEV)**:
     - Creates `.env` file with `DEV_NEXT_PUBLIC_*` variables
     - Builds Docker image with tags:
       - `aoap/aoap:aoap-webportal-dev-{commit-hash}`
       - `aoap/aoap:aoap-webportal-dev-latest`
     - Pushes both tags to Docker Hub

---

## Environment Variables Explained

### Build-Time vs Runtime

**Build-Time Variables** (`NEXT_PUBLIC_*`):

- Embedded into the JavaScript bundle during `npm run build`
- Available in both server and client code
- Visible in the browser (don't use for secrets!)
- Must be set before building the Docker image

**Runtime Variables** (if needed):

- Set when running the Docker container
- Only available on the server side
- Not embedded in the build
- Can be changed without rebuilding

### How the Pipeline Handles Environment Variables

The pipeline creates a `.env` file during the Docker build step:

**For DEV builds** (`feat/aoap-webportal*` branches):

```bash
echo "NEXT_PUBLIC_API_BASE_URL=$DEV_NEXT_PUBLIC_API_BASE_URL" > .env
echo "NEXT_PUBLIC_BASE_URL=$DEV_NEXT_PUBLIC_BASE_URL" >> .env
echo "NEXT_PUBLIC_CAMPSPOT_URL=$DEV_NEXT_PUBLIC_CAMPSPOT_URL" >> .env
echo "NEXT_PUBLIC_S3_BASE_URL=$DEV_NEXT_PUBLIC_S3_BASE_URL" >> .env
```

**For PROD builds** (`main` branch):

```bash
echo "NEXT_PUBLIC_API_BASE_URL=$PROD_NEXT_PUBLIC_API_BASE_URL" > .env
echo "NEXT_PUBLIC_BASE_URL=$PROD_NEXT_PUBLIC_BASE_URL" >> .env
echo "NEXT_PUBLIC_CAMPSPOT_URL=$PROD_NEXT_PUBLIC_CAMPSPOT_URL" >> .env
echo "NEXT_PUBLIC_S3_BASE_URL=$PROD_NEXT_PUBLIC_S3_BASE_URL" >> .env
```

This `.env` file is then used by Next.js during the Docker build process.

---

## Troubleshooting

### Docker push fails

**Cause:** Invalid Docker Hub credentials

**Solution:**

- Verify `DOCKER_USERNAME` is correct
- Check `DOCKER_PASSWORD` is valid
- Ensure you have push access to the Docker repository

### Format or Lint fails

**Cause:** Code doesn't meet formatting/linting standards

**Solution:**

- Run `npm run format` locally to auto-fix formatting issues
- Run `npm run lint` locally to see linting errors
- Fix any remaining issues manually
- Commit and push the fixes

### Build fails with "Missing environment variable"

**Cause:** Required `NEXT_PUBLIC_*` variables not set

**Solution:**

- Check all required variables are added to repository settings
- Verify variable names match exactly (case-sensitive)
- Ensure variables are not marked as "Secured" if Next.js needs to read them during build

### Build fails

**Cause:** Compilation errors or missing dependencies

**Solution:**

- Run `npm run build` locally to reproduce the error
- Check for TypeScript errors or missing imports
- Ensure all dependencies are in `package.json`
- Fix errors and push again

### Environment variables not working in browser

**Cause:** Variables not prefixed with `NEXT_PUBLIC_`

**Solution:**

- All client-side environment variables MUST start with `NEXT_PUBLIC_`
- Rename your variables to include the prefix
- Update the pipeline configuration to include the new variable names
- Rebuild and redeploy

---

## Docker Images

After successful pipeline run, images are available at:

**Development images** (from `feat/aoap-webportal*` branches):

```bash
docker pull aoap/aoap:aoap-webportal-dev-latest
docker pull aoap/aoap:aoap-webportal-dev-{commit-hash}
```

**Production images** (from `main` branch):

```bash
docker pull aoap/aoap:aoap-webportal-prod-latest
docker pull aoap/aoap:aoap-webportal-prod-{commit-hash}
```

Example:

```bash
# Development
docker pull aoap/aoap:aoap-webportal-dev-920e4c2
docker pull aoap/aoap:aoap-webportal-dev-latest

# Production
docker pull aoap/aoap:aoap-webportal-prod-920e4c2
docker pull aoap/aoap:aoap-webportal-prod-latest
```

---

## Summary

✅ Add Docker Hub credentials to repository variables  
✅ Add **DEV** environment variables: `DEV_NEXT_PUBLIC_API_BASE_URL`, `DEV_NEXT_PUBLIC_BASE_URL`, `DEV_NEXT_PUBLIC_CAMPSPOT_URL`, `DEV_NEXT_PUBLIC_S3_BASE_URL`  
✅ Add **PROD** environment variables: `PROD_NEXT_PUBLIC_API_BASE_URL`, `PROD_NEXT_PUBLIC_BASE_URL`, `PROD_NEXT_PUBLIC_CAMPSPOT_URL`, `PROD_NEXT_PUBLIC_S3_BASE_URL`  
✅ Push to `main` to trigger **PROD** Docker publish (tags: `aoap-webportal-prod-*`)  
✅ Push to `feat/aoap-webportal*` to trigger **DEV** Docker publish (tags: `aoap-webportal-dev-*`)  
✅ Pull environment-specific Docker images from Docker Hub

The pipeline will automatically format, lint, build with the correct environment variables, and publish your frontend application with environment-specific tags!
