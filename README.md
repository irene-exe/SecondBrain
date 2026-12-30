# Second Brain

Second Brain is a web app under development with a React/Vite frontend and a Django REST Framework backend. PostgreSQL stores application data, and Redis is used by Celery.

## Requirements

- Docker Desktop with Docker Compose
- Git

You do not need to install Python or Node.js on your computer to run the Compose setup.

## Get the code

```sh
git clone https://github.com/irene-exe/SecondBrain.git
cd SecondBrain
```

## Configure

Run the following commands from the repository root. Create a root-level `.env` file; it is ignored by Git.

Generate a Django secret key:

```sh
openssl rand -hex 32
```

Put the generated value in `DJANGO_SECRET_KEY` and set a separate local database password:

```dotenv
DJANGO_SECRET_KEY=replace_with_generated_secret
DJANGO_DEBUG=True

POSTGRES_DB=secondbrain
POSTGRES_USER=secondbrain
POSTGRES_PASSWORD=replace_with_a_local_password
POSTGRES_HOST=db
POSTGRES_PORT=5432

CELERY_BROKER_URL=redis://redis:6379/0
CELERY_RESULT_BACKEND=redis://redis:6379/1

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Do not commit `.env` or use development values for production.

## Start the application

From the repository root:

```sh
docker compose up --build -d
docker compose exec backend python manage.py migrate
```

Open the frontend at [http://localhost:5173](http://localhost:5173). The backend is available at [http://localhost:8000](http://localhost:8000), and Django admin is at [http://localhost:8000/admin/](http://localhost:8000/admin/).

To create an admin user:

```sh
docker compose exec backend python manage.py createsuperuser
```

The frontend's Vite development server proxies `/api` requests to the backend. The account registration and login endpoints are currently placeholders.

## Useful commands

```sh
docker compose logs -f backend frontend celery
docker compose ps
docker compose down
```

PostgreSQL data is stored in the `postgres_data` named volume and remains when you run `docker compose down`. To delete the database volume and its data, run `docker compose down -v`.

The frontend dependencies are stored in the `frontend_modules` named volume. If you change frontend dependencies and the running container cannot resolve a package, install them in the container:

```sh
docker compose exec frontend npm install
```