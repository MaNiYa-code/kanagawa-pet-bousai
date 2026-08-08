import type { Municipality } from "../data/municipalities";

interface Props {
  municipalities: Municipality[];
  selectedSlug?: string;
}

export default function MunicipalitySelect({ municipalities, selectedSlug }: Props) {
  return (
    <select
      className="muni-select"
      defaultValue={selectedSlug ?? ""}
      onChange={(e) => {
        const slug = e.target.value;
        if (slug) {
          window.location.href = `/${slug}`;
        }
      }}
      aria-label="市町村を選択"
    >
      <option value="" disabled>
        市町村を選択してください
      </option>
      {municipalities.map((m) => (
        <option key={m.slug} value={m.slug}>
          {m.name}
        </option>
      ))}
    </select>
  );
}
