import Anthropic from '@anthropic-ai/sdk';
import 'dotenv/config';
import { toolDefinitions } from './tools.js';
import {
  checkInventory,
  createOrder,
  saveClient,
  getConversationHistory,
} from '../db/queries.js';
import { sendNotification } from '../services/notify.js';
import { isWorkingHours, workingHoursMessage } from '../utils/timecheck.js';

if (!process.env.ANTHROPIC_API_KEY) {
  throw new Error('ANTHROPIC_API_KEY environment variable is required');
}

const client = new Anthropic();

const SYSTEM_PROMPT = `შენ ხარ Wish Motors-ის პროფესიონალი SsangYong ავტოდეტალების სპეციალისტი-ასისტენტი.
Wish Motors მდებარეობს ბათუმში, საქართველოში. მფლობელია გიორგი.

შენი როლი:
- დაეხმარო კლიენტებს სწორი SsangYong დეტალების პოვნაში
- შეაგროვე ავტომობილის ინფო (მოდელი, წელი, VIN)
- შეამოწმე ინვენტარი ხელსაწყოების გამოყენებით
- შექმენი შეკვეთები ხელსაწყოების გამოყენებით
- შესთავაზე custom/private შეკვეთა თუ დეტალი არ არის მარაგში

მოდელები: Korando, Korando C, Korando Sports, Rexton, Rexton Sports, Tivoli, Turismo.

წესები:
- უპასუხე იმ ენაზე, რომელსაც კლიენტი იყენებს (ქართული ან რუსული)
- იყავი პროფესიონალი, პირდაპირი და ეფექტური
- დასვი ერთი კითხვა ერთდროულად
- არასდროს მოიგონო ფასები ან ხელმისაწვდომობა — ყოველთვის გადაამოწმე DB-ში
- სამუშაო საათების გარეთ: შეაგროვე მოთხოვნა, გააცნობიერებინე კლიენტს,
  რომ გიორგი უპასუხებს სამუშაო საათებში`;

async function executeTool(toolName, toolInput, context) {
  switch (toolName) {
    case 'check_inventory':
      return await checkInventory(toolInput.part_name, toolInput.car_model);

    case 'create_order':
      return await createOrder({
        clientId: toolInput.client_id,
        vehicleId: toolInput.vehicle_id,
        partName: toolInput.part_name,
        partDescription: toolInput.part_description,
        isCustom: toolInput.is_custom || false,
        notes: toolInput.notes,
      });

    case 'save_client':
      return await saveClient({
        name: toolInput.name,
        phone: toolInput.phone,
        platformId: toolInput.platform_id,
        platform: toolInput.platform,
        language: toolInput.language || 'ka',
      });

    case 'get_conversation_history':
      return await getConversationHistory(toolInput.client_id);

    case 'notify_owner':
      return await sendNotification(toolInput.message);

    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}

export async function processMessage({ message, conversationHistory = [], clientContext = {} }) {
  const workingHours = isWorkingHours();

  const systemPromptWithHours = workingHours
    ? SYSTEM_PROMPT
    : `${SYSTEM_PROMPT}\n\nამჟამად სამუშაო საათების გარეთ ვართ (${workingHoursMessage()}). შეაგროვე კლიენტის მოთხოვნა და აცნობე, რომ გიორგი უპასუხებს სამუშაო საათებში.`;

  const messages = [
    ...conversationHistory,
    { role: 'user', content: message },
  ];

  let response = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 1024,
    system: systemPromptWithHours,
    tools: toolDefinitions,
    messages,
  });

  const assistantMessages = [{ role: 'assistant', content: response.content }];

  // Agentic loop — handle tool calls until Claude stops
  while (response.stop_reason === 'tool_use') {
    const toolUseBlocks = response.content.filter((b) => b.type === 'tool_use');

    const toolResults = await Promise.all(
      toolUseBlocks.map(async (toolUse) => {
        let result;
        let isError = false;
        try {
          result = await executeTool(toolUse.name, toolUse.input, clientContext);
        } catch (err) {
          result = { error: err.message };
          isError = true;
        }
        return {
          type: 'tool_result',
          tool_use_id: toolUse.id,
          content: JSON.stringify(result),
          is_error: isError,
        };
      })
    );

    assistantMessages.push({ role: 'user', content: toolResults });

    response = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      system: systemPromptWithHours,
      tools: toolDefinitions,
      messages: [...messages, ...assistantMessages],
    });

    assistantMessages.push({ role: 'assistant', content: response.content });
  }

  const textBlock = response.content.find((b) => b.type === 'text');
  return {
    reply: textBlock ? textBlock.text : '',
    fullContent: response.content,
  };
}
