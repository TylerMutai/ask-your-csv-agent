import {AgentInputItem, run} from "@openai/agents";
import mainAgent from "@/agents/mainAgent";

export async function POST(req: Request) {
  try {
    const {csvData, messages} = await req.json();

    const conversationMessages: AgentInputItem[] = messages.map((msg: { role: string; content: string }) => ({
      role: msg.role,
      content: [{type: msg.role === 'assistant' ? 'output_text' : 'input_text', text: msg.content}],
    }));

    conversationMessages.splice(0, 0, {
      role: 'user',
      content: [
        {
          type: 'input_text',
          text: `CSV data you should refer from: \'\'\'${csvData}\'\'\``,
        },
      ],
    });

    const result = await run(mainAgent, conversationMessages, {
      context: csvData,
    });
    console.log(result.finalOutput);


    return Response.json({response: result.finalOutput});
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({error: "Failed to process request"}, {status: 500});
  }
}
