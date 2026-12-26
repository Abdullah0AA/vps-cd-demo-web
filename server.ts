const VERSION = "0.3.0";

const server = Bun.serve({
  port: 8080,
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/health") {
      return new Response(`broken ${VERSION}`, { status: 500 });
    }
    return new Response(`<!doctype html><html><body><h1>demo-web ${VERSION}</h1></body></html>`, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
});

console.log(`demo-web ${VERSION} listening on http://localhost:${server.port}`);
