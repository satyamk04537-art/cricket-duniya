export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders
      });
    }

    const url = new URL(request.url);

    if (url.pathname !== "/api/current-matches") {
      return new Response("Not Found", {
        status: 404
      });
    }

    if (!env.CRICKET_API_KEY) {
      return new Response(
        JSON.stringify({ error: "API key not configured" }),
        { status: 500, headers: corsHeaders }
      );
    }

    try {
      const apiUrl = new URL(
        "https://api.cricapi.com/v1/currentMatches"
      );

      apiUrl.searchParams.set("apikey", env.CRICKET_API_KEY);
      apiUrl.searchParams.set("offset", "0");

      const response = await fetch(apiUrl.toString());
      const data = await response.json();

      // API response mein key wapas aa sakti hai, browser ko mat bhejo
      delete data.apikey;

      return new Response(JSON.stringify(data), {
        status: response.ok ? 200 : response.status,
        headers: corsHeaders
      });
    } catch (error) {
      return new Response(
        JSON.stringify({ error: "Unable to fetch cricket scores" }),
        { status: 502, headers: corsHeaders }
      );
    }
  }
};
