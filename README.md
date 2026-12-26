# 🚀 Personal Portfolio – DevSecOps & GitOps Implementation

A personal portfolio website built to demonstrate an end-to-end **DevSecOps, CI/CD, and GitOps workflow** using GitHub Actions, Docker, Kubernetes, and Argo CD.

This project goes beyond application deployment by implementing automated security scanning, container image management, Pull Request-based deployment approvals, and GitOps-based continuous delivery.

## 🎯 Project Objectives

- Implement an automated CI/CD pipeline using GitHub Actions.
- Integrate static application security testing (SAST).
- Build and containerize the application using Docker.
- Scan container images for vulnerabilities.
- Automate Docker image publishing.
- Implement approval-based Kubernetes deployment.
- Manage Kubernetes deployments using GitOps principles.
- Use Argo CD for continuous synchronization.

## 🏗️ Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Semgrep SAST Scan]
    D --> E[Docker Image Build]
    E --> F[Trivy Vulnerability Scan]
    F --> G[Docker Hub]
    G --> H[Update Kustomize Image Tag]
    H --> I[Create Deployment Pull Request]
    I --> J[Review and Approve PR]
    J --> K[Merge into Main]
    K --> L[Argo CD]
    L --> M[Kubernetes Cluster]
    M --> N[Portfolio Application]

    style D fill:#f9d5d3,stroke:#c0392b
    style F fill:#f9d5d3,stroke:#c0392b
    style J fill:#d5f5e3,stroke:#229954
    style L fill:#d6eaf8,stroke:#2874a6
```

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| GitHub | Source Code Management |
| GitHub Actions | CI/CD Automation |
| Semgrep | Static Application Security Testing |
| Docker | Containerization |
| Trivy | Container Vulnerability Scanning |
| Docker Hub | Container Image Registry |
| Kubernetes | Container Orchestration |
| Kustomize | Kubernetes Manifest Management |
| Argo CD | GitOps Continuous Delivery |

## ⚙️ CI/CD Pipeline Workflow

The pipeline is divided into multiple jobs.

### 1. Semgrep – Static Application Security Testing

- Scans application source code.
- Uses Semgrep automatic configuration.
- Identifies potential security issues before building the container image.

### 2. Docker Image Build

- Builds the application Docker image.
- Uses Docker Buildx.
- Tags images using the Git commit SHA.
- Saves the image as a GitHub Actions artifact for subsequent jobs.

### 3. Trivy – Container Security Scanning

- Downloads and loads the Docker image artifact.
- Scans the container image for vulnerabilities.
- Checks OS packages and application libraries.
- Fails the pipeline when CRITICAL vulnerabilities are detected.
- Uploads the scan report as a GitHub Actions artifact.

### 4. Push Docker Image

- Authenticates with Docker Hub using GitHub Secrets.
- Pushes the successfully scanned image.
- Uses the Git commit SHA as an immutable image identifier.

### 5. Deployment Pull Request

- Automatically updates the image tag in the Kustomize configuration.
- Creates a dedicated deployment branch.
- Opens a Pull Request against the `main` branch.
- Allows deployment changes to be reviewed and approved before merging.

### 6. Argo CD – GitOps Deployment

- Monitors the Git repository for Kubernetes manifest changes.
- Detects the updated image tag after the deployment PR is merged.
- Synchronizes the desired state with the Kubernetes cluster.
- Maintains the actual cluster state according to the Git repository.

## 🔐 Security Implementation

Security is integrated into the CI pipeline rather than treated as a separate activity.

| Security Layer | Implementation |
|---|---|
| Source Code Security | Semgrep |
| Container Vulnerability Scanning | Trivy |
| Image Versioning | Git SHA-based tagging |
| Registry Authentication | GitHub Secrets |
| Deployment Approval | GitHub Pull Request |
| GitOps Deployment | Argo CD |

## 📂 Repository Structure

```text
.
├── .github/
│   └── workflows/
│       └── build-and-deploy.yml
│
└── rahul-portfolio-latest/
    ├── Dockerfile
    ├── application source files
    │
    └── k8s/
        ├── deployment.yaml
        ├── service.yaml
        ├── ingress.yaml
        └── kustomization.yaml
```

## 🚀 Local Deployment

### Prerequisites

- Docker
- Kubernetes cluster (Docker Desktop Kubernetes)
- kubectl
- Argo CD

### Build Docker Image

```bash
docker build -t rahuldan98/rahul-portfolio-latest:local ./rahul-portfolio-latest
```

### Run Docker Container

```bash
docker run -d -p 8080:8080 \
  --name rahul-portfolio \
  rahuldan98/rahul-portfolio-latest:local
```

### Deploy Using Kubernetes

```bash
kubectl apply -k rahul-portfolio-latest/k8s/
```

### Verify Deployment

```bash
kubectl get pods -A
kubectl get deployments -A
kubectl get services -A
```

## 🔄 GitOps Deployment Model

This project follows the GitOps approach:

- Git is the source of truth for Kubernetes deployment configurations.
- GitHub Actions manages CI and prepares deployment changes.
- Pull Requests provide a manual review and approval gate.
- Argo CD continuously monitors the desired state.
- Kubernetes converges toward the state defined in Git.

**CI responsibility:** Build, scan, and publish application images.

**CD responsibility:** Argo CD synchronizes approved Kubernetes manifests.

## 📈 Key Learnings

Through this project, I gained practical experience in:

- Building multi-stage CI/CD workflows.
- Integrating DevSecOps security tools.
- Managing Docker images across pipeline jobs.
- Implementing Git-based deployment approvals.
- Understanding GitOps architecture.
- Automating Kubernetes deployments with Argo CD.
- Separating application build processes from deployment processes.

## 👨‍💻 Author

**Rahul Dan**

DevOps Engineer | Kubernetes | AWS | Cloud-Native Technologies

- GitHub: https://github.com/rahuldan98
- LinkedIn: https://www.linkedin.com/in/rahuldan98/

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.

**Learn → Break → Fix → Automate → Repeat!**
