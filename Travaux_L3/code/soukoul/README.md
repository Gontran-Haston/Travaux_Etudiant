# Soukoul - Plateforme de Gestion Scolaire

## 🎯 Description
Plateforme SaaS de gestion scolaire intelligente avec architecture microservices.

## 🏗️ Architecture
- Frontend: React
- Gateway: Spring Boot
- Microservices: Python FastAPI
- Database: MySQL
- Cache: Redis

## 🚀 Démarrage Rapide

### Prérequis
- Docker et Docker Compose
- Node.js 18+
- Python 3.11+
- MySQL 8.0

### Installation
1. Cloner le repository
2. Copier `.env.template` vers `.env`
3. Configurer les variables d'environnement
4. Initialiser la base de données: `mysql -u root -p < init.sql`
5. Démarrer: `docker-compose up -d`

## 👥 Équipe
- Dev 1: Frontend React
- Dev 2: Services Académiques
- Dev 3: Services Administratifs  
- Dev 4: Services Analytics
- DevOps: Infrastructure & Gateway

## 📄 Documentation
- [Architecture](docs/architecture.md)
- [API Endpoints](docs/api-endpoints.md)
- [Setup Développement](docs/setup-dev.md)
EOF