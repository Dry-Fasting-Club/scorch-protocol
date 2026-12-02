import type { Metadata } from "next";
import Link from "next/link";
import GuidanceBox from "@/components/GuidanceBox";
import RefeedPlanPromo from "@/components/RefeedPlanPromo";
import KeyTakeaways from "@/components/KeyTakeaways";
import JsonLd from "@/components/JsonLd";
import ReferencesSection from "@/components/ReferencesSection";
import { medicalWebPageLd, faqPageLd } from "@/lib/structured-data";

const PAGE_DESCRIPTION =
  "The short standing daily stack you run between protocol cycles (L-lysine, nattokinase, magnesium, and valacyclovir for the chronically ill, never during a fast, refeed day 3 at the earliest), when the next fast opens, the optional and per-case extras, what to reach for during a PEM crash, and the bleeding-risk hard stop.";

export const metadata: Metadata = {
  title: "Between Fasts: The Standing Daily Stack Between Protocol Cycles",
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "https://scorchprotocol.com/between-fasts" },
};

const betweenFastsFaq = [
  {
    question: "What do you take between fasts?",
    answer:
      "A short standing daily stack, not a pre-fast shopping list: L-lysine, nattokinase, and magnesium. For most people with chronic illness or long Covid, valacyclovir runs beside it (never during a fast, refeed day 3 at the earliest). Nothing else is standing. Everything else on this page is optional or per case: ivermectin (per case, as a supportive antiviral and the antiparasitic), monolaurin and olive leaf (only the much weaker fallback for anyone who cannot get valacyclovir or will not take it), the nervous-system and immune extras (PEA, liposomal apigenin, thymus glandular), the systemic extras (odourless garlic, quercetin, Pyrucet), and artemisinin, an optional extra antiviral added only when stacking against a strongly suspected viral reactivation. Psilocybin is per case with me, in regeneration and the exercise stage.",
  },
  {
    question: "Do you stay on antivirals between fasts?",
    answer:
      "For most people with chronic illness or long Covid, yes. In my experience they benefit from valacyclovir for a long time, for some up to a year, so it is not a short course you stop once the refeed ends. The healthy person on shorter fasts does not need it. It never runs during the fast, dry or water, because it is renally cleared and a water fast still leaves the body systemically dehydrated (the kidneys keep purging water, and electrolytes would not fix that). It stops before every fast and starts again on refeed day 3 at the earliest, after at least two days of eating with heavy rehydration, and from there it keeps running through the refeed, the T3 phase and the stretch before the next cycle (a cycle being a fast, the refeed and at least a month to recalibrate, a 30-day T3 course if you need one, and two weeks before the next fast). On a course of months, kidney and liver numbers are checked every few months. L-lysine from water day 1 is the cover until it starts; monolaurin and olive leaf are only the much weaker fallback for anyone who cannot get valacyclovir or will not take it. Ivermectin is per case, as a supportive antiviral and the antiparasitic, and some patients keep it as a crash-only medication rather than a daily one, since the same calming effect that supports it as an antiviral is also the reason it is reached for during a PEM crash. If a prodrome starts, the valacyclovir amount goes up, set per case, as an escalation on top of the course, not a replacement for it.",
  },
  {
    question: "What can you take during a PEM crash?",
    answer:
      "The standing stack keeps running unchanged. What changes is dosing on two items that may already be in your picture. Where ivermectin is part of your case (it is per case, not standing), it is the first lever: its calming effect on the nervous system and on inflammation is often strong enough on its own to pull a crash back, so the dose is raised temporarily, set per case. Some patients keep ivermectin as a crash-only medication rather than a daily one. For patients already established on T3 therapy, an acute, temporary increase in the T3 dose is the second tried strategy, set with whoever manages that prescription, never a reason to start T3 early. Artemisinin plays no role here. It is an optional extra antiviral for stacking against suspected viral reactivation, not a crash tool.",
  },
  {
    question: "Can you take aspirin or ibuprofen on this stack?",
    answer:
      "Low-dose aspirin, yes, when it is part of the plan, and only ever with a large meal, never on an empty stomach: it is a co-factor once full meals are back in the refeed and on a T3 course, and it pauses for every fast. Whether it runs every day between fasts is decided case by case; it is not a standing item. Nattokinase I now run alongside low-dose aspirin (I was overly cautious about that pairing before), and olive leaf is fine with it too. Odourless garlic is no longer standing; if you run it as an optional extra, it is the one item that never overlaps aspirin (see the note on its entry). Ibuprofen and other NSAIDs, no: while the anti-platelet items are running you avoid them, prescription anticoagulants, bromelain, and high-dose omega-3. Valacyclovir is the explicit carve-out: it is not anti-platelet, and for the chronically ill it keeps running through the refeed and the T3 phase (never during a fast, refeed day 3 at the earliest).",
  },
  {
    question: "Why are there no doses on this page?",
    answer:
      "Because a dose that is right for one patient is wrong for the next. Kidney function, liver function, body weight, how many cycles you have completed, and which pathogens are actually driving your case all change the numbers. The full dose sheet is individualized and lives in the members portal, where it can be adjusted against your own labs rather than published as a one-size number.",
  },
];

