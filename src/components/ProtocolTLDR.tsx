import Link from "next/link";

/**
 * The "fast version" of the whole protocol in four steps. A simplified, motivational
 * TLDR for people who want the gist before the deep dive. Placed high on the home page.
 */
export default function ProtocolTLDR() {
  return (
    <aside className="protocol-tldr">
      <h2>The fast version</h2>
      <p className="protocol-tldr-lede">
        The Scorch Protocol dives deep because the biology is deep. But what you
        actually <em>do</em> is simple. It comes down to four moves:
      </p>
      <ol className="protocol-tldr-steps">
        <li>
          <strong>Clear and resensitize with fasting.</strong> Dry fasting resets the
          system: it clears damaged cells and reactivated viruses and makes your body
          respond to its own signals again. This is the foundation everything else
          builds on.
        </li>
        <li>
          <strong>Cover and support as you refeed.</strong> Keep your antiviral
          coverage running straight through the refeed (valacyclovir is core for the
          chronically ill, never during a fast and from refeed day 3 at the earliest),
          and where your case calls for it, add targeted mitochondrial support in the
          first week of eating (methylene blue, sometimes ethyl pyruvate), dialed in
          case by case. This protects everything the fast cleared while your body
          comes back online.
        </li>
        <li>
          <strong>Restart your metabolism with T3, if the fast shows you need it.</strong>{" "}
          Once the refeed is done and your body has had at least a month after the
          fast to recalibrate, slow-release
          T3 switches your cellular energy back on so your body finally has the power
          to heal. Run hot, hold your weight and feel great after the fast, and you
          skip it this cycle; come out cold with your weight stuck, and the 30-day
          course is for you.{" "}
          <Link href="/list-of-pharmacies#t3-sourcing">where to get it</Link>
        </li>
        <li>
          <strong>Rebuild with calories, and hGH only if the body cannot rebuild on its own.</strong>{" "}
          Feed the system. When the urgent problems are fixed, or two full cycles
          were not enough, regeneration begins: three to six months of steady
          reverse dieting with no fasts, to turn everything the fast freed up into
          new, healthy tissue. hGH is the optional accelerator there: hard to
          obtain, so not required, but in my experience it almost always helps when
          used correctly. This is where the recovery locks in.
        </li>
      </ol>
      <p className="protocol-tldr-close">
        Clear, support, restart, rebuild. A cycle is a fast, the refeed and at
        least a month to recalibrate, a 30-day T3 course with its taper, and two
        weeks off after the last dose before the next fast.
        Everything else on this site is just the detail behind these four steps.
        You do not need to master the science to begin. You just need to start.
        Behind the four moves is one idea,{" "}
        <Link href="/healing-cycle">the healing cycle</Link>: a sick body is
        stuck in its own danger response, the fast pushes it out, and the refeed
        decides whether it stays out.
      </p>
      <p className="protocol-tldr-note">
        These are real therapies. Do them with proper guidance.
      </p>
    </aside>
  );
}
