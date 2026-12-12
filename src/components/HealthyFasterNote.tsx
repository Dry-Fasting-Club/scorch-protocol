import Link from "next/link";
import { MEMBERSHIP_PATH } from "@/lib/constants";

/**
 * The side door for the reader who is not chronically ill (John, 2026-12-12).
 * Says the protocol has levels, that the healthy person's level is prepare,
 * fast, refeed, and that the refeed plan and the calorie climb are what the
 * membership gives them. One wording for every page it sits on; `source` is
 * the page slug, carried to /membership as ?ref=healthy-<source>.
 */
export default function HealthyFasterNote({ source }: { source: string }) {
  return (
    <div className="guiding-questions box-success" id="not-ill">
      <h3>Not chronically ill?</h3>
      <p>
        <strong>
          Your version of the Scorch Protocol is three steps: prepare, fast,
          refeed.
        </strong>{" "}
        The protocol has levels, and if you are healthy and fasting to stay
        that way, this is yours. The pages on T3, hGH, testosterone and viral
        reactivation are written for people who are ill, and you can leave
        them alone. The safety rules and the{" "}
        <Link href="/contraindications">hard stops</Link> still apply to you.
        If a fast ever leaves you cold, with your weight stuck, that is when
        the next level applies.
      </p>
      <p>
        The part you cannot skip is the refeed. It decides how much of the
        fast you keep: what to eat on which day, and how many calories to
        climb back to. Members get both worked out for their own fast, a
        day-by-day refeed plan built from your fast length and your
        maintenance calories, from $5 a month.
      </p>
      <Link
        href={`${MEMBERSHIP_PATH}?ref=healthy-${source}`}
        className="refeed-promo-btn"
      >
        Build my refeed plan →
      </Link>
    </div>
  );
}
