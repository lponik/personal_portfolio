---
title: Terris
slug: terris
summary: I built an address-search map of EPA Superfund sites and landfills, with a data pipeline and AWS deployment.
kind: case study
published: true
selectionOrder: 1
technologies: [Next.js, FastAPI, AWS, Terraform]
code: https://github.com/lponik/Terris
demo: https://tryterris.org/
image:
  src: /assets/work/terris-map.webp
  alt: Terris map near Newark, New Jersey, showing a selected location and proximity results for nearby Superfund sites and landfills.
  width: 2932
  height: 1618
figures:
  - src: /assets/work/terris-architecture.png
    alt: Terris AWS architecture. CloudFront routes static files to a private S3 bucket and API requests to nginx and a FastAPI container on EC2. Terraform provisions infrastructure and IAM. GitHub Actions tests and deploys the frontend to S3 and the backend through ECR and Systems Manager.
    width: 2400
    height: 1350
related: [aws-infrastructure-terraform]
---

## Data and API

EPA CSV snapshots supply the FastAPI backend and Leaflet map. The API loads coordinates into NumPy arrays and calculates distances without a database.

I deduplicate Superfund records by EPA ID. New National Priorities List coordinates take precedence over legacy boundary coordinates, followed by Alternative Approach coordinates. Legacy-only sites stay in the dataset. The [dataset manifest](https://github.com/lponik/Terris/blob/373ddb71127f878a0c53c32d64e71ac3a66871e6/data/processed/manifest.json) records source hashes and the merge policy.

## Deployment checks

Terraform provisions CloudFront, a private S3 bucket for the Next.js frontend, and one EC2 host running nginx and FastAPI. Systems Manager provides deployment and administrative access without SSH.

CI checks the data, runs backend tests, and builds the frontend and container. Trivy blocks deployment on fixable high or critical vulnerabilities. Deployment checks both container health and the nginx endpoint. Each image has a commit-SHA tag.

## Limits

Data updates require a rebuild. The single backend host is a point of failure. My [Terraform lab](/work/aws-infrastructure-terraform/) explores compute across two Availability Zones.

Terris reports proximity to mapped sites. It does not measure contamination, exposure, or health risk.
