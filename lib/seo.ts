import type { Metadata } from "next";

/** Title, description and canonical address for one page. */
export function page(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: { canonical: path } };
}
