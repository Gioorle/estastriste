export function withBase(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const suffix = path.replace(/^\//, "");
  return suffix ? `${base}/${suffix}` : `${base}/`;
}
