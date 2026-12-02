import type { Metadata } from "next";
import Link from "next/link";
import GuidanceBox from "@/components/GuidanceBox";
import JsonLd from "@/components/JsonLd";
import ProtocolFurtherReading from "@/components/ProtocolFurtherReading";
import { medicalWebPageLd } from "@/lib/structured-data";
import PaidContentBlock from "@/components/PaidContentBlock";
import MermaidCharts from "@/components/MermaidCharts";
import KeyTakeaways from "@/components/KeyTakeaways";
import RefeedPlanPromo from "@/components/RefeedPlanPromo";

export const metadata: Metadata = {
  title: "Long Covid Treatment Options: The Foundational Stack",
  description:
    "Long Covid treatment options: the short foundational stack (nattokinase and magnesium), mast cell (MCAS) and POTS support, lifestyle basics, and the common treatments such as LDN that are not part of the protocol. The floor to hold steady on while building toward the full Scorch Protocol.",
  alternates: { canonical: "https://scorchprotocol.com/long-covid-basics" },
};

const cascadeCollapse = `graph TD
  Start["SARS-CoV-2 Infection"] --> Spike["Spike protein PERSISTS in tissue<br/>(skull marrow, meninges, vasculature<br/>up to 4 years post-infection)"]

  Spike --> Mito["Mitochondrial damage<br/>(zombie mitochondria:<br/>damaged but not cleared)"]
  Spike --> Vasc["Endothelial dysfunction<br/>(impaired nitric oxide)"]
  Spike --> Immune["Chronic immune activation<br/>(Th2 dominance, MCAS priming)"]

  Mito --> Energy["Cellular ATP collapse"]
  Vasc --> Auto["Autonomic dysregulation"]
  Immune --> Latent["Latent virus reactivation<br/>(EBV, HHV-6, HSV)"]

  Energy --> Thyroid["T3 cannot enter cells<br/>(tissue-level resistance)"]
  Auto --> POTS["POTS<br/>(baroreceptor failure)"]
  Latent --> MCAS["MCAS<br/>+ histamine surges"]

  Thyroid --> Sym["The chronic state you live in"]
  POTS --> Sym
  MCAS --> Sym

  Sym --> S1["Fatigue / PEM"]
  Sym --> S2["Brain fog"]
  Sym --> S3["Insomnia"]
  Sym --> S4["Cold + low temp"]
  Sym --> S5["Recurring infections"]

  style Start fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1
  style Spike fill:#7f1d1d,stroke:#ef4444,stroke-width:2px,color:#fca5a5
  style Sym fill:#7c2d12,stroke:#f97316,stroke-width:3px,color:#fdba74`;

