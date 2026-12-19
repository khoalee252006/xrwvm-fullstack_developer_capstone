# xrwvm-fullstack_developer_capstone

## Project name: Best Cars Dealership – Full-stack Developer Capstone

A national car retailer web application ("Best Cars Dealership") that lists dealership
branches across the U.S. and lets users view and submit reviews of a dealer.

### Architecture

| Component | Technology | Port |
|-----------|------------|------|
| Web app, user management, car makes/models (SQLite) | Django | 8000 |
| Frontend (Login, Register, Dealers, Dealer, Post Review) | React | built into Django |
| Dealers & reviews API | Node.js / Express + MongoDB | 3030 |
| Sentiment analyzer microservice | Flask + NLTK VADER | 5050 |
| Deployment | Docker, Kubernetes, IBM Cloud Code Engine | |
| CI/CD | GitHub Actions (flake8 + JSHint) | |

### Run locally

```bash
# 1. Dealers / reviews API (Node + MongoDB)
cd server/database && docker build . -t nodeapp && docker-compose up

# 2. Sentiment analyzer
cd server/djangoapp/microservices && pip install -r requirements.txt && python -m flask run --port 5050

# 3. Frontend build
cd server/frontend && npm install && npm run build

# 4. Django
cd server && pip install -r requirements.txt
python manage.py makemigrations && python manage.py migrate --run-syncdb
python manage.py createsuperuser
python manage.py runserver
```
