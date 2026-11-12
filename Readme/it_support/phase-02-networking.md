# Phase 2: Networking Fundamentals (3 weeks)

Goal: understand how data moves between devices and how to find where a connection breaks.

---

## 2.1 What is Networking? Types
**What:** Connecting devices so they can share data and resources.
| Type | Area | Example |
|---|---|---|
| LAN | One building | Office network |
| WLAN | Wireless LAN | Office Wi-Fi |
| MAN | A city | Campus or city fiber |
| WAN | Countries/world | The internet |

**Devices:** Switch (connects devices inside a LAN), Router (connects different networks), Access Point (Wi-Fi), Firewall (filters traffic), Modem (connects to ISP).

## 2.2 OSI Model (7 Layers)
Memory trick: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way (Physical to Application).

| # | Layer | Job | Examples | Troubleshoot with |
|---|---|---|---|---|
| 7 | Application | User-facing protocols | HTTP, DNS, SMTP | browser, curl |
| 6 | Presentation | Encryption/format | TLS, JPEG | certificates |
| 5 | Session | Open/close sessions | NetBIOS, RPC | session errors |
| 4 | Transport | Ports, reliability | TCP, UDP | telnet, ss, netstat |
| 3 | Network | IP, routing | IP, ICMP | ping, tracert |
| 2 | Data Link | MAC, switching | Ethernet, ARP | arp, switch ports |
| 1 | Physical | Cables, signals | cable, Wi-Fi | check cable/LED |

**Method:** Troubleshoot bottom-up: cable, then IP, then DNS, then port, then application.
**Interview Q:** Explain OSI. *It is a 7-layer model describing how data travels from one device to another, and I use it to locate which layer a problem is on.*

## 2.3 TCP/IP Model
4 layers: Application (OSI 5-7), Transport (4), Internet (3), Network Access (1-2). Real networks use TCP/IP; OSI is for learning.

## 2.4 IP Addressing
**IPv4:** 32-bit, e.g. `192.168.1.10`. **IPv6:** 128-bit, e.g. `2001:db8::1`.
**Private ranges:** `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Anything else is public.
**APIPA:** `169.254.x.x` means the PC could not get an IP from DHCP.
**Static vs Dynamic:** Static is set manually (servers, printers). Dynamic is given by DHCP (user PCs).
**Commands:** `ipconfig /all`, `ip a`, `ip addr show`.
**Interview Q:** IP starts with 169.254. Why? *The device did not get an address from DHCP. I check cable/Wi-Fi, the DHCP server, then run `ipconfig /release` and `/renew`.*

## 2.5 Subnetting and CIDR
**Subnet mask** splits an IP into network and host. `/24` = `255.255.255.0`.
**Formula:** Hosts = 2^(host bits) - 2.

| CIDR | Mask | Usable hosts |
|---|---|---|
| /24 | 255.255.255.0 | 254 |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |
| /28 | 255.255.255.240 | 14 |
| /30 | 255.255.255.252 | 2 |

**Worked example:** `192.168.1.77/26`. Block size = 64. Networks: .0, .64, .128, .192. 77 is in the `.64` block. Network `192.168.1.64`, first host `.65`, last host `.126`, broadcast `.127`.
**Why important:** Two PCs in different subnets cannot talk without a router. Wrong mask = "can ping some, not others".
**Practice:** Solve 10 problems (network, broadcast, host range, hosts count).

## 2.6 MAC Address and ARP
- **MAC:** 48-bit hardware address, e.g. `A4-5E-60-C2-11-9B`. Works inside the LAN (Layer 2).
- **ARP:** Maps IP to MAC. `arp -a` shows the table.
- **Problem:** Duplicate IP conflict. Two devices share one IP; fix by assigning unique IP or using DHCP reservation.

## 2.7 DNS
**What:** Translates names (`google.com`) to IPs.
**Flow:** Browser cache, OS cache, DNS server (recursive), root, TLD, authoritative server.
**Records:** A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (name server), PTR (reverse), TXT.
**Commands:** `nslookup google.com`, `dig google.com`, `dig +short MX gmail.com`, `ipconfig /flushdns`, `ipconfig /displaydns`.
**Problem:** "Can ping 8.8.8.8 but not google.com" = DNS problem. Fix: check DNS server in `ipconfig /all`, set 8.8.8.8 temporarily, flush cache.
**Interview Q:** Website not opening but ping to IP works? *It is DNS. I test `nslookup`, check the configured DNS server, flush cache, and try another DNS server.*

## 2.8 DHCP
**What:** Automatically assigns IP, mask, gateway, DNS.
**DORA:** Discover, Offer, Request, Acknowledge.
**Commands:** `ipconfig /release`, `ipconfig /renew`; Linux `sudo dhclient -r && sudo dhclient`.
**Problems:** Pool exhausted, rogue DHCP server, APIPA addresses.

## 2.9 NAT
Translates private IPs to a public IP so many devices share one internet address. Types: Static, Dynamic, PAT (many to one using ports; your home router).

## 2.10 ICMP and Ping
ICMP carries diagnostics. `ping` tests reachability and latency; `tracert` (Windows) / `traceroute` (Linux) shows each hop.
**Reading ping:** "Reply" = OK; "Request timed out" = blocked or down; "Destination host unreachable" = no route; "TTL expired" = routing loop.

## 2.11 TCP vs UDP

| TCP | UDP |
|---|---|
| Reliable, connection-based (3-way handshake: SYN, SYN-ACK, ACK) | Fast, no guarantee |
| Web, email, file transfer | Video calls, DNS, streaming |
**Common ports:** 20/21 FTP, 22 SSH/SFTP, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 3389 RDP, 445 SMB, 3306 MySQL.

## 2.12 HTTP vs HTTPS, FTP, SFTP, SSH
- **HTTP** 80 plain text; **HTTPS** 443 encrypted with TLS certificates.
- **FTP** unencrypted file transfer; **SFTP** file transfer over SSH (secure).
- **SSH:** secure remote command line. `ssh user@192.168.1.10`.
- **Test a port:** `curl -I https://example.com`, `Test-NetConnection host -Port 443` (PowerShell), `nc -zv host 22` (Linux).

