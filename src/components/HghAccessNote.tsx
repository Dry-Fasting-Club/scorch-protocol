import { MEMBERS_PORTAL_URL } from "@/lib/constants";

/**
 * Small asterisk note shown wherever hGH is taught: hGH is hard to obtain, so
 * it is not a required step; regeneration runs without it, and real hGH stays
 * the base when it is used. CJC-1295 with Ipamorelin is no longer part of the
 * protocol (ruling of 2026-11-29). Points to the portal.
 */
export default function HghAccessNote() {
  return (
    <p
      style={{
        fontSize: "0.92rem",
        color: "var(--text-secondary)",
        borderLeft: "3px solid var(--scorch)",
        background: "rgba(232,93,4,0.06)",
        padding: "0.7rem 1rem",
        borderRadius: "4px",
        margin: "1.5rem 0",
      }}
    >
      <strong style={{ color: "var(--accent-color)" }}>* Can&rsquo;t get hGH?</strong>{" "}
      It is hard to obtain, so it is not a required step: regeneration runs on
      food, rest and time, and a person can regenerate without hGH or T3. When
      it is used, real hGH is the base: it is the actual hormone, so it needs
      nothing from your body, puts the least strain on the system, and gives the
      most benefit. CJC-1295 with Ipamorelin is no longer part of the protocol.{" "}
      <a href={MEMBERS_PORTAL_URL} target="_blank" rel="noopener noreferrer">
        Ask Yannick in the portal
      </a>{" "}
      for the adjusted plan.
    </p>
  );
}
