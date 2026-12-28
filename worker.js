
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "https://angelandinsson55-creator.github.io",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    const json = (data, status = 200) =>
      Response.json(data, {
        status,
        headers: corsHeaders
      });

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method === "GET") {
      return json({
        name: "Enzo",
        status: "online",
        message: "Enzos backend fungerar."
      });
    }

    if (request.method !== "POST") {
      return json({ error: "Metoden stöds inte." }, 405);
    }

    try {
      const body = await request.json();

      let conversation = [];

      if (Array.isArray(body.messages)) {
        conversation = body.messages
          .filter(
            item =>
              item &&
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string"
          )
          .slice(-20)
          .map(item => ({
            role: item.role,
            content: item.content.slice(0, 4000)
          }));
      } else if (
        typeof body.message === "string" &&
        body.message.trim()
      ) {
        conversation = [
          {
            role: "user",
            content: body.message.trim()
          }
        ];
      }

      if (
        conversation.length === 0 ||
        conversation[conversation.length - 1].role !== "user"
      ) {
        return json({
          error: "Ett giltigt meddelande saknas."
        }, 400);
      }

      const totalLength = conversation.reduce(
        (total, item) => total + item.content.length,
        0
      );

      if (totalLength > 12000) {
        return json({
          error: "Konversationen är för lång."
        }, 400);
      }

      const result = await env.AI.run(
        "@cf/google/gemma-4-26b-a4b-it",
        {
          messages: [
            {
              role: "system",
              content:
                "Du är Enzo, en självständig AI-assistent. " +
                "Du svarar på svenska om användaren inte ber om annat. " +
                "Du är tydlig, hjälpsam, naturlig och ärlig. " +
                "Använd tidigare meddelanden i konversationen för att " +
                "förstå sammanhanget. Hitta aldrig på fakta eller " +
                "påstå att du utfört något som du inte har gjort."
            },
            ...conversation
          ],
          chat_template_kwargs: {
            enable_thinking: false
          }
        }
      );

      const answer =
        result.response ||
        result.choices?.[0]?.message?.content;

      if (!answer) {
        return json({
          name: "Enzo",
          status: "error",
          error: "AI-modellen returnerade inget läsbart svar."
        }, 502);
      }

      return json({
        name: "Enzo",
        status: "success",
        message: answer
      });

    } catch (error) {
      console.error("Enzo AI-fel:", error);

      return json({
        name: "Enzo",
        status: "error",
        error: String(error?.message || error)
      }, 500);
    }
  }
};
