---
title: AWS Infrastructure with Terraform
slug: aws-infrastructure-terraform
summary: I used Terraform to deploy private EC2 instances across two Availability Zones, with load balancing, automatic scaling, and administration without SSH.
kind: case study
published: true
selectionOrder: 3
technologies: [Terraform, AWS, EC2, CloudWatch, Systems Manager]
code: https://github.com/lponik/terraform-arch
image:
  src: /assets/work/terraform-architecture.svg
  alt: Public HTTP traffic reaches one load balancer across two Availability Zones and then private EC2 instances. Systems Manager provides shell access, S3 supplies packages, and CloudWatch alarms trigger scaling.
  width: 1200
  height: 675
related: [terris]
---

## Network design

One public Application Load Balancer accepts HTTP on port 80 across two Availability Zones. It forwards requests to private EC2 instances. Their security group accepts HTTP only from the load balancer, and they have no public IPs or default internet route.

Systems Manager provides shell access through the private `ssm` and `ssmmessages` interface endpoints, without SSH. An S3 gateway endpoint lets instances download Nginx from the Amazon Linux 2023 repository without a NAT Gateway.

## Scaling

Auto Scaling starts with three instances and uses load balancer health checks to replace unhealthy ones. CloudWatch CPU alarms can scale capacity between three and four instances. Launch templates configure replacement instances, and rolling refreshes update them in batches.

## Validation and limits

I developed the module with Floci, then validated it in AWS. The [deployment screenshots](https://github.com/lponik/terraform-arch/blob/68ab5a53bfb46c1810cdda5bb7ef16d0e969d1ae/docs/evidence/README.md) document the Nginx response, three healthy targets across both zones, and Session Manager access. Terraform reported no changes. I destroyed the resources afterward to control cost.

The listener uses HTTP, and Terraform state is local. Instance recovery and load capacity remain unmeasured. HTTPS, shared state with locking, and recovery and load tests are next steps.
