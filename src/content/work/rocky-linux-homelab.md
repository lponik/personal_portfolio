---
title: Rocky Linux Homelab
slug: rocky-linux-homelab
summary: I built and hardened a Rocky Linux homelab for VPN access, DNS filtering, web hosting, and monitoring.
kind: case study
published: true
selectionOrder: 3
technologies: [Rocky Linux, Ansible, WireGuard, Pi-hole]
code: https://github.com/lponik/Rocky
related: [aws-infrastructure-terraform]
---

## VPN and services

WireGuard lets my phone connect to my home network remotely. The server also hosts Pi-hole for DNS filtering.

I configured services manually, then wrote Ansible roles to maintain them. Nginx handles web requests. Node Exporter, Prometheus, and Grafana provide host monitoring. Podman Quadlets put containers under systemd.

## Hardening and attack testing

I probe my own server from a controlled Kali Linux VM using Nmap and Gobuster. I test firewalld rules, Fail2ban, and Nginx rate limits against scans and attack traffic, then use the results to restrict exposed services.

The server uses key-only SSH with root SSH login disabled. I corrected SELinux contexts for web content and systemd scripts while keeping enforcement enabled. WireGuard configuration and keys stay outside the public repository.

## Health checks

The [health-check script](https://github.com/lponik/Rocky/blob/22a2bda563d40ccd0be1cfeb2e17aca1737cf75f/roles/health_checks/files/health-check.sh) checks Nginx with `systemctl is-active --quiet nginx` and HTTP with `curl -fs http://localhost/health`. It also reports disk and memory usage. Ansible verifies services after configuration changes. Systemd timers run recurring checks and backups.

## Limits

The repository has no timestamped recovery drill. Monitoring on the server cannot report a complete host failure, so an external probe is a next step.
