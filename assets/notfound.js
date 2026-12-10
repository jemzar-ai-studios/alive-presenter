// Project Pages use the first URL segment as the repository path, even for
// nested missing URLs. Kept external so the Content Security Policy can stay
// strict (script-src 'self', no inline).
if (location.hostname.endsWith(".github.io") || (location.hostname === "127.0.0.1" && location.pathname.startsWith("/alive-presenter-site/"))) {
  const project = location.pathname.split("/")[1];
  if (/^[a-zA-Z0-9_.-]+$/.test(project)) {
    const base = document.createElement("base");
    base.href = new URL(project + "/", location.origin + "/").href;
    document.head.append(base);
  }
}
