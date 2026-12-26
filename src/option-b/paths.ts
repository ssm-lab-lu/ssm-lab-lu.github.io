import { withBase } from "../utils/withBase";

/** Route links stay within the review site. Images use the shared public folder. */
export function optionPath(path = "/") {
  const [page, hash] = path.split("#");
  const slug = page.replace(/^\/+|\/+$/g, "");
  return withBase("/option-b/" + (slug ? slug + "/" : "") + (hash ? "#" + hash : ""));
}
