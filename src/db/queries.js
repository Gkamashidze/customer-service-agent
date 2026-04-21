import pool from './index.js';

export async function saveClient({ name, phone, platformId, platform, language = 'ka' }) {
  const messengerIdValue = platform === 'messenger' ? platformId : null;
  const whatsappIdValue  = platform === 'whatsapp'  ? platformId : null;

  const { rows } = await pool.query(
    `INSERT INTO clients (name, phone, messenger_id, whatsapp_id, language)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (messenger_id) DO UPDATE SET name = EXCLUDED.name
     RETURNING *`,
    [name, phone, messengerIdValue, whatsappIdValue, language]
  );
  return rows[0];
}

export async function getClientByPlatformId(platformId, platform) {
  const column = platform === 'messenger' ? 'messenger_id' : 'whatsapp_id';
  const { rows } = await pool.query(
    `SELECT * FROM clients WHERE ${column} = $1`,
    [platformId]
  );
  return rows[0] || null;
}

export async function saveVehicle({ clientId, model, year, vin }) {
  const { rows } = await pool.query(
    `INSERT INTO vehicles (client_id, model, year, vin)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [clientId, model, year || null, vin || null]
  );
  return rows[0];
}

export async function saveConversation({ clientId, platform, message, role }) {
  const { rows } = await pool.query(
    `INSERT INTO conversations (client_id, platform, message, role)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [clientId, platform, message, role]
  );
  return rows[0];
}

export async function getConversationHistory(clientId, limit = 10) {
  const { rows } = await pool.query(
    `SELECT role, message, created_at
     FROM conversations
     WHERE client_id = $1
     ORDER BY created_at DESC
     LIMIT $2`,
    [clientId, limit]
  );
  return rows.reverse();
}

export async function checkInventory(partName, carModel) {
  const { rows } = await pool.query(
    `SELECT id, name, name_ka, price, stock, sku, compatible_models
     FROM parts
     WHERE (LOWER(name) LIKE LOWER($1) OR LOWER(name_ka) LIKE LOWER($1))
       AND ($2::text IS NULL OR $2 = ANY(compatible_models))
     ORDER BY stock DESC
     LIMIT 5`,
    [`%${partName}%`, carModel || null]
  );
  return rows;
}

export async function createOrder({ clientId, vehicleId, partName, partDescription, isCustom, notes }) {
  const { rows } = await pool.query(
    `INSERT INTO orders (client_id, vehicle_id, part_name, part_description, is_custom_order, notes)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [clientId, vehicleId || null, partName, partDescription || null, isCustom || false, notes || null]
  );
  return rows[0];
}
