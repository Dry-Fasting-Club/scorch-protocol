import type { Metadata } from "next";
import Link from "next/link";
import { MEMBERS_SIGNUP_URL, MEMBERSHIP_PATH } from "@/lib/constants";
import KeyTakeaways from "@/components/KeyTakeaways";
import JsonLd from "@/components/JsonLd";
import ReferencesSection from "@/components/ReferencesSection";
import { medicalWebPageLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "The Starter Kit",
  description:
    "The Scorch Protocol starter kit: what to actually buy, in protocol order. The early phases are here in full; the T3 and rebuild specifics are personalized to you inside the members portal.",
  alternates: { canonical: "https://scorchprotocol.com/starter-kit" },
};

// Small inline access tag (OTC / Rx / Food / Gear / Restricted).
function Tag({ children }: { children: string }) {
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        color: "var(--text-muted, #94a3b8)",
        border: "1px solid rgba(148,163,184,0.35)",
        borderRadius: 4,
        padding: "1px 6px",
        marginLeft: 6,
        verticalAlign: "middle",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

export default function StarterKitPage() {
  return (
    <>
      <JsonLd
        data={medicalWebPageLd({
          name: "The Scorch Protocol Starter Kit",
          description:
            "What to buy to run the Scorch Protocol, in order. The early phases in full; the T3 and rebuild specifics personalized in the members portal.",
          path: "/starter-kit",
          breadcrumbName: "Starter Kit",
        })}
      />
      <h1>The Starter Kit</h1>

      <p>
        The question everyone asks first is simple: <em>what do I actually buy?</em>{" "}
        This is the shopping list, in the order the protocol uses it, so you can
        get set up without guessing at 2am. The early phases are laid out here in
        full. The deeper you go, the more the right answer depends on you: your
        labs, your dose, your reaction. That layer is built with you inside the
        members portal.
      </p>

      <KeyTakeaways
        points={[
          "Buy the instrument panel first. You cannot run this protocol without tracking your waking temperature, because that reading is what you dose T3 to.",
          "The prep, fast, and early-refeed lists are here in full, in order.",
          "T3 therapy and the rebuild are where dose, sourcing, and per-person calls live, so those are personalized to your case in the members portal.",
          "Nothing here is a prescription to self-run. Prescription and controlled items belong with a clinician; the numbers are starting points, not targets.",
        ]}
      />

      <div className="guiding-questions">
        <h3>Start here: your instrument panel</h3>
        <div className="question-item">
          <span className="question-label">Basal thermometer, two decimals<Tag>Gear</Tag></span>
          Your waking temperature is the dial you titrate T3 to (target 97.8 to
          98.6 F). Buy a good one before anything else.
        </div>
        <div className="question-item">
          <span className="question-label">Blood-pressure cuff and a heart-rate reader<Tag>Gear</Tag></span>
          Your two hard safety gauges through the fast and T3.
        </div>
        <div className="question-item">
          <span className="question-label">Body scale<Tag>Gear</Tag></span>
          Track fast loss and the refeed ramp.
        </div>
        <div className="question-item">
          <span className="question-label">Electrolytes, only if you have POTS<Tag>OTC</Tag></span>
          With POTS, electrolytes belong in your kit and the sodium is found by
          trial and error. For everyone else they are not part of the kit: on
          the water days they are not recommended in general, and if you take
          them anyway, magnesium and potassium come first with as little
          sodium as possible. Either way, enter the fast reloaded, not
          depleted: a good balance going in, not pounding sodium.
        </div>
      </div>

      <div className="guiding-questions">
        <h3>Prep, the weeks before</h3>
        <div className="question-item">
          <span className="question-label">Magnesium glycinate<Tag>OTC</Tag></span>
          Most people are low going in. If a blood test already flags a specific
          vitamin or mineral deficiency, correct it before you fast.
        </div>
        <div className="question-item">
          <span className="question-label">TUDCA<Tag>OTC</Tag></span>
          Only if your liver enzymes are high or you carry a heavy medication
          history: several weeks of liver and bile support as fat-soluble junk
          starts to clear. Not for everyone.
        </div>
        <div className="question-item">
          <span className="question-label">Nattokinase<Tag>OTC</Tag></span>
          The load, through the final week before the fast: highly
          recommended, not required. My reasoning: it thins the blood and
          cleans it up a little, and a dry fast lowers blood volume, so you
          want the blood as thin and clean as possible going in. Not with
          blood thinners, a bleeding disorder or surgery ahead.
        </div>
        <div className="question-item">
          <span className="question-label">Magnesium citrate<Tag>OTC</Tag></span>
          At a higher dose than a daily supplement, every day through the final
          week, with plenty of water. It keeps the bowel moving as the food gets
          lighter and lowers the kidney-stone risk going dry. This is the colon
          cleanse everyone does, and I set how strong it runs. No enemas, no
          colonics. A liver flush is case by case, for a long history on
          liver-intensive, fat-soluble medications or motility that has truly
          failed; on few or no medications, skip it.{" "}
          <em>
            What the evidence says: citrate salts cut stone recurrence in
            trials that used modest daily doses for years (Phillips 2015); at
            laxative doses magnesium pulls water and electrolytes, and toxicity
            is documented when the kidneys could not clear it (Bokhari 2018).
            Colon cleansing for general health has no supporting trials and
            documented harms (Acosta and Cash 2009). The week at a higher dose
            is my practice, not a trial result, and so is the case-by-case
            liver flush: no trial tests a flush for drug clearance or fasting
            safety.
          </em>
        </div>
        <div className="question-item">
          <span className="question-label">Carb juicing to hydrate<Tag>Food</Tag></span>
          Real hydration is more than water. The carbohydrates in fresh juice help
          your body hold water and carry minerals and vitamins into the cells, so
          carb juicing is the ideal way to hydrate in, and the last day before
          the fast is juice only. The one exception is the ketogenic path: if
          you are cleared for a keto prep, stay on water and electrolytes
          instead.
        </div>
        <div className="question-item">
          <span className="question-label">Whole-food taper, plant-based or keto<Tag>Food</Tag></span>
          Plant-based is the default; keto is the exception, for gut cases.
          Build the high-metabolism baseline the fast works against, and eat
          light into it: no oils, no meat, nothing hard to digest for the last
          one to two days.
        </div>
      </div>

      <div className="guiding-questions">
        <h3>The fast</h3>
        <div className="question-item">
          <span className="question-label">L-lysine, with monolaurin as the fallback<Tag>OTC</Tag></span>
          L-lysine is for everyone: it comes back on water day 1, the first thing back and the start of the antiviral cover, and stays in the daily stack between fasts. Monolaurin and olive leaf are the fallback, from the first meal, only if you cannot get valacyclovir or truly will not take it. They are the much weaker alternative, not an equal one.
        </div>
        <div className="question-item">
          <span className="question-label">Valacyclovir<Tag>Rx</Tag></span>
          Core for the chronically ill: never during the fast, dry or water, it starts on refeed day 3 at the earliest, after two days of eating and heavy rehydration, and runs to day 10 at the least. For most people with chronic illness or long Covid it then keeps running between fasts, for some up to a year, and it stops before every fast. The healthy person on shorter fasts does not need it. Buy it before the fast begins. If a prodrome shows, the amount goes up, set per case. On it for months, check kidney and liver numbers every few months.
        </div>
        <div className="question-item">
          <span className="question-label">Ivermectin<Tag>Rx</Tag></span>
          An optional add-on, per case: where it is used it runs beside the valacyclovir from refeed day 2 to about day 16, the antiparasitic with supportive antiviral value. Never a water-day item.
        </div>
        <div className="question-item">
          <span className="question-label">Humidifier<Tag>Gear</Tag></span>
          Cuts water loss through the skin on the dry-fast days.
        </div>
      </div>

      <div className="guiding-questions">
        <h3>Refeed, the first days back</h3>
        <div className="question-item">
          <span className="question-label">Break the fast gently<Tag>Food</Tag></span>
          After the full fast with its water days, the plant-first pace is the default for the chronically ill: kompot on day 1, then one food family at a time (fruit and vegetable juice, raw fruit and vegetables, steamed vegetables, whole grains, legumes). After a practice fast: water, then kompot, then coconut water and broth, then cooked vegetables first with some raw fruit later in the day, then rice. Always gentle and carbohydrate focused, never keto. No nuts, seeds, chocolate or peanut butter for the first two weeks. No T3 yet.
        </div>
        <div className="question-item">
          <span className="question-label">Methylene blue<Tag>OTC</Tag></span>
          Mitochondrial support as the cell comes back online, in refeed days 1
          to 7, decided per case, no fixed dose. Hard stop: not with SSRIs, SNRIs, or MAOIs, and not if you
          are G6PD-deficient.
        </div>
        <div className="question-item">
          <span className="question-label">B1, benfotiamine<Tag>OTC</Tag></span>
          A refeed requirement, not optional, from refeed day 1. Replete
          thiamine before the carbs scale up.
        </div>
        <div className="question-item">
          <span className="question-label">Electrolytes and live ferments<Tag>OTC / Food</Tag></span>
          Potassium salt, used lightly in place of table salt once food is
          seasoned again, to replace what the fast burned (sodium stays low,
          unless you have POTS). Raw ferments once cooked food is in, to start
          rebuilding the microbiome: kefir first, or water kefir, kombucha or
          kimchi if dairy is a problem, always raw, never pasteurized. They
          run for as long as the valacyclovir does.
        </div>
        <div className="question-item">
          <span className="question-label">Low-dose aspirin<Tag>OTC</Tag></span>
          Only ever with a large meal, never on an empty stomach, because of
          the ulcer risk. In my view it is a helper for the energy work, and it
          pairs well with high T3. So it starts once full meals are back, and
          it pauses for every fast. The amount is set per case. Whether it
          keeps running every day between fasts is set with me, case by case.
        </div>
      </div>

      {/* The reveal line: everything from T3 onward is personalized in the portal. */}
      <div
        style={{
          margin: "2.5rem 0 1.25rem",
          borderTop: "1px solid rgba(232,93,4,0.4)",
          paddingTop: "1.5rem",
        }}
      >
        <h2 style={{ marginTop: 0 }}>T3 therapy and the rebuild: personalized to you</h2>
        <p>
          This is where the protocol stops being a shopping list and starts being
          a decision about <em>your</em> body. The items are no secret, they are
          below. What matters is the part a page cannot give you: the dose, the
          sourcing, the timing, and whether a given lever is even right for your
          case. Inside the portal, I turn this into your sheet: I set your doses,
          strike what is not for you and tell you why, add how-to notes, and
          help you source the harder items. Not everyone runs T3: if you come
          out of the fast running hot, holding your weight and feeling great,
          you skip that cycle. And hGH is not the automatic next step: it is
          the optional accelerator in regeneration, the three to six months of
          steady reverse dieting with no fasts that follow once the urgent
          problems are fixed or the cycles have stopped helping. It is hard to
          obtain, so it is not required, and in my experience it almost always
          helps when used correctly.
        </p>
      </div>

      <div
        style={{
          border: "1px solid rgba(148,163,184,0.28)",
          borderRadius: 10,
          padding: "1.25rem 1.5rem",
          background: "rgba(148,163,184,0.05)",
        }}
      >
        <PhaseTease
          title="T3 therapy"
          items={[
            ["SR-T3", "the engine, dosed to your waking temperature"],
            ["T4/T3 taper bridge", "keeps you from crashing as T3 comes down, for anyone who gets shaky on the way down or uses immediate-release T3; slow-release users often need none"],
            ["Aspirin with vitamin K2", "inflammation, cortisol, and insulin support; aspirin only ever with a large meal, never on an empty stomach"],
            ["Selenium", "a co-factor beside the K2 and the aspirin"],
            ["Cyproheptadine", "opens the eating window T3 throws wide, when appetite or gut cannot keep up"],
            ["Vitamin D3 with K2", "with the course, to push the calcium back into the bones; the higher D3 amount only if a lab shows your vitamin D low"],
          ]}
        />
        <PhaseTease
          title="Rebuild"
          items={[
            ["hGH", "the rebuild signal and the optional accelerator in regeneration, for three to six months: hard to obtain, so not required, and in my experience it almost always helps when used correctly"],
            ["Thymalin", "rebuilds the immune system after the fast, never before refeed day 8"],
            ["Fluconazole", "antifungal for specific cases, never on the fasting days"],
            ["Testosterone", "experimental, late stage, for men at a plateau who are most of the way back, with blood work first; not advised for women"],
            [
              "Psilocybin",
              "per case with me: in my view an important part of regeneration and the exercise stage, for neuroplasticity and nerve regrowth, with a secondary lift to mood and drive. Never with methylene blue, and no schedule is published. A controlled substance in most places, so legal status varies by location.",
            ],
          ]}
        />
        <PhaseTease
          title="Baseline labs"
          items={[
            ["Full thyroid + metabolic panel", "your starting picture, if you have access"],
            ["Sex-hormone panel", "for a man's testosterone decision later, the one place labs are required"],
          ]}
        />
      </div>

      <div className="guidance-box" style={{ marginTop: "2rem" }}>
        <h3>Get your personalized Starter Kit</h3>
        <p>
          The list above becomes <em>your</em> list inside the members portal:
          your doses filled in, the wrong items struck out with the reason, how to
          take each one, and help sourcing the prescription items. It lives in
          your portal and updates as your case moves.
        </p>
        <a href={MEMBERS_SIGNUP_URL} className="guidance-btn membership-primary">
          Get your personalized sheet →
        </a>
        <p style={{ marginTop: "0.75rem", fontSize: "0.9rem", opacity: 0.8 }}>
          Prefer to read more first? See{" "}
          <Link href={MEMBERSHIP_PATH}>what the membership includes</Link>.
        </p>
      </div>

      <p style={{ marginTop: "2rem", fontSize: "0.92rem", opacity: 0.8 }}>
        <em>
          This is educational information, not medical advice. The prescription
          and controlled items on this page belong with a qualified clinician,
          and every number is a starting point you titrate to your own response,
          never a target to chase.
        </em>
      </p>

      <ReferencesSection
        refs={[
          {
            citation:
              "Phillips R, Hanchanale VS, Myatt A, Somani B, Nabi G, Biyani CS. Citrate salts for preventing and treating calcium containing kidney stones in adults. Cochrane Database Syst Rev, 2015;(10):CD010057. PMID 26439475. DOI 10.1002/14651858.CD010057.pub2.",
            href: "https://doi.org/10.1002/14651858.CD010057.pub2",
            note: "pooled trials of citrate salts in recurrent stone formers: markedly fewer new stones than placebo over one to four years at modest daily doses",
          },
          {
            citation:
              "Bokhari SR, Siriki R, Teran FJ, Batuman V. Fatal hypermagnesemia due to laxative use. Am J Med Sci, 2018;355(4):390-395. PMID 29661354. DOI 10.1016/j.amjms.2017.08.013.",
            href: "https://doi.org/10.1016/j.amjms.2017.08.013",
            note: "a death from magnesium laxative use in a woman with normal kidney function, serum magnesium climbing within two days",
          },
          {
            citation:
              "Acosta RD, Cash BD. Clinical effects of colonic cleansing for general health promotion: a systematic review. Am J Gastroenterol, 2009;104(11):2830-2836. PMID 19724266. DOI 10.1038/ajg.2009.494.",
            href: "https://doi.org/10.1038/ajg.2009.494",
            note: "no methodologically rigorous trials support colonic cleansing for health, multiple case series of harm",
          },
        ]}
      />
    </>
  );
}

function PhaseTease({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div style={{ marginBottom: "1.1rem" }}>
      <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.05rem" }}>{title}</h3>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {items.map(([name, why]) => (
          <li
            key={name}
            style={{
              display: "flex",
              gap: 8,
              alignItems: "baseline",
              padding: "5px 0",
              borderBottom: "1px solid rgba(148,163,184,0.14)",
            }}
          >
            <span aria-hidden="true" style={{ color: "var(--accent-color, #e85d04)", flexShrink: 0 }}>
              🔒
            </span>
            <span>
              <strong>{name}</strong>
              <span style={{ opacity: 0.85 }}>: {why}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