export default function BetweenFastsPage() {
  return (
    <>
      <JsonLd
        data={[
          ...medicalWebPageLd({
            name: "Between Fasts: The Standing Daily Stack Between Protocol Cycles",
            description: PAGE_DESCRIPTION,
            path: "/between-fasts",
            breadcrumbName: "Between Fasts",
            about: [
              "Long COVID",
              "Myalgic encephalomyelitis/chronic fatigue syndrome",
            ],
            lastReviewed: "2026-08-24",
          }),
          faqPageLd(betweenFastsFaq),
        ]}
      />

      <h1>The Between-Fasts Stack</h1>

      <KeyTakeaways
        points={[
          "A cycle is a fast, the refeed and at least a month to recalibrate, a 30-day T3 course if you need one, and two weeks before the next fast. This is the standing daily stack for the eating weeks inside and between cycles: from the first days of the refeed, through the T3 course, to the two weeks before the next fast, and across any longer rebuild stretch when fasting pauses. It is not a pre-fast shopping list.",
          "The standing daily stack is three items: L-lysine, nattokinase, and magnesium. Nothing else is standing. Vitamin D with K2 joins while you are on T3, hGH or low-dose aspirin (only ever with a large meal). Everything else on this page is optional or per case, and each entry keeps its notes for anyone who runs it.",
          "For most people with chronic illness or long Covid, valacyclovir keeps running between fasts, in my experience for some up to a year. It never runs during the fast, dry or water, because it is renally cleared and a water fast still leaves the body dehydrated. It stops before every fast and starts again on refeed day 3 at the earliest, after two days of eating with heavy rehydration. On a course of months, kidney and liver numbers every few months. L-lysine from water day 1 covers the gap; monolaurin with olive leaf is only the much weaker fallback. Ivermectin is per case: a supportive antiviral and the antiparasitic.",
          "The next fast opens two weeks after the last T3 dose. If you skipped T3, allow about a month between fasts of five days or more; after a seven to nine day fast, one month at least and three recommended. In every case your waking temperature is back at your pre-fast baseline and the refeed was quiet.",
          "During a PEM crash, the standing stack keeps running and dosing changes on two items that may already be in your picture: ivermectin, where it is part of your case, raised for its calming effect on the nervous system and inflammation, and, for patients already established on T3 therapy, a temporary acute increase set with a clinician. Artemisinin is not a crash tool.",
          "Artemisinin is an optional extra antiviral, added only when stacking against a strongly suspected viral reactivation, and marginal to the protocol outside that situation. Psilocybin is per case with me: in my view an important part of regeneration and the exercise stage, never with methylene blue, and never part of the daily baseline.",
          "Food timing is not a detail. Lysine and nattokinase need an empty stomach to work at all, while monolaurin and thymus glandular, if you run them, need food to be tolerated.",
          "Bleeding risk is still the hard stop: never stack the anti-platelet items with NSAIDs or prescription anticoagulants. Low-dose aspirin, where it is part of the plan, is only ever taken with a large meal, never on an empty stomach; nattokinase and olive leaf are fine alongside it, and optional garlic never overlaps it. Valacyclovir is the carve-out: it is not anti-platelet, and it keeps running through the refeed and the T3 phase (never during a fast, refeed day 3 at the earliest).",
          "No doses appear on this page. They are individualized against your own labs and live in the members portal.",
        ]}
      />

      <p>
        Most of the protocol is written around the fast. The preparation, the
        fast itself, the water bridge, the refeed, T3: all of it is scheduled
        around a few intense weeks. A cycle, as I run it, is a fast, the refeed
        and at least a month to recalibrate, a 30-day T3 course if you need
        one, and two weeks before the next fast. Between the first days of the refeed and that next fast
        there is a stretch of eating weeks, and when fasting pauses for a
        longer rebuild (a regeneration run on hGH, for example) that stretch
        becomes months. This page lives in that stretch.
      </p>
      <p>
        The stretch is not a break. It is the period when viral load quietly
        rebuilds, when microclots reform, and when the immune system is doing
        the slow work of consolidating what the fast cleared. Running nothing
        through it is how people arrive at cycle two no better than they arrived
        at cycle one. The standing stack below is what holds the ground the fast
        took. In <Link href="/healing-cycle">healing-cycle</Link> terms, these
        are the weeks the new cells either settle into normal life or get
        pulled back into defence, so this stack is built to keep viral,
        inflammatory and nervous-system alarms low while the metabolism comes
        back.
      </p>

      <h2>Which Page You Actually Need</h2>
      <p>
        Four pages on this site cover four different phases, and people
        regularly land on the wrong one. Use this to check you are in the right
        place.
      </p>

      <table>
        <thead>
          <tr>
            <th style={{ width: "30%" }}>Page</th>
            <th style={{ width: "70%" }}>The phase it owns</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/long-covid-basics">Long Covid Basics</Link>
            </td>
            <td>
              Before you are ready to fast. The first-line supportive stack that
              stabilizes you enough to consider a protocol cycle at all.
            </td>
          </tr>
          <tr>
            <td>
              <Link href="/viral-reactivation">Viral Reactivation</Link>
            </td>
            <td>
              The consolidation window after the fast: the days when latent
              virus is most likely to wake up, and how to guard that window.
            </td>
          </tr>
          <tr>
            <td>
              <Link href="/refeeding">The Refeed</Link>
            </td>
            <td>
              The refeed itself. How to come off a fast without triggering
              refeeding syndrome, and how to stage food back in.
            </td>
          </tr>
          <tr>
            <td>
              <strong>This page</strong>
            </td>
            <td>
              The eating weeks inside and between cycles: the refeed, the T3
              course, the two weeks before the next fast, and any longer
              rebuild stretch. The standing daily maintenance stack.
            </td>
          </tr>
        </tbody>
      </table>

      <h2 id="standing-stack">The Short Standing Stack</h2>
      <div className="guiding-questions box-success">
        <h3>What Is Standing, and What Is Not</h3>
        <div className="question-item">
          <span className="question-label">Standing, daily, between fasts</span>
          L-lysine, nattokinase, and magnesium. Nothing else is standing.
          Amounts are set per case.
        </div>
        <div className="question-item">
          <span className="question-label">Plus valacyclovir, for most people with chronic illness or long Covid</span>
          In my experience they benefit from it for a long time, for some up
          to a year. It stops before every fast and returns on refeed day 3 at
          the earliest. The raw ferments run for as long as it does. How long
          it runs, and when it comes down, is set with me.
        </div>
        <div className="question-item">
          <span className="question-label">Healthy, on shorter fasts, not on valacyclovir</span>
          Nothing standing; the stack comes back on flare signs.
        </div>
        <div className="question-item">
          <span className="question-label">Everything else on this page: optional or per case</span>
          Ivermectin, monolaurin and olive leaf (the fallback), PEA, apigenin,
          thymus glandular, odourless garlic, quercetin, Pyrucet and
          artemisinin are no longer standing items. Their entries stay below,
          with their food timing and their cautions, for anyone who runs them
          as an option or as part of their case. The antiparasitic course
          (ivermectin based) is an optional add-on, set per case. Low-dose
          aspirin every day between fasts is per case with me too (only ever
          with a large meal, and it pauses for every fast); it is not a
          standing item.
        </div>
      </div>

      <h2 id="next-fast">When the Next Fast Opens</h2>
      <table>
        <thead>
          <tr>
            <th style={{ width: "40%" }}>Your situation</th>
            <th style={{ width: "60%" }}>Earliest next fast</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>You ran a T3 course</td>
            <td>Two weeks after the last dose</td>
          </tr>
          <tr>
            <td>You skipped T3</td>
            <td>
              About a month between fasts of five days or more. Two refeed
              days for every fasted day is the floor, and it is for the
              healthy
            </td>
          </tr>
          <tr>
            <td>After a seven to nine day fast</td>
            <td>One month at least, three recommended</td>
          </tr>
        </tbody>
      </table>
      <p>
        In every case your waking temperature is back at your pre-fast
        baseline and the refeed was quiet. Do not chase faster cycles: a
        rushed second cycle can undo the first. Enter the next fast reloaded,
        never on the back of a low-carbohydrate refeed, and keep the calorie
        climb going in the meantime.
      </p>

      <h2>The Direct Antiviral Core</h2>
      <p>
        This is the part of the stack that does the actual pathogen work.
        Everything else supports it. Of the four agents below, only L-lysine
        is in the standing stack, with valacyclovir for most of the
        chronically ill (never during a fast, refeed day 3 at the earliest);
        ivermectin is per case and monolaurin is the
        fallback.
      </p>

      <table>
        <thead>
          <tr>
            <th style={{ width: "25%" }}>Agent</th>
            <th style={{ width: "35%" }}>Role</th>
            <th style={{ width: "40%" }}>How to take it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Valacyclovir</strong>
              <br />
              (standing for most of the chronically ill, prescription)
            </td>
            <td>
              The lead antiviral. It holds continuous pressure on the
              herpesvirus family that drives reactivation in most chronic
              illness cases. Never during a fast; refeed day 3 at the
              earliest.
            </td>
            <td>
              With or without food. A small snack or a full glass of water
              prevents nausea. Extra fluid every single day is mandatory, not
              optional. See the timing gate below.
            </td>
          </tr>
          <tr>
            <td>
              <strong>Ivermectin</strong>
              <br />
              (per case, prescription)
            </td>
            <td>
              Not a standing item. Per case, a supportive antiviral and the
              antiparasitic, and the base of the optional antiparasitic
              course. It calms the nervous system and inflammation and may
              mildly inhibit viral entry. It is not the lead antiviral.
            </td>
            <td>
              Prescription only. Read the quercetin interaction note further
              down before running the two together. The dose is raised
              temporarily during a PEM crash; see that section below.
            </td>
          </tr>
          <tr>
            <td>
              <strong>L-Lysine</strong>
              <br />
              (standing)
            </td>
            <td>
              Competes with arginine for the transporter herpesviruses depend
              on, tilting the ratio away from replication.
            </td>
            <td>
              Empty stomach where possible: 30 minutes before food, or 2 hours
              after, with water. Amino acids compete for the same gut
              transporters, so dietary protein blocks uptake. A little food is
              acceptable if it causes cramping.
            </td>
          </tr>
          <tr>
            <td>
              <strong>Monolaurin</strong>
              <br />
              (fallback only)
            </td>
            <td>
              Disrupts the lipid envelope of enveloped viruses. A virus with a
              damaged envelope cannot enter new cells. With olive leaf, it is
              the stand-in for anyone who cannot get valacyclovir or will not
              take it: the much weaker alternative, not an equal one.
            </td>
            <td>
              Must be taken with food. It is a concentrated fat-soluble lipid
              extract and causes gastric burning on an empty stomach. Food or a
              healthy fat also improves absorption.
            </td>
          </tr>
        </tbody>
      </table>

      <div className="guiding-questions box-warning">
        <h3>The Valacyclovir Timing Gate</h3>
        <p>
          Valacyclovir is renally cleared. That single fact sets its entire
          schedule, and it is worth understanding rather than memorizing.
        </p>
        <div className="question-item">
          <span className="question-label">
            Off for the whole fast, dry and water
          </span>
          Without renal water flow the drug cannot be cleared at the rate the
          dosing assumes: clearance kinetics go wrong and concentration builds.
          That is obvious for the dry fast. It is also true of the water fast,
          which is the part people get wrong. Water fasting still purges water
          through the kidneys, so the body stays systemically dehydrated even
          on the water days. Electrolytes would not fix it. So valacyclovir
          never runs during the fast in either form, and it stops before
          every fast. This is a
          pharmacology boundary, not a preference.
        </div>
        <div className="question-item">
          <span className="question-label">Earliest start: refeed day 3</span>
          The course starts on refeed day 3 at the earliest, never earlier,
          after at least two days of eating with heavy rehydration, and runs
          to refeed day 10 at the least. Food and fluid together are what
          actually restore the water balance the drug needs in order to clear.
          Have it in hand before the fast ends so it is ready on that day.
        </div>
        <div className="question-item">
          <span className="question-label">
            Very low temperature: your call, and my advice is to wait
          </span>
          If your waking temperature was very low going in, kidney function
          may lag behind the rest of the refeed until T3 brings it back, and
          T3 does not start until at least a month after the fast. Day 3 is
          the earliest, never earlier; past that there is no hard gate, it is
          your own decision at your own risk, and my advice is to stay on
          L-lysine until you feel ready.
        </div>
        <div className="question-item">
          <span className="question-label">
            L-lysine is the cover, not a placeholder
          </span>
          L-lysine comes back on water day 1, the moment water does, for
          everyone. It holds the antiviral line through the water days and the
          first days of eating, so the gap before valacyclovir starts is
          covered, not empty. Monolaurin and olive leaf, from the first meal,
          are only the fallback for anyone who cannot get valacyclovir or will
          not take it: the much weaker alternative, not an equal one.
        </div>
        <div className="question-item">
          <span className="question-label">
            The real job is the months between fasts
          </span>
          The refeed start is the doorway, not the point. For most people with
          chronic illness or long Covid, valacyclovir&rsquo;s main work is the
          daily course through the months of refeeding and regeneration, in my
          experience for some up to a year, lowering the burden of reactivated
          EBV, HSV and shingles while the body rebuilds. Once started it does
          not stop at the refeed boundary or the T3 boundary; it stops only
          before the next fast. It carries straight into the between-fasts
          course this page describes, with the raw ferment rider alongside it
          and kidney and liver numbers every few months.
        </div>
        <div className="question-item">
          <span className="question-label">
            A prodrome is an escalation on top, not a switch
          </span>
          Tingling, burning or itching at an old outbreak site means replication
          has already started. The valacyclovir amount goes up, set per case,
          layered on top of the course, not substituted for it, and only once
          that course is running. A prodrome on refeed day 1 or 2 does not
          move the start: valacyclovir still waits for refeed day 3 at the
          earliest, and L-lysine holds the line until then. See{" "}
          <Link href="/viral-reactivation">Viral Reactivation</Link> for the
          full prodrome decision tree.
        </div>
        <div className="question-item">
          <span className="question-label">
            A flare during the fast is a different call entirely
          </span>
          If a flare arrives while you are still fasting, dry or water, there
          is no course to escalate and no rehydrated body to clear the drug
          with. A mild flare is not a reason to stop: stopping breaks the whole
          cycle of healing, so you finish the fast and the response comes in
          the refeed, with L-lysine on water day 1 and valacyclovir on the
          rule above. A flare that feels really bad is handled like anything
          else that feels really bad in a fast: break it. A flare that repeats
          every cycle means the fast needs restructuring rather than a bigger
          rescue: per case, a water-first lead-in, with one condition, at
          least 3 L of water a day with sodium kept low (a pinch of normal
          salt plus potassium salt, no more) while the drug is held. See{" "}
          <Link href="/viral-reactivation">Viral Reactivation</Link> for the
          reasoning, and ask me for the modified protocol before improvising
          your own.
        </div>
      </div>

      <div className="guiding-questions box-warning">
        <h3>The Gut Rebuild Rider (Mandatory, Not Optional)</h3>
        <p>
          In my clinical observation, a months-long valacyclovir course damages
          the bacterial biome and the virome alongside the pathogens it is
          aimed at. That collateral damage is predictable, so the repair runs
          alongside the course rather than after it.
        </p>
        <h4>What to do</h4>
        <p>
          Start raw kefir daily once cooked food is in. If dairy is a problem, kefir comes out and water kefir,
          kombucha or kimchi take its place. Once kefir is comfortably
          tolerated, layer in raw kombucha. All of them raw, never
          pasteurized. This rider runs for as long as valacyclovir does. Treat
          it as part of the antiviral protocol, not as a nice extra.
        </p>
      </div>

      <h2>Nervous System, Sleep and Immune Reset</h2>
      <p>
        The second layer targets the part of chronic illness that is not
        pathogen load: the glial and mast-cell overreaction, the wired-and-tired
        nervous system, and the depleted immune baseline. None of this layer
        is standing any more. PEA, apigenin and thymus glandular are optional,
        per case, and stay here with their notes for anyone who runs them.
      </p>

      <div className="guiding-questions box-info">
        <h3>The Neuro-Immune Layer (Optional, Per Case)</h3>
        <div className="question-item">
          <span className="question-label">Ultramicronized PEA</span>
          Palmitoylethanolamide is an option to dampen hyper-reactive
          microglial and mast-cell flares. A systematic review of 47 human
          randomized controlled trials found consistent clinical benefit for
          pain and general wellbeing, with mast-cell and microglial damping
          given as the rationale (Bortoletto et al., 2025). Read that as
          researched for calming overactive immune and glial signaling, rather
          than as a settled human imaging finding. The ultramicronized form is
          the one used, because particle size drives absorption.
        </div>
        <div className="question-item">
          <span className="question-label">
            Liposomal apigenin (before bed)
          </span>
          Taken 30 to 60 minutes before bed. Apigenin crosses the blood-brain
          barrier and binds the benzodiazepine site on the GABA-A receptor. That
          receptor affinity is well demonstrated, but only in preclinical work:
          rat brain tissue and cultured cells (Avallone et al., 2000). The same
          paper found no anxiolytic effect in living animals, so receptor
          binding is a mechanism, not evidence of a sleep or calming benefit. If
          your insomnia is histamine-driven, the{" "}
          <Link href="/mcas-and-dry-fasting">MCAS page</Link> covers the tools
          that address it directly.
        </div>
        <div className="question-item">
          <span className="question-label">Thymus glandular (with food)</span>
          Bovine thymus tissue, taken with food, to support T-cell maturation
          and the immune baseline between cycles. Note the category carefully:
          this is a glandular, not a peptide. Thymalin remains the only thymus
          peptide in the protocol. This is my own clinical framework rather
          than a tested protocol, and no published trial evidence is being
          claimed for it.
        </div>
      </div>

      <h2>Blood Clearing and Biofilm</h2>
      <p>
        Microclots and viral biofilms are physical obstacles. They block oxygen
        delivery and they shelter pathogens from both the immune system and the
        antivirals. Nattokinase works this layer, daily.
      </p>

      <div className="guiding-questions box-info">
        <h3>Nattokinase (Daily, Empty Stomach)</h3>
        <div className="question-item">
          <span className="question-label">
            An enzyme, not a supplement to skip
          </span>
          Nattokinase breaks down microclots and viral biofilms in the
          bloodstream. It must be taken on an empty stomach, first thing in the
          morning or right before bed. The reason matters: taken with food, the
          enzyme is spent digesting meal protein and never reaches the
          bloodstream at all. With food it is not a smaller effect. It is a
          wasted dose.
        </div>
      </div>

      <div className="guiding-questions box-info">
        <h3>Magnesium (Daily), and Vitamin D with K2 (With T3, hGH or Aspirin)</h3>
        <div className="question-item">
          <span className="question-label">Magnesium, the third standing item</span>
          With L-lysine and nattokinase, magnesium completes the short daily
          stack. Nattokinase and magnesium are the same core the foundational
          floor runs for people who cannot fast yet. The forms and amounts
          are set per case and sit on your sheet in the members portal.
        </div>
        <div className="question-item">
          <span className="question-label">Vitamin D with K2, not standing on its own</span>
          I add vitamin D with K2 while something is speeding your
          metabolism up: a T3 course, hGH, or low-dose aspirin (only ever
          with a large meal). The main job is to push the calcium back into
          the bones. Always the pair: the K2 rides with the D.
        </div>
      </div>

      <h2>Artemisinin: An Optional Extra, Not a Core Item</h2>
      <p>
        Artemisinin is sweet wormwood extract. It earns its place in this
        protocol for one reason only: when viral reactivation is strongly
        suspected, it stacks with the standing antivirals to add extra
        pressure while that suspicion is being worked through.
      </p>

      <div className="guiding-questions box-info">
        <h3>What It Is Actually For</h3>
        <div className="question-item">
          <span className="question-label">
            An extra antiviral for stacking, nothing more
          </span>
          Artemisinin is not a daily agent and it is not a PEM-crash tool. In
          my own assessment it is a marginal item in the protocol: useful
          specifically when stacking antivirals because reactivation is
          strongly suspected, and outside that situation it would not really
          have a place in the protocol at all.
        </div>
        <div className="question-item">
          <span className="question-label">Never daily</span>
          Continuous use lets the body upregulate its metabolic clearance of
          artemisinin, so the same amount does less and less over time.
          Reserving it for the situations that actually call for it, with real
          gaps between uses, is what keeps it useful on the occasions it is
          genuinely needed.
        </div>
      </div>

      <div className="guiding-questions box-danger">
        <h3>Screen for G6PD Deficiency Before Any Artemisinin</h3>
        <p>
          Artemisinin drives oxidative stress on purpose. Red blood cells in
          people with G6PD deficiency cannot buffer that stress, and the result
          can be hemolysis. G6PD deficiency is common, frequently undiagnosed,
          and simple to test for. Get the test before the first dose, not after
          a reaction.
        </p>
        <p>
          <em>
            Medical caveat: G6PD status is a screening decision that belongs
            with your physician, and artemisinin is not appropriate for everyone
            even with a normal result.
          </em>
        </p>
      </div>

      <h2>What To Do During a PEM Crash</h2>
      <p>
        Post-exertional malaise is the collapse that arrives hours or a day
        after you did something ordinary. Every other page on this site covers
        how to avoid crashing. This section covers what to do once you are
        already in one, because that is the question people are actually typing
        at 2am.
      </p>
      <p>
        The first rule is the least satisfying one: the standing stack keeps
        running unchanged. A crash is not the moment to add three new
        supplements or to stop the antiviral backbone. The stack is what holds
        the baseline while the crash passes.
      </p>
      <p>
        What does change is dosing on two items that may already be in your
        picture: ivermectin, where it is part of your case, and, for some
        patients, T3. Artemisinin is not part of
        crash management. It is an optional extra antiviral for stacking
        against suspected reactivation, covered above.
      </p>

      <div className="guiding-questions box-warning">
        <h3>Ivermectin: The First Lever</h3>
        <div className="question-item">
          <span className="question-label">Why ivermectin works here</span>
          Ivermectin is not a standing item; it is per case. Where it is part
          of your case as a supportive antiviral, it calms the nervous system
          and inflammation and may mildly inhibit viral entry. In my clinical experience, that same
          calming and anti-inflammatory effect is powerful enough that raising
          the dose is often what pulls someone out of a crash.
          Some patients keep ivermectin as a crash-only medication rather than
          a daily one. Others run it daily and simply raise the dose when a
          crash hits.
        </div>
        <div className="question-item">
          <span className="question-label">
            The dose is raised, not the drug changed
          </span>
          The amount goes up during a crash and comes back down once the crash
          has passed. What that amount is, and how it is ramped, is set per
          case, in the members portal or with whoever prescribes it. The
          quercetin interaction covered further down still applies: flag the
          crash dose to your prescriber the same as you would the standing one.
        </div>
      </div>

      <div className="guiding-questions box-warning">
        <h3>Acute T3 Increase: For Patients Already On T3</h3>
        <div className="question-item">
          <span className="question-label">The second tried strategy</span>
          For someone already established on T3 therapy, a temporary, acute
          increase in the T3 dose is the other strategy I have seen work
          to beat back a crash quickly; a step up is a mini-ramp, so it gets
          the same prodrome watch as the start of the course (see the{" "}
          <Link href="/viral-reactivation#five-windows">five windows</Link>).
          This applies only to patients already
          running T3. It is not a reason to start T3 early, or to begin it
          because a crash hit.
        </div>
        <div className="question-item">
          <span className="question-label">Not a self-directed change</span>
          A thyroid hormone dose is not something to adjust on your own,
          especially mid-crash. If you are already on T3, this is worth
          discussing in advance with whoever manages that prescription, so you
          know what an acute increase looks like for your case before you need
          one.
        </div>
      </div>

      <p>
        <em>
          Medical caveat: both of these are dose changes to prescription
          medications. Raising ivermectin or T3 during a crash belongs with
          the physician managing that prescription, not as a self-directed
          decision made in the moment.
        </em>
      </p>

      <h2>Systemic Support</h2>
      <p>
        The last layer is broad cover: antimicrobial breadth, mast-cell
        stability, and mitochondrial energy. It is no longer standing.
        Garlic, olive leaf, quercetin and Pyrucet are optional, per case, and
        stay here with their notes for anyone who runs them.
      </p>

      <div className="guiding-questions box-info">
        <h3>The Systemic Layer (Optional, Per Case)</h3>
        <div className="question-item">
          <span className="question-label">Garlic (odorless)</span>
          Broad antimicrobial defense. Allicin, the active compound, reacts with
          thiol groups on microbial enzymes, and that single mechanism underlies
          documented activity against a wide range of bacteria, against Candida,
          and against parasites such as Entamoeba and Giardia (Ankri and
          Mirelman, 1999). That evidence is laboratory pharmacology covering
          antibacterial, antifungal and antiparasitic breadth. It is not cited
          here as antiviral efficacy, and garlic is not doing the antiviral work
          in this stack. Valacyclovir is.
          <br />
          <em>
            A note if you run it: garlic is the one item that never overlaps
            low-dose aspirin. It comes down when aspirin starts (in the refeed
            once full meals are back, and on a T3 course, aspirin only ever
            with a large meal), and nattokinase and olive leaf can stay on.
          </em>
        </div>
        <div className="question-item">
          <span className="question-label">Olive leaf extract</span>
          A plant-derived antimicrobial. It sits alongside garlic as background
          pressure, not as a primary agent. In my clinical experience it helps
          interrupt viral replication loops, which is why I keep it as an
          option, and no trial evidence is being claimed for that. With
          monolaurin, it is also the fallback for anyone who cannot get
          valacyclovir or will not take it: the much weaker alternative.
        </div>
        <div className="question-item">
          <span className="question-label">Quercetin</span>
          Stabilizes mast cells and acts as a zinc ionophore, carrying zinc into
          the cell where it can interfere with viral replication. It is also the
          one item in this stack with a real drug interaction, covered
          immediately below.
        </div>
        <div className="question-item">
          <span className="question-label">Pyrucet (IdeaLabs)</span>
          Topical or oral mitochondrial energy support, taken in the morning.
          Read the molecule warning below before adding it.
        </div>
      </div>

      <div className="guiding-questions box-danger">
        <h3>Two Interactions You Must Check</h3>
        <div className="question-item">
          <span className="question-label">
            Quercetin raises ivermectin exposure
          </span>
          Quercetin inhibits P-glycoprotein, the efflux pump that normally
          shuttles ivermectin back out of cells and out of the body. Inhibit the
          pump and circulating ivermectin exposure rises, even though nothing
          about the ivermectin itself has changed. Flag it to whoever prescribes
          your ivermectin whenever the two run together, so the interaction is
          accounted for rather than discovered.
        </div>
        <div className="question-item">
          <span className="question-label">Pyrucet is ethyl pyruvate</span>
          Pyrucet is not similar to the prescription refeed agent. It is the
          same molecule: ethyl pyruvate. Running the over-the-counter product
          and the prescription version at the same time is not stacking two
          supports, it is doubling one. Do not run both at once. Ethyl pyruvate
          belongs to the refeed phase, paired with methylene blue, and Pyrucet
          belongs to this between-fasts phase. Pick the one that matches where
          you are.
        </div>
      </div>

      <h2>Psilocybin: Per Case, Not Baseline</h2>
      <p>
        Psilocybin is per case, with me, and it is deliberately excluded from
        the daily baseline. In my view it is an important part of the exercise
        stage, for nerve regrowth, and it can already be used in
        regeneration, where I also use it for insulin sensitivity. It comes
        in only after the metabolism is restored enough, and it is never
        self-started.
      </p>

      <div className="guiding-questions box-danger">
        <h3>If It Is Part of Your Case</h3>
        <div className="question-item">
          <span className="question-label">What it is there for</span>
          The rationale is neuroplasticity and nerve regrowth: giving a
          nervous system locked in a chronic-illness pattern a window in which
          it can form new ones. How it is run, and how often, is set per case;
          no schedule is published here.
        </div>
        <div className="question-item">
          <span className="question-label">With cyproheptadine: an experimental pairing</span>
          A specific, experimental approach of mine. The two work against each
          other on paper, but in my experience the pairing lowers stress in
          the body and supports nerve growth, and it may blunt the psychedelic
          effect, which for many people is a plus. It is discussed with me,
          never self-started.
        </div>
        <div className="question-item">
          <span className="question-label">
            Do not combine with methylene blue
          </span>
          Psilocybin is serotonergic and methylene blue is a monoamine oxidase
          inhibitor. Combining them risks serotonin toxicity. Methylene blue
          runs during the early refeed, which is one more reason psilocybin and
          the refeed phase stay separate.
        </div>
        <div className="question-item">
          <span className="question-label">Stop signals</span>
          Monitor for transient rises in heart rate or blood pressure. Pause
          immediately on any CNS hyper-arousal or anxiety. Chronic illness
          nervous systems are already dysregulated, and hyper-arousal is a
          reason to stop rather than to push through.
        </div>
        <p>
          <em>
            Medical caveat: psilocybin is a controlled substance in most
            jurisdictions. Nothing here is a suggestion to obtain or use an
            illegal substance, and the legal position where you live is yours to
            establish.
          </em>
        </p>
      </div>

      <h2>Safety, Bleeding Risk and the Phase Boundary</h2>

      <div className="guiding-questions box-danger">
        <h3>Bleeding Risk: The Hard Stop On This Stack</h3>
        <p>
          Nattokinase (standing) and garlic (optional) are anti-platelet.
          Individually the effect is modest. Stacked daily it is real, and it
          compounds with anything else that thins the blood. Olive leaf is
          mildly anti-platelet as well. I used to keep all of them away from
          aspirin; I have relaxed that. Nattokinase and olive leaf run
          alongside low-dose aspirin without issue (aspirin only ever with a
          large meal, never on an empty stomach). Garlic, if you run it, is
          the one that still never does.
        </p>
        <h4>While the anti-platelet items are running, completely avoid</h4>
        <ul>
          <li>Aspirin with garlic (nattokinase and olive leaf may run with low-dose aspirin, taken only ever with a large meal)</li>
          <li>Ibuprofen and other NSAIDs</li>
          <li>Prescription anticoagulants</li>
          <li>Bromelain</li>
          <li>
            Omega-3 at 2 to 4 g (ordinary culinary intake is not the concern
            here)
          </li>
        </ul>
        <h4>The phase boundary</h4>
        <p>
          With garlic no longer standing, there is no standing phase boundary.
          The boundary is now just the note on the garlic entry above: if you
          run garlic as an optional extra, it does not overlap the refeed and{" "}
          <Link href="/t3-therapy">T3 therapy</Link>, where low-dose aspirin
          (only ever with a large meal) is a deliberate co-factor, and it comes
          down first when either starts. Nattokinase and olive leaf stay on
          through both phases if you are running them.
        </p>
        <p>
          Valacyclovir is the explicit carve-out and it does not come down here.
          For the chronically ill it is the core antiviral, it is not
          anti-platelet, and it keeps running straight through the refeed and
          the T3 phase. The refeed is the consolidation window, the stretch
          when viral reactivation is most likely, which is exactly why it
          joins on refeed day 3 (never earlier, never during a fast) and stays
          on through it.
        </p>
        <h4>Routine monitoring</h4>
        <p>
          Pull liver enzymes (ALT and AST) and kidney function (BUN and
          creatinine) every few months while the valacyclovir course is
          running. The
          point is to confirm the body is clearing the full stack cleanly, and
          to catch a trend early rather than a crisis late. Valacyclovir in
          particular is renally cleared, which makes kidney monitoring
          non-negotiable on a months-long course.
        </p>
      </div>

      <h2>Where the Doses Live</h2>
      <p>
        The full dose sheet for this stack is individualized and lives in the
        members portal, where it sits next to your own labs and can be adjusted
        against them. Members get the complete between-fasts sheet with amounts,
        frequencies and personal overrides, plus the ability to ask about their
        own case.{" "}
        <Link href="/membership">See what membership includes</Link>.
      </p>
      <p>
        <em>
          Medical caveat: valacyclovir, ivermectin and T3 are prescription
          medications. Every item on this page, prescription or not, is a
          decision to make with a physician who knows your history and your
          labs.
        </em>
      </p>

      <h2>Frequently Asked Questions</h2>
      <div className="guiding-questions box-info">
        {betweenFastsFaq.map((item) => (
          <div className="question-item" key={item.question}>
            <span className="question-label">{item.question}</span>
            {item.answer}
          </div>
        ))}
      </div>

      <RefeedPlanPromo source="between-fasts" />
      <GuidanceBox />

      <ReferencesSection
        refs={[
          {
            citation:
              "Bortoletto R, Comacchio C, Garzitto M, Piscitelli F, Balestrieri M, Colizzi M. Palmitoylethanolamide supplementation for human health: A state-of-the-art systematic review of Randomized Controlled Trials in patient populations. Brain, Behavior, & Immunity - Health, 2025;43:100927. PMID 39839988.",
            href: "https://doi.org/10.1016/j.bbih.2024.100927",
            note: "systematic review of 47 human randomized controlled trials; cited for PEA as researched for calming overactive microglial and mast-cell signaling",
          },
          {
            citation:
              "Avallone R, Zanoli P, Puia G, Kleinschnitz M, Schreier P, Baraldi M. Pharmacological profile of apigenin, a flavonoid isolated from Matricaria chamomilla. Biochemical Pharmacology, 2000;59(11):1387-1394. PMID 10751547.",
            href: "https://doi.org/10.1016/s0006-2952(00)00264-1",
            note: "preclinical only (rat tissue and in-vitro); cited for GABA-A benzodiazepine-site affinity alone. The same paper found no anxiolytic effect, so it is not evidence of a sleep or calming benefit",
          },
          {
            citation:
              "Ankri S, Mirelman D. Antimicrobial properties of allicin from garlic. Microbes and Infection, 1999;1(2):125-129. PMID 10594976.",
            href: "https://doi.org/10.1016/s1286-4579(99)80003-3",
            note: "mechanistic and in-vitro review; cited for antibacterial, antifungal and antiparasitic breadth only, not for antiviral efficacy",
          },
        ]}
      />
    </>
  );
}
