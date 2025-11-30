Task API – Docker & Kubernetes Project

A fully containerized Node.js Task API built with Express, packaged using Docker, and deployed on Kubernetes using production-grade manifests.
This project demonstrates a complete DevOps workflow:

Docker multi-stage build

Docker Compose for local development

Kubernetes deployment (Namespace, ConfigMap, Secret, Deployment, Service, Ingress)

Ready for CI/CD and cloud environments

📁 Project Structure
task-api/
├── src/
│   └── server.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
└── k8s/
    ├── namespace.yaml
    ├── configmap.yaml
    ├── secret.yaml
    ├── deployment.yaml
    ├── service.yaml
    └── ingress.yaml

🚀 Features

REST API for task management

Healthcheck endpoint (/health)

In-memory CRUD operations

Multi-stage Docker builds

Kubernetes-ready manifests

Ingress routing via NGINX

📦 API Endpoints
Health Check
GET /health

List Tasks
GET /tasks

Create Task
POST /tasks
Body:
{
  "title": "New Task"
}

Update Task
PUT /tasks/:id

Delete Task
DELETE /tasks/:id

🐳 Run with Docker
Build image
docker build -t task-api:local .

Run container
docker run -d --name task-api \
  -p 3000:3000 \
  -e APP_NAME="Task API Docker" \
  -e ENVIRONMENT="docker" \
  -e API_KEY="local-api-key" \
  task-api:local

Test
curl http://localhost:3000/health
curl http://localhost:3000/tasks

🐳 Run with Docker Compose
docker-compose up --build -d


Test:

curl http://localhost:3000/health
curl http://localhost:3000/tasks

☸️ Deploy to Kubernetes
1. Apply Namespace
kubectl apply -f k8s/namespace.yaml

2. Apply ConfigMap & Secret
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml

3. Deploy Application
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

4. Enable Ingress (Minikube)
minikube addons enable ingress

5. Apply Ingress
kubectl apply -f k8s/ingress.yaml

6. Add domain to /etc/hosts
<MINIKUBE_IP> task-api.local


Example:

192.168.49.2 task-api.local

7. Test via Ingress
curl http://task-api.local/health
curl http://task-api.local/tasks

🐋 Push Docker Image to Docker Hub
docker tag task-api:local <YOUR_DOCKERHUB_USERNAME>/task-api:1.0.0
docker push <YOUR_DOCKERHUB_USERNAME>/task-api:1.0.0


Be sure to update deployment.yaml with your Docker Hub image.

🛠 Technologies Used

Node.js
Express

Docker

Docker Compose

Kubernetes

Minikube

NGINX Ingress Controller

📘 Future Enhancements

MongoDB backend

Helm chart

CI/CD pipeline

Monitoring with Prometheus & Grafana

👤 Author

Omar Adel Mahmoud
DevOps Engineer
GitHub: https://github.com/OmarAdel2001

