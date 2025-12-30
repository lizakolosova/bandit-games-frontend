# Build the frontend image
docker build -t registry.gitlab.com/kdg-ti/inf-curriculum/domain-integration/integration-5/2025-2026/team8/front-og:latest .

# Push to GitLab registry
docker push registry.gitlab.com/kdg-ti/inf-curriculum/domain-integration/integration-5/2025-2026/team8/front-og:latest