export function withBase(path = "/") {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  if (!path || path === "/") {
    return normalizedBase;
  }
  return `${normalizedBase}${path.replace(/^\//, "")}`;
}

export function stripBase(pathname: string) {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const stripped = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return stripped.replace(/\/$/, "") || "/";
}
