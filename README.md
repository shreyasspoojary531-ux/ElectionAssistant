# Deployment Guide - Election Assistant

This guide provides instructions for deploying the Election Assistant application to Google Cloud Run.

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run in development mode:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Docker Deployment (Google Cloud Run)

The application is containerized and ready for Google Cloud Run. It uses a multi-stage Docker build to optimize for size and security.

### 1. Build and Push Image

Replace `[PROJECT_ID]` with your Google Cloud Project ID.

```bash
# Build the image
docker build -t gcr.io/[PROJECT_ID]/election-assistant .

# Push the image to Google Container Registry
docker push gcr.io/[PROJECT_ID]/election-assistant
```

### 2. Deploy to Cloud Run

```bash
gcloud run deploy election-assistant \
  --image gcr.io/[PROJECT_ID]/election-assistant \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

## Production Considerations

- **Routing:** The application uses `serve` to handle Single Page Application (SPA) routing, ensuring all routes fallback to `index.html`.
- **Environment Variables:** All `VITE_` prefixed environment variables must be available during the **build** step. If you need dynamic runtime configuration, consider alternative approaches like a `config.json` fetched at runtime.
- **Port:** The application listens on port `8080` by default, which is the standard for Google Cloud Run.

## Security

- Ensure no sensitive information is hardcoded in the codebase.
- Use Google Cloud Secret Manager for sensitive environment variables if needed.
