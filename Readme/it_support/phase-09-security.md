# Phase 9: Security and Troubleshooting (2 weeks)

Goal: recognize common threats, secure endpoints and accounts, and respond correctly to incidents.

> Practice only on your own lab machines and accounts. Never test attacks on systems you do not own.

---

## 9.1 IT Security Fundamentals
**CIA Triad**
- **Confidentiality:** only authorized people see data (encryption, access control).
- **Integrity:** data is not altered improperly (hashes, permissions).
- **Availability:** systems are accessible when needed (backups, redundancy).
**Defense in depth:** multiple layers: policies, physical security, network (firewall), endpoint (antivirus), identity (MFA), data (encryption), and monitoring.
**Principle of least privilege:** give only the access needed.
**Common threats:** phishing, malware/ransomware, weak passwords, unpatched systems, insider mistakes, open ports/public buckets.

## 9.2 Authentication vs Authorization
- **Authentication:** proving who you are (password, MFA, certificate).
- **Authorization:** what you are allowed to do (permissions, roles).
- **Accounting/Auditing:** logging what you did.
Example: you log in with a password and a phone code (authentication); the system lets you read but not delete files (authorization).

## 9.3 MFA (Multi-Factor Authentication)
Factors: **something you know** (password), **have** (phone/token/security key), **are** (fingerprint/face).
Methods strongest to weakest: hardware key (FIDO2) > authenticator app > SMS (can be SIM-swapped).
**Support tasks:** register a new phone, reset MFA (**verify identity first**), explain "MFA fatigue" (never approve unexpected prompts), and backup codes.
**Configure:** Microsoft 365/Entra: Security info page or Conditional Access; Google: 2-Step Verification; AWS: root and IAM MFA.

## 9.4 Password Security
- Use long passphrases (14+ characters), unique per site, and a **password manager**.
- Policies: length over frequent rotation, block common/breached passwords, lockout after repeated failures.
- Never share passwords, send them by email/chat, or write them in tickets.
- Check breach exposure at haveibeenpwned.com.
- Store passwords as **salted hashes**, never plain text.

## 9.5 Endpoint Security
- Keep OS and apps patched; enable **Windows Security/Defender** (or the company EDR); enable **BitLocker** (encrypt disks), **firewall**, **screen lock**, and limit admin rights.
- Disable unused services and USB auto-run; use standard user accounts for daily work.
- **EDR** (e.g., CrowdStrike, Defender for Endpoint) gives detection and response beyond old antivirus.
- Lost or stolen laptop: report immediately, remote lock/wipe (Intune), disable accounts, and check BitLocker recovery key availability.

## 9.6 Antivirus and Malware
**Types:** virus, worm, trojan, ransomware (encrypts files for payment), spyware/keylogger, adware, rootkit, botnet.
**Signs of infection:** sudden slowness, pop-ups, new toolbars, unknown programs, browser redirects, disabled antivirus, files renamed/encrypted, unusual network traffic.
**Response steps**
1. **Isolate:** disconnect from the network (unplug/disable Wi-Fi). Do **not** power off if asked to preserve evidence.
2. Report/open a security ticket; notify the security team.
3. Scan with Windows Defender offline scan / approved AV; run Malwarebytes if allowed.
4. Reset passwords from a **clean** device; check MFA and email rules.
5. If ransomware or serious: escalate, do not pay or negotiate, and restore from clean backups.
6. Reimage if the machine cannot be trusted.
7. Document and find the cause.

## 9.7 Firewall Troubleshooting
- Remember: allow/deny by source, destination, port, protocol; stateful firewalls allow return traffic.
- Symptoms: ping works but the app fails (port blocked); works internally but not externally (NAT/port forward); works from some IPs only.
- Test: `Test-NetConnection server -Port 443`, `telnet`, `nc -zv`, `curl -v`. Check Windows Firewall rules (`wf.msc`), `ufw status`, cloud security groups, and the corporate firewall (request a rule through change management with source, destination, port, and business reason).
- Do not leave the firewall disabled after testing.

