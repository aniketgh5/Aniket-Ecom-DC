# 🚀 Aniket's Microservice E-commerce Application

### Docker Compose Deployment | DevOps Project

This project demonstrates a **microservice-based e-commerce architecture** using **Docker and Docker Compose** for containerization and orchestration.

---

## 🧱 Architecture Overview

This application is divided into **5 independent microservices**, each handling a specific business function:

| Service          | Port | Description                   |
| ---------------- | ---- | ----------------------------- |
| Main Service     | 5001 | Entry point (UI + navigation) |
| Product Catalog  | 5002 | Displays available products   |
| Shopping Cart    | 5003 | Manages cart operations       |
| User Profile     | 5004 | Handles user data             |
| Order Management | 5005 | Processes and tracks orders   |

### 🔁 Reverse Proxy

A reverse proxy routes all traffic from **Port 80** to respective microservices internally.

👉 This mimics real-world production architecture (like NGINX/API Gateway).

---

# 🛠️ Part 1: Setup Individual Microservices

## Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd aniket-application
```

**Explanation:**
Clones the project repository and navigates into the project directory.

---

## Step 2: Build Docker Images

Each microservice has its own Dockerfile.

```bash
# Main Service
cd main-service
docker build -t aniket-main-service .
cd ..
```

**Explanation:**
Builds Docker image using Dockerfile in current directory.
`-t` is used for tagging the image.

Repeat for all services:

```bash
cd product-service
docker build -t aniket-product-service .
cd ..

cd cart-service
docker build -t aniket-cart-service .
cd ..

cd user-service
docker build -t aniket-user-service .
cd ..

cd order-service
docker build -t aniket-order-service .
cd ..
```

---

## Step 3: Run Containers (Optional Testing)

```bash
docker run -d -p 5001:80 --name aniket-main aniket-main-service
```

**Explanation:**

* `-d` → Run in background
* `-p` → Maps host port to container port
* `--name` → Assigns readable container name

Repeat for all services:

```bash
docker run -d -p 5002:80 --name aniket-product aniket-product-service
docker run -d -p 5003:80 --name aniket-cart aniket-cart-service
docker run -d -p 5004:80 --name aniket-user aniket-user-service
docker run -d -p 5005:80 --name aniket-order aniket-order-service
```

👉 This step is useful for debugging individual services before full deployment.

---

# ⚙️ Part 2: Deployment using Docker Compose

## Step 1: Setup Docker on EC2

```bash
sudo apt-get update
```

Updates system packages.

```bash
sudo apt-get install -y docker.io
```

Installs Docker engine.

```bash
sudo systemctl start docker
sudo systemctl enable docker
```

Starts Docker and enables it on boot.

```bash
sudo usermod -aG docker ${USER}
```

Allows running Docker without sudo (logout required).

---

## Step 2: Install Docker Compose

```bash
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
```

```bash
sudo chmod +x /usr/local/bin/docker-compose
```

**Explanation:**
Downloads and installs Docker Compose binary manually.

---

## Step 3: Deploy Application

```bash
cd anikets-application
sudo docker-compose up -d
```

**Explanation:**

* Reads `docker-compose.yml`
* Starts all services together
* `-d` runs containers in background

👉 This is the **recommended production-like deployment method**.

---

## Step 4: Verify Deployment

Access application:

* 🌐 Main App: http://your-ec2-ip/
* 🔧 Services:

  * Main → http://your-ec2-ip:5001
  * Product → http://your-ec2-ip:5002
  * Cart → http://your-ec2-ip:5003
  * User → http://your-ec2-ip:5004
  * Order → http://your-ec2-ip:5005

---

## 🛑 Stop Services

```bash
sudo docker-compose down
```

**Explanation:**
Stops and removes all running containers, networks, and resources.

---

# 📌 Key DevOps Concepts Used

* Containerization using Docker
* Multi-service architecture
* Docker Compose orchestration
* Reverse Proxy routing
* Port mapping and networking

---

# 🔥 Real-World Insight

* Each service is **independent → scalable**
* Docker Compose simulates **production-like environments**
* Can be extended with:

  * Kubernetes (EKS/AKS)
  * CI/CD pipelines (Jenkins/GitHub Actions)
  * Load balancing (NGINX)

---

# 👨‍💻 Connect with Me

👉 Follow on LinkedIn:
https://www.linkedin.com/in/aniket-devops/

---

# ⭐ If you found this helpful, consider giving a star!
