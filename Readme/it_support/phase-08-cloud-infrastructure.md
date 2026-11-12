# Phase 8: Cloud and Infrastructure Fundamentals (3 weeks)

Goal: support basic AWS and Azure environments: servers, access, networking, monitoring, and backups.

> **Cost warning:** use the free tier, set a **billing alert/budget** first, and **terminate/delete** resources after every lab. Check current free-tier terms on the provider's site because they change.

---

## 8.1 Cloud Computing Fundamentals
**What:** Renting computing resources (servers, storage, databases, networks) over the internet and paying for what you use.
**Service models**
| Model | You manage | Provider manages | Example |
|---|---|---|---|
| IaaS | OS, apps, data | Hardware, virtualization | EC2, Azure VM |
| PaaS | Apps, data | OS, runtime | Elastic Beanstalk, Azure App Service |
| SaaS | Just use it | Everything | Microsoft 365, Gmail |
**Deployment:** Public, Private, Hybrid.
**Why important:** scalability, pay-as-you-go, global reach, high availability.
**Shared Responsibility Model:** the provider secures the cloud itself (data centers, hardware); **you** secure what you put in it (access, data, OS patches, firewall rules).
**Regions and Availability Zones:** a Region is a geographic area; AZs are separate data centers in it. Spread across AZs for resilience.
**Interview Q:** IaaS vs PaaS vs SaaS? *IaaS gives virtual machines I manage; PaaS gives a platform to run apps without managing servers; SaaS is a ready-made application.*

## 8.2 AWS Basics

### EC2 (virtual servers)
- Choose AMI (OS image), instance type (CPU/RAM, e.g. `t2.micro`/`t3.micro`), key pair, network, security group, storage (EBS).
- States: pending, running, stopped, terminated. **Stopped** = no compute charge (storage still charged). **Terminated** = deleted.
- Public IP changes on stop/start unless you use an **Elastic IP**.
- Connect: Linux `ssh -i mykey.pem ec2-user@<public-ip>` (Ubuntu AMI user: `ubuntu`); Windows uses RDP with a password decrypted using the key pair.
- Key file permissions: `chmod 400 mykey.pem`.

### IAM (Identity and Access Management)
- **Users, groups, roles, policies.** Policies are JSON documents allowing/denying actions on resources.
- **Least privilege:** only the permissions needed.
- **Never use the root account** for daily work; enable MFA on root; create an admin IAM user.
- **Roles** give temporary permissions (e.g., EC2 accessing S3 without keys).
- Troubleshoot "AccessDenied": check policy attached to the user/group, explicit **Deny**, resource ARN, region, and permission boundaries. Use the **IAM Policy Simulator**.

### S3 (object storage)
- Buckets and objects; globally unique names; durable and cheap.
- Storage classes (Standard, IA, Glacier), versioning, lifecycle rules.
- **Block Public Access** stays ON unless truly required. Public buckets are a common security incident.
- CLI: `aws s3 ls`, `aws s3 cp file.txt s3://bucket/`, `aws s3 sync ./folder s3://bucket/`.

### VPC (Virtual Private Cloud)
Your private network in AWS.
- **CIDR** (e.g., `10.0.0.0/16`), **subnets** (public/private), **route tables**, **Internet Gateway** (public internet), **NAT Gateway** (outbound-only for private subnets), **Network ACLs** (stateless, subnet level).
- Public subnet = route to an Internet Gateway.

### Security Groups
Virtual **stateful** firewall at the instance level. Allow rules only (default deny inbound, allow outbound).
- Example: allow TCP 22 from **your IP only** (not `0.0.0.0/0`), TCP 80/443 from anywhere for a web server, TCP 3389 for Windows RDP from your IP.
- Common issue: "SSH timeout" means security group missing 22, wrong source IP, no public IP, subnet not routed to IGW, or NACL blocking.

### RDS fundamentals
Managed databases (MySQL, PostgreSQL, SQL Server, etc.). AWS handles patching, backups, and failover (Multi-AZ). You manage schema, users, and queries. Keep it in a private subnet; access through a security group allowing the app server only. Features: automated backups, snapshots, read replicas.

### CloudWatch
Monitoring and logs: **metrics** (CPUUtilization, NetworkIn, StatusCheckFailed), **alarms** (notify via SNS when CPU over 80%), **logs**, **dashboards**. Memory and disk metrics need the CloudWatch **agent**.
EC2 **status checks:** System check (AWS hardware) vs Instance check (your OS). Instance check failed means look at the OS, boot, or network config.

