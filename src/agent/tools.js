export const toolDefinitions = [
  {
    name: 'check_inventory',
    description: 'Check if a part is available in stock. Returns list of matching parts with price and stock count.',
    input_schema: {
      type: 'object',
      properties: {
        part_name: {
          type: 'string',
          description: 'Name of the part in any language (Georgian, Russian, or English)',
        },
        car_model: {
          type: 'string',
          description: 'SsangYong model name, e.g. "Korando", "Rexton", "Tivoli"',
        },
      },
      required: ['part_name'],
    },
  },
  {
    name: 'create_order',
    description: 'Save a new parts order to the database.',
    input_schema: {
      type: 'object',
      properties: {
        client_id: {
          type: 'integer',
          description: 'Database ID of the client',
        },
        vehicle_id: {
          type: 'integer',
          description: 'Database ID of the vehicle (optional)',
        },
        part_name: {
          type: 'string',
          description: 'Name of the part being ordered',
        },
        part_description: {
          type: 'string',
          description: 'Additional description or notes about the part',
        },
        is_custom: {
          type: 'boolean',
          description: 'True if this is a custom/private order (part not in stock)',
        },
        notes: {
          type: 'string',
          description: 'Any additional notes for Giorgi',
        },
      },
      required: ['client_id', 'part_name'],
    },
  },
  {
    name: 'save_client',
    description: 'Save a new client or update an existing one in the database.',
    input_schema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: "Client's name",
        },
        phone: {
          type: 'string',
          description: "Client's phone number",
        },
        platform_id: {
          type: 'string',
          description: 'Messenger or WhatsApp user ID',
        },
        platform: {
          type: 'string',
          enum: ['messenger', 'whatsapp', 'test'],
          description: 'Platform the client is messaging from',
        },
        language: {
          type: 'string',
          enum: ['ka', 'ru'],
          description: 'Language the client uses: ka=Georgian, ru=Russian',
        },
      },
      required: ['platform_id', 'platform'],
    },
  },
  {
    name: 'get_conversation_history',
    description: 'Retrieve the last 10 messages for a client.',
    input_schema: {
      type: 'object',
      properties: {
        client_id: {
          type: 'integer',
          description: 'Database ID of the client',
        },
      },
      required: ['client_id'],
    },
  },
  {
    name: 'notify_owner',
    description: "Send a notification message to Giorgi (the owner) via WhatsApp. Use when human intervention is needed.",
    input_schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: 'Notification message to send to Giorgi in Georgian or Russian',
        },
      },
      required: ['message'],
    },
  },
];