## 2.13 VPN
Encrypted tunnel over the internet to reach the company network. Types: Remote-access (employee) and Site-to-site (office to office).
**Common problems:** Wrong credentials or MFA, blocked ports (UDP 500/4500, 1194, TCP 443), expired certificate, DNS not resolving internal names, client outdated.

## 2.14 VLAN
Logical separation of one switch into multiple networks (e.g., VLAN 10 Staff, VLAN 20 Guests). Improves security and reduces broadcast. Devices in different VLANs need a router/L3 switch.

## 2.15 Routing and Switching
- **Switch (L2):** forwards by MAC address using a MAC table.
- **Router (L3):** forwards between networks using routing tables; **default gateway** is the router IP a PC uses to leave its subnet.
- **Commands:** `route print`, `ip route`, `tracert`.
- **Problem:** No default gateway = can reach local devices only.

## 2.16 Firewalls, Ports, Proxy
- **Firewall:** allows/blocks traffic by IP, port, protocol. Windows Defender Firewall, `ufw`, corporate firewalls.
- **Proxy:** sits between users and the internet; filters, caches, logs.
- **Problem:** Site blocked by proxy; app fails because a port is closed. Test with `Test-NetConnection`.

## 2.17 Wi-Fi Troubleshooting
Checklist: Wi-Fi on? Correct SSID and password? Signal strength? 2.4 GHz (longer range) vs 5 GHz (faster)? IP assigned? Channel congestion? Driver updated? Forget network and reconnect. Command: `netsh wlan show interfaces`.

---

## Tools Guide
| Tool | Use |
|---|---|
| `ipconfig /all` | IP, mask, gateway, DNS, MAC |
| `ping` | Reachability |
| `tracert` / `traceroute` | Path and where it stops |
| `nslookup` / `dig` | DNS |
| `netstat -ano` / `ss -tulpn` | Open ports and connections |
| `arp -a` | IP to MAC table |
| `curl` | Web requests |
| `telnet host port` | Port test |
| Wireshark | Packet capture |
| Packet Tracer | Network simulation |

## Standard "No Internet" Troubleshooting Flow
1. Other devices working? (isolate user vs network)
2. Cable/Wi-Fi connected?
3. `ipconfig /all`: valid IP? If 169.254, DHCP issue.
4. `ping 127.0.0.1` (TCP/IP stack OK)
5. `ping <default gateway>` (LAN OK)
6. `ping 8.8.8.8` (internet OK)
7. `ping google.com` (DNS OK)
8. Check proxy/firewall/VPN. Restart router if needed.
9. Document findings; escalate to network team if gateway/ISP is down.

## Practical Labs
1. In Packet Tracer: build 1 router, 1 switch, 3 PCs; assign IPs `192.168.1.0/24`; test ping.
2. Add a second subnet and a second router/L3 link; fix ping failures.
3. Configure DHCP on the router and confirm PCs get IPs.
4. Break DNS on purpose (wrong DNS IP) and diagnose with `nslookup`.
5. In Wireshark capture: a ping (ICMP), a DNS query, a TCP handshake, an HTTP request. Filters: `icmp`, `dns`, `tcp.flags.syn==1`, `http`.
6. Solve 10 subnetting problems by hand.
7. Use `tracert google.com` and explain every hop.

## Assignment
- Subnetting worksheet (10 problems) with working shown.
- Wireshark screenshots of ICMP, DNS, and TCP handshake with explanations.
- Written 9-step "no internet" runbook in your own words.

## Completion Checklist
- [ ] Recite 7 OSI layers and their jobs
- [ ] Subnet a /24 into /26s without a calculator
- [ ] Explain DNS, DHCP (DORA), NAT, ARP
- [ ] Use all tools in the table
- [ ] Built a LAN in Packet Tracer
- [ ] Captured and read Wireshark traffic
- [ ] Diagnosed DNS and DHCP failures
