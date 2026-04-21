# Security Rules

## Secrets
- NEVER put API keys, passwords, or tokens in code
- Always use environment variables: process.env.X or os.environ["X"]
- .env files must NEVER be committed to git
- .env.example with placeholder values is OK

## Input Validation
- Validate ALL user inputs at system boundaries
- Use schema validation (Zod for TS, Pydantic for Python)
- Sanitize before rendering to prevent XSS
- Use parameterized queries — never concatenate SQL

## OWASP Top 10 (auto-enforced)
- A01 Broken Access Control: check ownership on every resource request
- A02 Cryptographic Failures: bcrypt for passwords (cost 12+), HTTPS only
- A03 Injection: parameterized queries always, never eval() with user input
- A04 Insecure Design: rate limit auth endpoints (5/min), account lockout
- A05 Security Misconfiguration: remove debug endpoints in production
- A07 Auth Failures: sessions expire, tokens invalidated on logout
- A10 SSRF: validate URLs, block internal IP ranges

## Security Headers (mandatory)
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- Strict-Transport-Security: max-age=31536000; includeSubDomains
- Content-Security-Policy: default-src 'self'

## Dependencies
- Run audit after every install: npm audit / pip audit
- Never add packages with known critical vulnerabilities
- Pin versions in production

## Incident Response
If a security issue is detected:
1. STOP current task
2. Alert user in plain Georgian
3. Explain the risk simply
4. Provide fix steps
5. Do NOT proceed until acknowledged