## 8.3 Azure Fundamentals
- **Hierarchy:** Management group, Subscription, Resource group, Resource.
- **Virtual Machines**, **VNet**, **NSG** (Network Security Group, similar to security groups), **Storage accounts** (Blob, Files), **Entra ID** (identity), **Azure Monitor**, **Azure Backup**.
- **RBAC roles:** Owner, Contributor, Reader (assigned at subscription/resource group/resource scope).
- **Portal:** portal.azure.com. **CLI:** `az vm list -o table`, `az vm start -g RG -n VM01`.
- **Connect:** Linux via SSH; Windows via RDP/**Bastion** (browser-based, no public IP exposure).
- Free account and AZ-900 are good starting points.

## 8.4 AWS vs Azure Terms
| Concept | AWS | Azure |
|---|---|---|
| Virtual machine | EC2 | Virtual Machine |
| Object storage | S3 | Blob Storage |
| Network | VPC | VNet |
| Firewall | Security Group/NACL | NSG |
| Identity | IAM | Entra ID + RBAC |
| Monitoring | CloudWatch | Azure Monitor |
| Managed DB | RDS | Azure SQL / Database services |

## 8.5 Cloud Networking
Public vs private IPs, security groups/NSGs, route tables, NAT, VPN (site-to-site) and Direct Connect/ExpressRoute (dedicated link), DNS (Route 53 / Azure DNS), load balancers (distribute traffic across servers).
**Connectivity troubleshooting order:** instance running and status checks OK, then public IP present, then route to internet gateway, then security group/NSG, then NACL, then OS firewall, then service listening (`ss -tulpn`).

## 8.6 Backup and Recovery
- **EBS snapshots** (point-in-time backup of disks), **AMIs** (image of the whole instance), **AWS Backup** (policy-based), S3 versioning, RDS automated backups.
- Know **RPO** (how much data you can lose) and **RTO** (how fast you must recover).
- Always test restores. Keep backups in another region for disaster recovery.

## 8.7 Monitoring and Alerts
Set alarms for CPU, disk usage, status check failures, and billing. Route alerts to email/Slack. Document **who is on call** and runbooks per alert. Review logs when alarms trigger.

---

## Practical Labs
1. **Account safety:** create an AWS free-tier account; enable MFA on root; create an IAM admin user; set a **budget alert** ($1-5).
2. **Launch EC2:** Amazon Linux or Ubuntu `t2/t3.micro`; create a key pair; security group allowing SSH from **My IP**.
3. **Connect:** `chmod 400 key.pem && ssh -i key.pem ubuntu@<ip>`; run `uname -a`, `df -h`, `free -h`.
4. **Host a service:** `sudo apt update && sudo apt install nginx -y`; add an inbound rule for port 80; open the public IP in a browser.
5. **Break/fix:** remove the SSH rule, observe the timeout, and restore it. Then stop/start the instance and watch the public IP change; attach an Elastic IP (release it afterward to avoid charges).
6. **IAM:** create a user with **S3 read-only** policy; test that upload fails with AccessDenied; fix with the proper policy.
7. **S3:** create a bucket, upload files, enable versioning, and delete/restore a file version.
8. **CloudWatch:** view CPU metric; create an alarm at CPU over 70% with email through SNS; trigger CPU with `yes > /dev/null &`.
9. **Snapshot:** take an EBS snapshot, create an AMI, and launch a second instance from it.
10. **Azure (optional):** create a Linux VM in a resource group; connect; add an NSG rule; then **delete the resource group** to clean up.
11. **Clean up:** terminate instances, delete volumes/snapshots/Elastic IPs/buckets. Check the Billing page.

## Assignment
Create a diagram (draw.io) of your EC2 setup (VPC, subnet, internet gateway, security group, instance). Write a runbook: "Cannot SSH to EC2 instance" using the troubleshooting order in 8.5.

## Completion Checklist
- [ ] Explain IaaS/PaaS/SaaS and the shared responsibility model
- [ ] Launch, connect to, and terminate EC2
- [ ] Configure security groups safely (no open SSH to the world)
- [ ] Explain IAM users, roles, policies, least privilege
- [ ] Use S3 and explain Block Public Access
- [ ] Create a CloudWatch alarm
- [ ] Take a snapshot and restore from it
- [ ] Describe Azure's equivalents
- [ ] Cleaned up all resources and checked billing