## 9.8 Phishing Awareness
**Red flags:** urgent/threatening tone, sender address slightly wrong, generic greeting, unexpected attachment, mismatched link (hover to preview), requests for credentials/payment/gift cards, poor grammar.
**If a user clicked:** isolate the device, reset password and revoke sessions, check MFA and inbox rules, scan, notify security, and search mail logs for other recipients.
**If a user reported a phish:** thank them, don't forward the email broadly, use the "Report phishing" button, and security can purge from mailboxes.
Related: **SPF, DKIM, DMARC** help verify email senders.

## 9.9 Data Protection
- Classify data (public, internal, confidential).
- **Encryption at rest** (BitLocker, LUKS) and **in transit** (TLS, VPN).
- Access control through groups; audit access; **DLP** to stop sensitive data leaving.
- Handle personal data properly (privacy laws, e.g. GDPR or local rules); only authorized sharing; securely wipe retired drives.
- Don't store sensitive data on USB/personal cloud unless approved.

## 9.10 Backup Strategies
**3-2-1 rule**; full, incremental, differential backups; keep **offline/immutable** copies (protects against ransomware); encrypt backups; test restores regularly; define RPO/RTO.

## 9.11 Patch Management
Process: inventory, assess, test (pilot group), approve (change), deploy (WSUS/Intune/SCCM/apt unattended-upgrades), verify, report.
Prioritize **critical/actively exploited** vulnerabilities. Keep rollback plans. Unpatched software is one of the most common causes of breaches.

## 9.12 Vulnerability Fundamentals
- **Vulnerability:** weakness. **Threat:** what could exploit it. **Risk:** likelihood x impact. **Exploit:** the method used.
- **CVE:** public ID for a vulnerability (CVE-YYYY-NNNN); **CVSS** score rates severity (0-10).
- **Zero-day:** no patch yet. Scanners: Nessus, OpenVAS (use only with authorization).
- Typical fixes: patch, configuration change, remove unneeded services, restrict access, compensate with firewall/IPS.

## 9.13 Security Incident Handling
**Phases (NIST):** Preparation, Detection and Analysis, Containment, Eradication, Recovery, Lessons Learned.
**Support role:** notice and report quickly, preserve evidence (don't wipe or delete), follow the runbook, don't investigate alone or alert the suspect, write accurate notes with times, and escalate to the security team/SOC.
**Investigate suspicious login activity**
1. Collect: user, time, IP, location, device, app, result (Entra sign-in logs, Windows event 4624/4625, Linux `last`, `lastb`, `auth.log`).
2. Compare with normal behavior ("impossible travel", unknown country, many failures then success).
3. Contain: force sign-out/revoke sessions, reset password, enforce MFA, disable the account if compromised.
4. Check mailbox rules/forwarding, OAuth app consents, and recent changes.
5. Check other accounts from the same IP.
6. Escalate and document.
**Linux example:** `grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head`.

---

## Practical Labs
1. Enable BitLocker (or VeraCrypt) on a test VM disk/USB; save the recovery key safely.
2. Enable MFA on your email, GitHub, and cloud accounts with an authenticator app. Save backup codes.
3. Create a password policy in your AD lab (GPO); test failed lockout.
4. Run Windows Defender full and offline scans; test with the harmless **EICAR** test file (eicar.org) to see detection.
5. Analyze 10 sample phishing emails (e.g., from public phishing-awareness quizzes); list red flags.
6. Firewall drill: block port 80 on a Linux VM with `ufw`; diagnose with `curl` and `ss`; fix.
7. Failed-login analysis: generate failed SSH logins to your own lab VM; find the source IPs in `auth.log`.
8. Write an incident report for a pretend compromised account using the NIST phases.
9. Practice using haveibeenpwned for your own email; update weak passwords.

## Assignment
Write a one-page "Suspicious login investigation" runbook and a "Phishing click response" checklist.

## Completion Checklist
- [ ] Explain CIA triad and least privilege
- [ ] Explain authentication vs authorization and MFA types
- [ ] Respond correctly to malware and phishing
- [ ] Troubleshoot a firewall block
- [ ] Explain patching, CVE, and risk
- [ ] Follow incident handling phases and escalate properly
