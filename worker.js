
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

    return Response.json({
      error: "Metoden stöds inte ännu."
    }, {
      status: 405,
      headers: corsHeaders
    });
  }
};
