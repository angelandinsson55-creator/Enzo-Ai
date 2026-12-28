
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "https://angelandinsson55-creator.github.io",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders
      });
    }

    if (request.method === "GET") {
      return Response.json({
        name: "Enzo",
        status: "online",
        message: "Enzos backend fungerar."
      }, { headers: corsHeaders });
    }

    if (request.method === "POST") {
      try {
        const body = await request.json();
        const userMessage = body.message;

        if (!userMessage || typeof userMessage !== "string") {
          return Response.json({
            error: "Meddelandet saknas."
          }, { status: 400, headers: corsHeaders });
        }

        return Response.json({
          name: "Enzo",
          status: "received",
          message: "Jag har tagit emot ditt meddelande: " + userMessage
        }, { headers: corsHeaders });

      } catch {
        return Response.json({
          error: "Kunde inte läsa meddelandet."
        }, { status: 400, headers: corsHeaders });
      }
    }

    return Response.json({
      error: "Metoden stöds inte."
    }, { status: 405, headers: corsHeaders });
  }
};
