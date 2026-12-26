🚀 **Built My Personal Portfolio with an Automated DevSecOps + GitOps Pipeline!**

I recently built my personal portfolio website as a hands-on project to demonstrate how modern DevOps practices can be implemented in an end-to-end application delivery workflow.

The goal wasn't just to deploy a website. I wanted to implement an automated pipeline covering code security, containerization, vulnerability scanning, image publishing, and GitOps-based deployment.

🛠️ **Technology Stack:**

🔹 GitHub – Source Code Management  
🔹 GitHub Actions – CI/CD Automation  
🔹 Semgrep – Static Application Security Testing (SAST)  
🔹 Docker – Application Containerization  
🔹 Trivy – Container Image Vulnerability Scanning  
🔹 Docker Hub – Container Image Registry  
🔹 Kubernetes – Container Orchestration  
🔹 Kustomize – Kubernetes Manifest Management  
🔹 Argo CD – GitOps Continuous Delivery  

⚙️ **End-to-End Workflow:**

1️⃣ Code is pushed to the `main` branch.

2️⃣ GitHub Actions automatically triggers the pipeline.

3️⃣ Semgrep performs static code security analysis.

4️⃣ Docker builds the application image.

5️⃣ Trivy scans the container image for critical vulnerabilities.

6️⃣ The verified image is pushed to Docker Hub using a Git commit SHA as its tag.

7️⃣ GitHub Actions automatically updates the Kubernetes Kustomize image tag and creates a deployment Pull Request.

8️⃣ After reviewing and approving the Pull Request, the updated Kubernetes manifests are merged into the main branch.

9️⃣ Argo CD detects the Git changes and synchronizes the desired state with the Kubernetes cluster.

🎯 **What I wanted to achieve through this project:**

- Shift-left security using Semgrep.
- Container vulnerability scanning using Trivy.
- Immutable image tagging using Git SHA.
- Separation of CI and CD responsibilities.
- Pull Request-based deployment approval.
- GitOps-driven Kubernetes deployments using Argo CD.

💡 One important takeaway from this project: CI builds and validates the application, while Argo CD continuously reconciles the Kubernetes cluster with the desired state defined in Git.

This is a demo project, but the implementation helped me understand how different DevOps and DevSecOps tools work together in a practical environment.

**Learn → Break → Fix → Automate → Repeat!**

🔗 Portfolio: [Your Portfolio URL]

📂 GitHub Repository: [Your GitHub Repository URL]

Feedback and suggestions are always welcome!

#DevOps #DevSecOps #Kubernetes #GitHubActions #ArgoCD #GitOps #Docker #Trivy #Semgrep #CICD #Kustomize #CloudNative