export default function LongCovidBasicsPage() {
  return (
    <>
      <JsonLd data={medicalWebPageLd({ name: "Long Covid Treatment Options: The Foundational Stack", description: "Long Covid treatment options: the short foundational stack (nattokinase and magnesium), mast cell (MCAS) and POTS support, lifestyle basics, and the common treatments such as LDN that are not part of the protocol. The floor to hold steady on while building toward the full Scorch Protocol.", path: "/long-covid-basics", breadcrumbName: "Long Covid Basics", about: ["Long COVID"] })} />
      <h1>Long Covid Treatment Options: The Foundational Stack</h1>

      <KeyTakeaways points={[
        "This page covers the foundational supportive-care stack most informed clinicians use for Long Covid: anti-inflammatories, micro-clot support, mast cell calming, and lifestyle basics. My own floor is short: nattokinase and magnesium daily, plus midday light and movement kept under a heart rate of 110.",
        "The basics manage symptoms but do not address the root drivers (viral persistence, mitochondrial damage, suppressed thyroid axis), so stopping the stack usually brings symptoms back.",
        "Several items here, including LDN, ivermectin, and sildenafil, require a prescriber or a pharmacist willing to work off-label. LDN, melatonin and the other common treatments listed below are not part of the protocol: I do not prescribe them.",
        "The Scorch Protocol targets the root cause; use this page as a starting floor while building toward it.",
      ]} />

      <div className="guiding-questions box-info">
        <h3>Read This First</h3>
        <p>
          The information on this page is the foundational supportive-care
          stack for Long Covid. It is what most informed clinicians and
          patient communities have converged on for managing the disease:
          reducing inflammation, breaking up micro-clots, calming mast cell
          activity, and supporting the immune system. It works. A lot of
          people feel meaningfully better on this stack and it is a solid
          floor to build from.
        </p>
        <p>
          <strong>It is not a cure.</strong> The basics manage the disease,
          often indefinitely. Most people who rely on this approach end up
          on a permanent stack of medications and supplements they cannot
          taper, because the underlying drivers (viral persistence in nerve
          and vascular tissue, mitochondrial damage, suppressed thyroid
          axis) have not been addressed. Stop the medications and the
          symptoms return.
        </p>
        <p>
          <strong>
            The Scorch Protocol is the more effective and more permanent
            solution.
          </strong>{" "}
          It is designed to remove the root cause through deep autophagy
          (dry fasting), restore metabolic capacity (T3 therapy), and
          rebuild from the ground up so you can come off the medication
          stack entirely. Use the basics on this page while you build
          toward the protocol, or as a starting point if you are not yet
          ready for fasting. The floor is optional: if you can go straight
          to preparation, skip it. Then graduate to the real fix.
        </p>
        <p>
          For the recovery roadmap see the{" "}
          <a href="/decision-tree">Decision Logic Tree</a>, the{" "}
          <a href="/dry-fasting">Dry Fasting</a> page,{" "}
          <a href="/t3-therapy">T3 Therapy</a>, and the{" "}
          <a href="/viral-reactivation">Viral Reactivation</a> deep-dive.
        </p>
      </div>

      <h2>The Cascade That Got You Here</h2>
      <p>
        Before reaching for any supplement or medication, it helps to see
        the chain. Long Covid is not a single problem you can hit with a
        single tool. It is a cascade collapse with multiple parallel paths,
        all running from the same upstream source. This cascade is the Long
        Covid face of a broader pattern, cells stuck in their own danger
        response, and the{" "}
        <Link href="/healing-cycle">healing cycle page</Link> explains why that
        sets the order of the protocol.
      </p>

      <div style={{ margin: "1.5rem 0" }}>
        <MermaidCharts charts={[cascadeCollapse]} />
        <p style={{ fontSize: "0.9rem", color: "#888", marginTop: "0.5rem", fontStyle: "italic", textAlign: "center" }}>
          The basics on this page target the SYMPTOM tier at the bottom. The Scorch Protocol targets the spike protein at the top and reverses the cascade from the source.
        </p>
      </div>

      <h2>First-Line Daily Foundations</h2>
      <p>
        My floor is short: two supplements daily (nattokinase and
        magnesium, with the amounts set per case), midday light,
        and movement kept under a heart rate of 110. They are
        well-tolerated, broadly anti-inflammatory,
        and address the three main mechanical drivers (immune
        dysregulation, micro-clotting, oxidative stress). Escalate slowly:
        add anything further only after six to eight weeks without
        progress. There is no daily intermittent fasting on the floor; in my
        experience the people who respond best to this protocol are often
        already worn down by years of fasting.
      </p>

      <div className="guiding-questions box-info">
        <h3>The Daily Stack</h3>
        <div className="question-item">
          <span className="question-label">Nattokinase</span>
          Once daily, on an empty
          stomach. A fibrinolytic enzyme that breaks down the abnormal
          micro-clots and viral biofilms associated with spike protein
          persistence. Taken with food, the enzyme is spent digesting meal
          protein instead of reaching the bloodstream to do that work. Hold
          48 hours before any surgical procedure, and not with blood
          thinners or a bleeding disorder.
        </div>
        <div className="question-item">
          <span className="question-label">Magnesium</span>
          Daily. Glycinate or threonate forms have the best
          tolerability and brain penetration. Stabilizes the nervous
          system, supports sleep, reduces muscle tension.
        </div>
        <div className="question-item">
          <span className="question-label">Vitamin D + K2 (not a floor item on its own)</span>
          I add vitamin D with K2 (MK-7) while something is speeding the
          metabolism up: a T3 course, hGH, or low-dose aspirin (only ever
          with a large meal). The main job is to push the calcium back into
          the bones; it also modulates immune function. If you test 25-OH
          vitamin D, every 3 months is enough, and 60 to 80 ng/mL is the
          target I use.
        </div>
        <div className="question-item">
          <span className="question-label">Sunlight / Photobiomodulation</span>
          30 minutes of midday outdoor sunlight, at minimum 3 times per
          week. Free, well-established mitochondrial signal. Red-light
          therapy panels work as a substitute when sunlight is unavailable.
        </div>
        <div className="question-item">
          <span className="question-label">Movement, Capped at HR &lt;110 bpm</span>
          No exercise that triggers post-exertional malaise. Walks, gentle
          yoga, and stretching only until your symptom load improves.
          Pushing past your tolerance reliably crashes you for days or
          weeks. Pacing is a non-negotiable discipline.
        </div>
        <div className="question-item">
          <span className="question-label">Nervous System Regulation</span>
          Vagal exercises, breathwork, polyvagal therapy, daily meditation.
          Non-pharmacological and consistently underrated. The autonomic
          nervous system drives a lot of the worst symptoms (POTS, sleep,
          GI, anxiety) and direct training meaningfully shifts it.
        </div>
      </div>

      <div className="guiding-questions box-info">
        <h3>No Longer in the Daily Stack</h3>
        <p>
          These used to sit in this stack and no longer do. The notes stay
          here for reference; none of them is part of the floor.
        </p>
        <div className="question-item">
          <span className="question-label">Ivermectin (A Per-Case Add-On, Not the Floor)</span>
          Ivermectin belongs to the viral and parasite add-on, beside
          valacyclovir, set per case with me. Where it is used in a fasting
          cycle it runs from refeed day 2 to about day 16, and the
          antiparasitic course runs between fasts; who, how long and how much
          are per case. The dose is set with your prescriber; take it with a
          fatty meal for absorption.
          Binds spike protein and aids in its clearance. Independently
          anti-inflammatory.
        </div>
        <div className="question-item">
          <span className="question-label">Low-Dose Methylene Blue (Per Case, Not the Floor)</span>
          In the protocol it is the energy pair with ethyl pyruvate in refeed
          days 1 to 7, set per case with me.
          Strictly individualized: the amount is worked out case by case, not a
          fixed number. Mitochondrial electron-transport support. Not with an
          SSRI, SNRI or MAOI (serotonin syndrome risk), or with G6PD
          deficiency, without me.
        </div>
        <div className="question-item">
          <span className="question-label">Resveratrol or Combination Flavonoid (Optional)</span>
          No longer part of the floor. Daily, if you use it. Anti-inflammatory and sirtuin-supportive. If substituting a
          quercetin combination (often with bromelain), quercetin follows its
          own dosing, not resveratrol&rsquo;s.
        </div>
        <div className="question-item">
          <span className="question-label">Probiotics + Prebiotics (Optional)</span>
          No longer part of the floor. Daily, if you use them. Multi-strain probiotic plus a prebiotic fiber source.
          Repairs gut barrier function, which is commonly disrupted in
          Long Covid and feeds back into systemic inflammation.
        </div>
      </div>

      <h2>Symptom-Specific Add-Ons</h2>
      <p>
        Layer these on top of the daily stack based on which symptoms are
        dominant for you. It is common to have several of these clusters
        active at once.
      </p>

      <div className="guiding-questions box-info">
        <h3>Targeted Support by Symptom</h3>
        <div className="question-item">
          <span className="question-label">Mast Cell Activation / Histamine Flares</span>
          An H1 antihistamine (cyproheptadine first, my pick; cetirizine,
          loratadine or another over-the-counter H1 daily as the fallback
          when it cannot be obtained), H2 blocker
          (famotidine twice daily), quercetin twice daily, luteolin if
          available, with the amounts set with your prescriber. Trial a
          low-histamine diet
          for 2 to 4 weeks. Symptoms include flushing, hives, food
          sensitivities, racing heart after meals.
        </div>
        <div className="question-item">
          <span className="question-label">Micro-clots / Hypercoagulability</span>
          Nattokinase (already in daily stack) plus bromelain twice daily.
          Lumbrokinase is an alternative if nattokinase causes stomach upset.
          Add omega-3 (EPA/DHA).
        </div>
        <div className="question-item">
          <span className="question-label">POTS / Dysautonomia</span>
          Extra salt and oral electrolytes (a very common tool for keeping
          POTS manageable; it is trial and error, and you will know if you
          need it), compression garments to mid-thigh, slow position changes (sit on
          edge of bed for 60 seconds before standing). Gentle vagal
          exercises (humming, gargling, cold face splash). If tachycardia
          is severe, ivabradine or a low-dose beta-blocker helps and is
          worth running past me with your own numbers. In my experience POTS
          is a reason to fast, not a reason to hold back; see the{" "}
          <a href="/dry-fasting-for-pots">POTS page</a> and the{" "}
          <a href="/decision-tree">Decision Logic Tree</a> for fasting
          considerations specific to POTS.
        </div>
        <div className="question-item">
          <span className="question-label">Brain Fog / Cognitive Symptoms</span>
          Optional, not part of the floor. Low-dose methylene blue (per case,
          see above), Lion&rsquo;s Mane
          mushroom daily, omega-3 (EPA/DHA) at higher doses. Sleep quality
          matters more than any nootropic.
        </div>
        <div className="question-item">
          <span className="question-label">Fatigue / Post-Exertional Malaise</span>
          Pacing with strict heart-rate cap is the most powerful
          intervention. Add CoQ10 (ubiquinol form preferred) alongside the
          magnesium (already in stack). Resist the urge to push through good
          days.
        </div>
        <div className="question-item">
          <span className="question-label">Sleep Disruption</span>
          Optional, not part of the floor. Magnesium glycinate (already in
          stack). Slow-release melatonin and LDN, which many people already
          take and which often improve sleep architecture, are common in
          chronic illness but not part of the protocol (see below). Standard sleep hygiene
          (consistent schedule, dark room, no screens 1 hour before bed,
          cool bedroom) matters more than any supplement.
        </div>
        <div className="question-item">
          <span className="question-label">GI Symptoms (Bloating, IBS, Sensitivities)</span>
          Optional, not part of the floor. Probiotics + prebiotics (optional,
          above), bromelain with
          meals, low-FODMAP trial for 4 to 6 weeks if bloating is
          dominant. Always address mast cell activation in parallel
          because the gut and mast cells drive each other.
        </div>
      </div>

      <h2>Common in Chronic Illness, Not Part of the Protocol</h2>
      <p>
        Many people arrive already taking these, and for some they seem to
        work. I do not prescribe them, and the protocol does not need them.
        If one helps you, it goes on your medication and supplement list at
        screening like everything else. The notes below describe what each
        one is used for; they are not my recommendation.
      </p>

      <div className="guiding-questions box-info">
        <h3>What Many People Already Take</h3>
        <div className="question-item">
          <span className="question-label">Low-Dose Naltrexone (LDN)</span>
          The dose is set with your prescriber and taken at night.
          Anti-inflammatory,
          neuromodulating, and pain-modulating. Often improves sleep on its
          own. Requires a compounding pharmacy and a prescriber willing to
          script off-label.
        </div>
        <div className="question-item">
          <span className="question-label">Melatonin</span>
          Taken before bed. Strong antioxidant, anti-inflammatory, and
          sleep-restoring. Slow-release form is preferred for sustained
          overnight effect.
        </div>
        <div className="question-item">
          <span className="question-label">N-Acetylcysteine (NAC)</span>
          Daily. Glutathione precursor, mucolytic,
          anti-inflammatory. Useful when oxidative stress markers are
          elevated or persistent respiratory symptoms remain.
        </div>
        <div className="question-item">
          <span className="question-label">Omega-3 Fatty Acids (Higher Dose)</span>
          EPA/DHA daily. Anti-inflammatory baseline. If already
          on for micro-clots, this is the same dose, not additive.
        </div>
        <div className="question-item">
          <span className="question-label">L-Arginine + L-Citrulline</span>
          Nitric oxide support. Improves endothelial function and
          microcirculation. Avoid if active herpesvirus reactivation is
          present (arginine fuels viral replication, see the{" "}
          <a href="/viral-reactivation">Viral Reactivation</a> page).
        </div>
        <div className="question-item">
          <span className="question-label">Sildenafil (Off-Label, Low-Dose)</span>
          Endothelial repair and microcirculation. Requires a willing
          prescriber. Often paired with L-arginine/citrulline above.
        </div>
        <div className="question-item">
          <span className="question-label">Vitamin C</span>
          Oral, in divided doses through the day. IV vitamin C in severe
          cases via specialist clinic.
        </div>
        <div className="question-item">
          <span className="question-label">Spermidine</span>
          Daily as a supplement, or wheat germ as a dietary source. Supports
          autophagy at a low daily level.
        </div>
        <div className="question-item">
          <span className="question-label">Black Seed Oil (Nigella sativa)</span>
          Twice daily. Broad anti-inflammatory and mild antiviral
          activity.
        </div>
      </div>

      <h2>Why This Is Not the Full Answer</h2>
      <div className="guiding-questions box-info">
        <h3>The Ceiling of the Basics, and the Path Past It</h3>
        <p>
          Everything on this page reduces symptoms and inflammation. Almost
          none of it addresses the root drivers: viral persistence in
          nerve and vascular tissue, mitochondrial damage, the suppressed
          thyroid axis that locks the whole system in a low-energy state,
          and the lack of deep autophagic clearance. Symptom management
          can hold you steady, but it cannot finish the job. You either
          stay on the stack or the symptoms come back.
        </p>
        <p>
          The Scorch Protocol is built around removing those root drivers:
        </p>
        <ul>
          <li>
            <a href="/dry-fasting">Dry fasting</a> drives the deepest
            autophagy the human body is capable of, clearing viral
            reservoirs and damaged mitochondria from the inside out.
          </li>
          <li>
            The <a href="/refeeding">water fast bridge and controlled
            refeed</a> guard the consolidation window, refeed days 1 to 14,
            so the cleared reservoirs do not get re-seeded.
          </li>
          <li>
            <a href="/viral-reactivation">Antiviral coverage</a> holds the line
            during the transition: L-lysine for everyone from the first water
            day; valacyclovir, core for the chronically ill, starting on
            refeed day 3 at the earliest and never during the fast itself,
            dry or water, and for most people with chronic illness or long
            Covid running on between fasts; ivermectin beside it as an
            optional add-on, per case, a supportive antiviral and the
            antiparasitic; and monolaurin and olive leaf only as the much
            weaker fallback for someone who cannot get valacyclovir or will
            not take it.
          </li>
          <li>
            <a href="/t3-therapy">T3 therapy</a>, for the person still cold
            and exhausted after the refeed, set case by case, restores the
            suppressed thyroid axis and the cellular energy floor, so the
            immune system can finish its repair work.
          </li>
          <li>
            Regeneration, three to six months of steady reverse dieting with
            no fasts, rebuilds once the urgent problems are fixed or the
            cycles have stopped helping.{" "}
            <a href="/hgh-therapy">hGH therapy</a> is its optional
            accelerator, rebuilding tissue at the structural level: hard to
            obtain, so not required, and in my experience it almost always
            helps when used correctly.
          </li>
        </ul>
        <p>
          If you start with the basics on this page, you are doing the
          right thing. Just understand the ceiling. When you are stable
          enough, the protocol is the next step. The goal is to taper the
          daily medication stack off over the months after the cycles, with
          your prescriber. That is the difference between management and
          recovery.
        </p>
        <p>
          Start with the <a href="/decision-tree">Decision Logic Tree</a>{" "}
          to see where you are in the protocol and what your next step
          should be.
        </p>
        <p>
          Once you have completed a cycle (a fast, the refeed and at least a
          month to recalibrate, a 30-day T3 course if you need one, and two
          weeks after the last dose before the next fast), the
          standing daily stack for the eating weeks between fasts is on the{" "}
          <Link href="/between-fasts">Between Fasts</Link> page.
        </p>
      </div>

      <RefeedPlanPromo source="long-covid-basics" />
      <GuidanceBox />
      <PaidContentBlock
        sectionSlug="long-covid-basics"
        sectionTitle="Dealing with Long Covid Basics"
      />

      <ProtocolFurtherReading protocolSlug="long-covid-basics" />
    </>
  );
}
