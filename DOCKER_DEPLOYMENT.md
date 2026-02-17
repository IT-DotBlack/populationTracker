# Docker Deployment Instructions

## Application Overview

This is a modern single-page web application that displays US Population data from the DataUSA API. It features:
- Interactive button to fetch data from REST API
- Two visualization modes: Grid View and Tree View
- Modern, responsive design
- Fully containerized with Docker

## Building the Docker Image

From the project root directory, run:

```bash
docker build -t population-explorer:latest .
```

## Running Locally

To run the container locally:

```bash
docker run -p 8080:80 population-explorer:latest
```

Then access the application at: http://localhost:8080

## Docker Hub Deployment

### Step 1: Tag the Image

Replace `YOUR_DOCKERHUB_USERNAME` with your actual Docker Hub username:

```bash
docker tag population-explorer:latest YOUR_DOCKERHUB_USERNAME/population-explorer:latest
```

### Step 2: Login to Docker Hub

```bash
docker login
```

Enter your Docker Hub credentials when prompted.

### Step 3: Push to Docker Hub

```bash
docker push YOUR_DOCKERHUB_USERNAME/population-explorer:latest
```

## Pull Command for Evaluation

Once pushed to Docker Hub, evaluators can pull and run the application using:

```bash
docker pull YOUR_DOCKERHUB_USERNAME/population-explorer:latest
docker run -p 8080:80 YOUR_DOCKERHUB_USERNAME/population-explorer:latest
```

## Application Features

1. **Modern UI**: Clean, professional design with smooth animations
2. **REST API Integration**: Fetches data from https://datausa.io/api/data drilldowns=Nation&measures=Population
3. **Grid View**: Tabular display with formatted population numbers and statistics
4. **Tree View**: Hierarchical view organized by decades with year-over-year growth indicators
5. **Responsive Design**: Works on desktop, tablet, and mobile devices
6. **Interactive Elements**: Collapsible tree nodes, hover effects, and smooth transitions

## Technology Stack

- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Lucide React for icons
- Nginx for production serving
- Docker multi-stage build for optimization

## Container Details

- Base Image: node:20-alpine (build) + nginx:alpine (production)
- Exposed Port: 80
- Production Build: Optimized with gzip compression
- Size: Minimal footprint using Alpine Linux
