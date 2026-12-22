import { site } from "@/lib/site";

export function Socials() {
  return (
    <ul className="socials">
      {site.socials.map((s) => (
        <li key={s.label}>
          {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : <span>{s.label} (coming soon)</span>}
        </li>
      ))}
    </ul>
  );
}
