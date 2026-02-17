# US Population Data Explorer

A modern single-page web application that visualizes US population data from the DataUSA API with multiple interactive viewing modes.

## Features

- **REST API Integration**: Fetches real-time data from DataUSA API endpoint
- **Interactive Button**: User-initiated data fetching
- **Dual Visualization Modes**:
  - **Grid View**: Clean tabular display with formatted numbers and summary statistics
  - **Tree View**: Hierarchical organization by decades with collapsible sections and year-over-year growth indicators
- **Modern Design**: Professional UI with smooth animations and responsive layout
- **Fully Containerized**: Docker-ready with optimized multi-stage build

## Technology Stack

- React 18 with TypeScript
- Vite for fast development and optimized builds
- Tailwind CSS for modern styling
- Lucide React for beautiful icons
- Nginx for production serving
- Docker for containerization

## Local Development

Install dependencies:
```bash
npm install
```

Run development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## Docker Deployment

### Build the Docker Image

```bash
docker build -t population-explorer:latest .
```

### Run Locally

```bash
docker run -p 8080:80 population-explorer:latest
```

Access at: http://localhost:8080

### Push to Docker Hub

1. Tag the image (replace `YOUR_USERNAME` with your Docker Hub username):
```bash
docker tag population-explorer:latest YOUR_USERNAME/population-explorer:latest
```

2. Login to Docker Hub:
```bash
docker login
```

3. Push the image:
```bash
docker push YOUR_USERNAME/population-explorer:latest
```

## PULL REQUEST COMMAND FOR EVALUATION

Once the image is pushed to Docker Hub, evaluators can pull and run the application using:

```bash
docker pull YOUR_USERNAME/population-explorer:latest
docker run -p 8080:80 YOUR_USERNAME/population-explorer:latest
```

Replace `YOUR_USERNAME` with the actual Docker Hub username used during deployment.

Then access the application at: **http://localhost:8080**

## Application Usage

1. Click the "Fetch Population Data" button to retrieve data from the API
2. Once loaded, switch between Grid View and Tree View using the toggle buttons
3. In Tree View, click on any decade to expand/collapse and view detailed yearly data
4. Observe year-over-year population changes with visual indicators

## API Endpoint

The application calls: `https://datausa.io/api/data?drilldowns=Nation&measures=Population`

This returns historical US population data which is then visualized in the application.

## Container Specifications

- **Base Images**: node:20-alpine (build stage), nginx:alpine (production)
- **Exposed Port**: 80
- **Optimizations**: Multi-stage build, gzip compression, caching headers
- **Size**: Minimal footprint using Alpine Linux

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── GridView.tsx      # Grid visualization component
│   │   └── TreeView.tsx      # Tree visualization component
│   ├── App.tsx               # Main application component
│   ├── main.tsx              # Application entry point
│   └── index.css             # Global styles
├── Dockerfile                # Multi-stage Docker build
├── nginx.conf                # Nginx configuration
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## Requirements Met

- Single page application
- Modern web framework (React + TypeScript)
- Interactive user element (button)
- REST API integration
- Minimum 2 viewing modes (Grid + Tree)
- Modern look and feel
- Fully containerized
- Available on Docker Hub
