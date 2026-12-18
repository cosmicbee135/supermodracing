export default {
  async fetch(request: Request): Promise<Response> {
    return new Response("supermodracing — booting up", {
      headers: { "content-type": "text/plain" },
    });
  },
};
