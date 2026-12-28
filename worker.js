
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
      const userMessage = body.message;

      if (
        typeof userMessage !== "string" ||
        !userMessage.trim()
      ) {
        return json({ error: "Skriv ett meddelande." }, 400);
      }

      if (userMessage.length > 4000) {
        return json({ error: "Meddelandet är för långt." }, 400);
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
                "Var tydlig, hjälpsam, naturlig och ärlig. " +
                "Hitta aldrig på fakta eller påstå att du utfört något " +
                "som du inte har gjort."
            },
            {
              role: "user",
              content: userMessage.trim()
            }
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
        console.log("Oväntat AI-resultat:", JSON.stringify(result));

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
