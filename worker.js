// Cloudflare serves matching public/ assets before invoking this fallback.
const pages = "https://rxvncc.github.io";

export default {
  async fetch(request) {
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    const url = new URL(request.url);
    const repo = url.pathname.split("/")[1];
    if (!/^[a-z0-9_.-]{1,100}$/i.test(repo) || repo.startsWith(".")) {
      return new Response("Not found", { status: 404 });
    }

    const upstream = new URL(pages);
    upstream.pathname = url.pathname;
    upstream.search = url.search;
    const headers = new Headers();
    for (const key of [
      "If-None-Match",
      "If-Modified-Since",
      "Range",
      "If-Range",
    ]) {
      if (request.headers.has(key)) headers.set(key, request.headers.get(key));
    }

    let response;
    try {
      response = await fetch(upstream, {
        method: request.method,
        headers,
        redirect: "manual",
      });
    } catch {
      return new Response("GitHub Pages unavailable", { status: 502 });
    }

    // Keep directory redirects on this domain, including the trailing slash.
    const location = response.headers.get("Location");
    if (location && response.status >= 300 && response.status < 400) {
      const target = new URL(location, upstream);
      if (target.origin !== pages || target.pathname.startsWith("//")) {
        return new Response("Unexpected Pages redirect", { status: 502 });
      }
      target.host = url.host;
      target.protocol = url.protocol;
      return Response.redirect(target.href, response.status);
    }
    return response;
  },
};
