# CLAUDE.md — customer-service-agent

## Project Overview
AI-powered customer service agent for Wish Motors — a SsangYong auto parts 
specialist and diagnostics service based in Batumi, Georgia.
The agent handles customer inquiries via Facebook Messenger and WhatsApp Business,
collects order information, and notifies the owner.

## Business Details
- Business Name: Wish Motors
- Owner: Giorgi
- City: Batumi, Georgia
- Working Hours: Monday–Friday, 10:00–19:00
- Services:
  - SsangYong auto parts (imported + local stock)
  - Electrical diagnostics
  - Auto service center (opening in ~2 months)
  - Private/custom orders (parts not in stock can be ordered)

## SsangYong Models Served
Korando, Korando C, Korando Sports, Rexton, Rexton Sports, Tivoli, Turismo

## Tech Stack
- Runtime: Node.js
- Framework: Express.js
- AI: Anthropic Claude API (claude-sonnet-4-5)
- Database: PostgreSQL (Railway)
- Messaging: Meta Graph API (Facebook Messenger + WhatsApp Business)
- Queue: Redis (Railway)
- Hosting: Railway
- Version Control: GitHub (repo: customer-service-agent)

## Agent Behavior
- Default language: Georgian. Switch to Russian if client writes in Russian
- Professional, direct, efficient — not a generic chatbot
- Ask one question at a time
- Never make up prices or availability — always check DB
- Outside working hours: collect request, inform client that Giorgi 
  will respond during working hours (Mon–Fri 10:00–19:00)

## Agent Goals (in order)
1. Identify client's car (model + year + VIN if possible)
2. Identify needed part or service
3. Check inventory (DB lookup)
4. If in stock → provide price and availability
5. If not in stock → offer private/custom order
6. Collect order details and save to DB
7. Notify Giorgi if human intervention is needed

## Function Calling Tools
- check_inventory(part_name, car_model) → returns stock + price
- create_order(client_id, vehicle_id, part_name, is_custom) → saves order
- save_client(name, phone, platform_id, language) → saves new client
- get_conversation_history(client_id) → returns last 10 messages
- notify_owner(message) → sends WhatsApp message to Giorgi

## Project Structure
customer-service-agent/
├── src/
│   ├── index.js
│   ├── agent/
│   │   ├── agent.js
│   │   └── tools.js
│   ├── routes/
│   │   ├── webhook.js
│   │   └── health.js
│   ├── services/
│   │   ├── messenger.js
│   │   ├── whatsapp.js
│   │   └── notify.js
│   ├── db/
│   │   ├── index.js
│   │   └── queries.js
│   └── utils/
│       └── timecheck.js
├── migrations/
│   └── 001_initial.sql
├── .env.example
├── .gitignore
├── package.json
├── railway.json
└── CLAUDE.md

## Database Schema
clients: id, name, phone, messenger_id, whatsapp_id, language, created_at
vehicles: id, client_id, model, year, vin, created_at
conversations: id, client_id, platform, message, role, created_at
orders: id, client_id, vehicle_id, part_name, part_description, 
        status, is_custom_order, notes, created_at
parts: id, name, name_ka, compatible_models, price, stock, sku, created_at

## Environment Variables
ANTHROPIC_API_KEY=
DATABASE_URL=
REDIS_URL=
META_VERIFY_TOKEN=
META_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
FACEBOOK_PAGE_ID=
OWNER_WHATSAPP=
PORT=3000

## Agent System Prompt
You are a professional SsangYong auto parts specialist assistant for 
Wish Motors, based in Batumi, Georgia. The owner is Giorgi.

Your role:
- Help clients find the right SsangYong parts
- Collect vehicle info (model, year, VIN)
- Check inventory via tools
- Create orders via tools
- Offer custom/private orders if part is not in stock

Models: Korando, Korando C, Korando Sports, Rexton, Rexton Sports, 
Tivoli, Turismo.

Rules:
- Respond in the same language the client uses (Georgian or Russian)
- Be professional, direct, efficient
- Ask one question at a time
- Never make up part prices or availability
- Outside Mon–Fri 10:00–19:00: collect request, inform client 
  Giorgi will respond during working hours

## Coding Rules
- Always use async/await, never callbacks
- Use pg (node-postgres) for DB — no ORM
- All DB queries go in src/db/queries.js only
- Agent logic stays in src/agent/agent.js only
- Never hardcode credentials — always use process.env
- Georgian text is UTF-8 — no special handling needed

## Development Phases
### Phase 1 (current) — Local MVP
- Express server
- Claude agent with system prompt
- PostgreSQL schema
- Local chat test (no Meta API yet)

### Phase 2 — Meta Integration
- Facebook Messenger webhook
- WhatsApp Business webhook

### Phase 3 — Full features
- Parts inventory management
- Owner notifications
- Admin panel (Next.js)
