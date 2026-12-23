# www hostname TLS fix (audit T15), server runbook

**Status:** diagnosed 7 December 2026 from outside the server. **Not applied**: the fix is on the production nginx host, which is not in this repository, and needs authorization to change.

**Re-checked 23 December 2026: still broken, same cause.**

| Check | Result |
|---|---|
| Certificate for `www.clickmastersblockchaintechnologies.com` | CN `clickmastersartificialintelligencecompany.com` (wrong site), valid to 8 Mar 2027 |
| Certificate for the apex | CN apex, SANs **apex + www**, valid to 9 Mar 2027 (renewed since 7 Dec) |
| `http://www…/` | 301 to `https://www…/`, which then fails the TLS handshake |
| Apex HSTS | `max-age=63072000; includeSubDomains; preload` |

Both certificates have renewed since 7 December, but nginx still has no `server_name` for www. Steps 1–5 below still apply unchanged.

## What is wrong

| Check | Apex `clickmastersblockchaintechnologies.com` | `www.clickmastersblockchaintechnologies.com` |
|---|---|---|
| DNS | A `209.145.61.86` | CNAME to the apex, same IP |
| Certificate served on 443 | CN `clickmastersblockchaintechnologies.com`, SANs **apex + www**, Let's Encrypt, valid to 8 Jan 2027 | CN **`clickmastersartificialintelligencecompany.com`** (SAN: that name only), valid to 6 Jan 2027 |
| Verified TLS handshake | OK (TLS 1.3) | **Fails: hostname mismatch** |
| `http://` | 301 to `https://` apex | 301 to `https://www…` (then fails TLS) |

**Cause:** nginx configuration, not DNS and not the certificate. The blockchain certificate already covers www, but no `listen 443` server block on this host has `www.clickmastersblockchaintechnologies.com` in its `server_name`. nginx therefore answers www requests with its default HTTPS server, which is the AI company site's block, and presents that site's certificate.

**Why it is urgent:** the apex sends `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`. Any browser that has visited the apex will refuse the broken www certificate with no "continue anyway" option.

## Fix

Nothing in DNS or the certificate needs to change. On the server:

1. Find the blockchain site's blocks and the current default server:

   ```bash
   sudo grep -rn "clickmastersblockchaintechnologies\|default_server" /etc/nginx/sites-enabled/ /etc/nginx/conf.d/
   sudo nginx -T | grep -n "server_name\|listen\|ssl_certificate "
   ```

2. Add a dedicated HTTPS server for www that uses the **existing** blockchain certificate and redirects to the apex in one hop (use the exact `ssl_certificate` paths from the apex block; Certbot's default paths are shown):

   ```nginx
   server {
       listen 443 ssl;
       listen [::]:443 ssl;
       http2 on;
       server_name www.clickmastersblockchaintechnologies.com;

       ssl_certificate     /etc/letsencrypt/live/clickmastersblockchaintechnologies.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/clickmastersblockchaintechnologies.com/privkey.pem;
       include /etc/letsencrypt/options-ssl-nginx.conf;
       ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

       add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
       return 301 https://clickmastersblockchaintechnologies.com$request_uri;
   }
   ```

3. Make plain-HTTP www go straight to the HTTPS apex (one hop instead of two). In the port-80 block that serves this domain:

   ```nginx
   server {
       listen 80;
       listen [::]:80;
       server_name clickmastersblockchaintechnologies.com www.clickmastersblockchaintechnologies.com;
       location /.well-known/acme-challenge/ { root /var/www/html; }   # keep whatever renewal uses today
       location / { return 301 https://clickmastersblockchaintechnologies.com$request_uri; }
   }
   ```

4. Test and reload (reload keeps existing connections; no downtime):

   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

5. Renewal: the certificate already lists www, so `certbot renew` keeps covering it. Confirm with `sudo certbot certificates` that both names are on the `clickmastersblockchaintechnologies.com` lineage.

The app also redirects www to the apex (`middleware.ts`), as a fallback for requests that reach it with a www Host header.

## Verify after the change

```bash
# Certificate presented for www must be the blockchain one, with both SANs
openssl s_client -connect www.clickmastersblockchaintechnologies.com:443 \
  -servername www.clickmastersblockchaintechnologies.com </dev/null 2>/dev/null \
  | openssl x509 -noout -subject -ext subjectAltName -enddate

curl -sI https://www.clickmastersblockchaintechnologies.com/some/path?x=1   # 301 -> https://clickmastersblockchaintechnologies.com/some/path?x=1
curl -sI http://www.clickmastersblockchaintechnologies.com/                 # 301 -> https://clickmastersblockchaintechnologies.com/
curl -sI http://clickmastersblockchaintechnologies.com/                     # 301 -> https://clickmastersblockchaintechnologies.com/
curl -sI https://clickmastersblockchaintechnologies.com/                    # 200, HSTS header present
```

Also check the other sites on this host still present their own certificates afterwards (a new `server` block can change nothing for them, but confirm):

```bash
for h in clickmastersartificialintelligencecompany.com; do
  echo | openssl s_client -connect $h:443 -servername $h 2>/dev/null | openssl x509 -noout -subject
done
```
