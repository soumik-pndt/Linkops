up:
    docker compose up --build -d
down:
    docker compose down
logs:
    docker compose logs -f api
deploy:
    bash scripts/deploy.sh