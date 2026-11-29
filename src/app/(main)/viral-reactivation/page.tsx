import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import GuidanceBox from "@/components/GuidanceBox";
import JsonLd from "@/components/JsonLd";
import { medicalWebPageLd } from "@/lib/structured-data";
import PaidContentBlock from "@/components/PaidContentBlock";
import MermaidCharts from "@/components/MermaidCharts";
import KeyTakeaways from "@/components/KeyTakeaways";
import RefeedPlanPromo from "@/components/RefeedPlanPromo";
import ReferencesSection from "@/components/ReferencesSection";

export const metadata: Metadata = {
  title: "Viral Reactivation",
  description:
    "The deepest dive into viral reactivation in chronic illness: why dry fasting protects you and the refeed window puts you at maximum risk, and how to bridge it safely with water fasting, lysine, and antivirals that continue through the whole refeed.",
  alternates: { canonical: "https://scorchprotocol.com/viral-reactivation" },
};

const reactivationCascade = `graph TD
  Start["DRY FAST<br/>Body biologically hostile to viral replication"] --> Defenses["4 Active Antiviral Defenses<br/>• Autophagy clears infected cells<br/>• Ketones starve viral metabolism<br/>• mTOR shutdown blocks viral protein synthesis<br/>• NK cells + stem cell immune renewal"]

  Defenses --> Refeed["REFEED BEGINS"]

  Refeed --> Vuln["5 Simultaneous Vulnerabilities Open"]

  Vuln --> V1["mTOR roars back<br/>(viral replication signal returns)"]
  Vuln --> V2["Autophagy shuts off<br/>(cleanup crew clocks out)"]
  Vuln --> V3["T-cells still in bone marrow<br/>(surveillance physically absent)"]
  Vuln --> V4["Cortisol still elevated<br/>(herpes trigger active)"]
  Vuln --> V5["T3 still crashed<br/>(antiviral interferon weakened)"]

  V1 --> Choice{"Antiviral stack<br/>covering the whole refeed?"}
  V2 --> Choice
  V3 --> Choice
  V4 --> Choice
  V5 --> Choice

  Choice -->|YES: L-lysine from water day 1, valacyclovir from refeed day 3 at the earliest, never in a fast, ivermectin per case| Safe["Window closed safely<br/>Gains locked in"]
  Choice -->|NO: unprotected refeed| Bad["Virus reactivates AND EXPANDS<br/>Seeds new ganglia and tissue<br/>Patient ends MORE broadly infected<br/>than starting baseline"]

  style Defenses fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#86efac
  style Refeed fill:#7c2d12,stroke:#f97316,stroke-width:2px,color:#fdba74
  style Vuln fill:#713f12,stroke:#eab308,stroke-width:2px,color:#fde047
  style Safe fill:#14532d,stroke:#22c55e,stroke-width:3px,color:#86efac
  style Bad fill:#7f1d1d,stroke:#ef4444,stroke-width:4px,color:#fca5a5`;

const pathogenStack = `graph TB
  Core["CORE SCORCH PROTOCOL<br/>The fasting cycles; T3 and hGH case by case"]

  Core -.->|runs alongside the cycles| AV["ANTIVIRAL LAYER<br/>L-lysine from water day 1, everyone<br/>Valacyclovir from refeed day 3 at the earliest, never in a fast<br/><br/>CORE, CHRONICALLY ILL: Valacyclovir<br/>(for most, kept running between fasts)<br/>PER CASE: Ivermectin, refeed day 2 to about 16<br/>FALLBACK, MUCH WEAKER: Monolaurin, Olive Leaf<br/>OPTIONAL: Elderberry"]

  Core -.->|runs alongside the cycles| AF["ANTIFUNGAL LAYER<br/>If fungal-focused patient<br/><br/>PRIMARY: Fluconazole<br/>REJECTED: Itraconazole (too strong)<br/>REJECTED: Natural antifungals (too weak)"]

  Core -.->|runs alongside the cycles| AP["ANTIPARASITIC LAYER<br/>Per case<br/><br/>PRIMARY: Ivermectin (double duty)<br/>SYNERGY: Ivermectin + Dry Fasting<br/>REJECTED: Natural antiparasitics (too weak)"]

  Core -.->|runs alongside the cycles| IR["IMMUNE REBUILD LAYER<br/>Distinct from pathogen kill<br/><br/>PER CASE, NEVER BEFORE<br/>REFEED DAY 8: Thymalin<br/>(Tα1 retired: in my experience<br/>it can hypersensitize immune cells)"]

  style Core fill:#7c2d12,stroke:#e85d04,stroke-width:3px,color:#fdba74
  style AV fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1
  style AF fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1
  style AP fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1
  style IR fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1`;

export default function ViralReactivationPage() {
  return (
    <>
      <JsonLd data={medicalWebPageLd({ name: "Viral Reactivation", description: "The deepest dive into viral reactivation in chronic illness: why dry fasting protects you and the refeed window puts you at maximum risk, and how to bridge it safely with water fasting, lysine, and antivirals that continue through the whole refeed.", path: "/viral-reactivation", breadcrumbName: "Viral Reactivation", about: ["Long COVID", "Epstein-Barr virus infection", "Herpes simplex"] })} />
      <h1>Viral Reactivation</h1>
      <KeyTakeaways points={[
        "The dry fast is actually the safest period for your immune system: autophagy, ketones, mTOR suppression, and NK cell activity all work against viral replication.",
        "The danger window is the refeed, not the fast. In the first 24 to 72 hours after breaking the fast, the four defenses come down and five vulnerabilities open at once.",
        "An unprotected refeed can leave you more broadly infected than when you started, because cleared viral reservoirs get re-seeded in new nerve tissue.",
        "The bridge strategy (dry fast to water fast to protected refeed) puts L-lysine in place before food: it comes back on water day 1, for everyone. For the chronically ill, valacyclovir is core: it joins on refeed day 3 at the earliest (never during a fast), runs to day 10 at the least, and for most people with chronic illness or long Covid keeps running between fasts, in my experience for some up to a year. Monolaurin and olive leaf are the much weaker fallback for anyone who cannot get valacyclovir or will not take it. T3 is deliberately held until at least a month after the fast, so antivirals, not T3, are what guard the consolidation window (what I used to call the vulnerability window).",
        "In the refeed, escalate antivirals immediately if you feel tingling at a previous outbreak site, new nerve-territory pain, or a sudden return of pre-protocol fatigue: the valacyclovir amount goes up, set per case.",
        "If that tingling arrives while you are still fasting, dry or water, a mild flare is not a reason to stop: stopping breaks the whole cycle of healing, and viral reactivation is dealt with in the refeed. Valacyclovir still never goes into a fasting body (refeed day 3 at the earliest), because it is renally cleared and a fasting body, even a water-fasting one, cannot clear it. A flare that feels really bad is handled like anything else that feels really bad in a fast: break it.",
        "Reactivation has five windows, not one: fast days 1 to 3, the first refeed week (the consolidation window's first seven days), the T3 ramp, the T3 taper and the trough after it, and the hGH wean. The same prodrome checklist runs at every one and you keep logging your readings whether or not you feel anything, but inside the fast a mild flare is noted, not acted on: the action comes in the refeed.",
        "The antiviral stack runs through the T3 taper: L-lysine and valacyclovir (never during a fast, refeed day 3 at the earliest). For the chronically ill, valacyclovir is already running between fasts and simply continues; anyone who stopped it after the refeed restarts it at the first taper step and runs it until a week after the last T3 dose, longer if waking temperature has not settled back to baseline. I have seen the T3 ramp trigger HSV in many cases, while the published cell work points at the hormone drop, so both ends of the course are covered.",
      ]} />
      <p>
        <strong>
          This is the most overlooked danger in chronic illness recovery, and
          it is not where you think it is.
        </strong>{" "}
        The popular fear is that fasting itself reactivates dormant viruses
        like herpes (HSV-1, HSV-2), shingles (VZV), Epstein-Barr (EBV), and the
        HHV-6/7 family. The truth is the opposite. The dry fast is the safest
        period your immune system experiences all year. The danger window
        opens the moment you break it.
      </p>
      <p>
        For someone with Long Covid, ME/CFS, post-mono fatigue, or unexplained
        chronic illness, this single insight separates a successful recovery
        from a setback that can last months. The protocol must be built around
        the consolidation window, not just the fast itself.
      </p>

      <div className="guiding-questions box-danger">
        <h3>The Counterintuitive Truth, In One Sentence</h3>
        <p>
          During the dry fast, your body becomes biologically hostile to viral
          replication. The moment you refeed, that hostility collapses faster
          than your immune system can rebuild. Any virus you have spent the
          fast suppressing now has a multi-day window to replicate, refill
          eradicated reservoirs, and infect entirely new nerve cells before
          you have any defence in place.
        </p>
      </div>

      <div style={{ margin: "2rem 0" }}>
        <MermaidCharts charts={[reactivationCascade]} />
        <p style={{ fontSize: "0.9rem", color: "#888", marginTop: "0.5rem", fontStyle: "italic", textAlign: "center" }}>
          The full reactivation cascade. The fasted state is safe. The refeed window is where everything can come apart if L-lysine is not in place before the first calorie returns and, for the chronically ill, valacyclovir does not follow on refeed day 3 (never earlier, never during a fast).
        </p>
      </div>

      <h2>Why You Are Almost Untouchable During the Dry Fast</h2>
      <p>
        Picture a fortified city under siege. The food stores are locked, the
        wells are dry, the gates are sealed, and patrols sweep every street.
        That is what your body looks like to a virus on Day 3 of a dry fast.
        Four overlapping systems make viral replication mechanically and
        metabolically near-impossible during the fasted state.
      </p>

      <div className="guiding-questions box-success">
        <h3>The Four Layers of Anti-Viral Defence That Activate During a Dry Fast</h3>
        <div className="question-item">
          <span className="question-label">1. Autophagy clears infected cells from the inside out</span>
          Autophagy is your body&rsquo;s &ldquo;self-eating&rdquo; recycling
          program. Viruses hide inside cells precisely because immune cells
          can&rsquo;t see them there. Autophagy bypasses that. It identifies
          damaged or virus-occupied cellular machinery and digests it. Beth
          Levine&rsquo;s landmark work established autophagy as a primary
          innate antiviral defence (Levine et al., 2011, <em>Nature</em>).
          Dry fasting drives autophagy harder than any other intervention
          because it removes both the food signal and the water signal at the
          same time, sending a maximal &ldquo;clean house&rdquo; instruction
          to every cell. Latent HSV, EBV, and HHV-6 sitting inside ganglion
          and immune cells are physically removed in this state.
        </div>
        <div className="question-item">
          <span className="question-label">2. Ketones starve viruses of the metabolism they need</span>
          By Day 2 your body has switched from burning glucose to burning
          ketones (β-hydroxybutyrate). Most pathogenic viruses are obligate
          glucose users; their replication enzymes depend on the glycolytic
          pathway. Ketone metabolism doesn&rsquo;t feed them. β-hydroxybutyrate
          also has direct signalling effects: it inhibits the NLRP3
          inflammasome (Youm et al., 2015, <em>Nature Medicine</em>) and
          shifts the cellular environment in ways that suppress viral protein
          synthesis. The deeper the ketosis, the more hostile the territory.
        </div>
        <div className="question-item">
          <span className="question-label">3. mTOR shutdown removes the growth signal viruses depend on</span>
          This is the most underappreciated mechanism. Viruses don&rsquo;t make
          their own protein synthesis machinery. They hijack yours. The master
          switch for protein synthesis is a pathway called mTOR. Fasting
          (especially dry fasting) suppresses mTOR profoundly. Without mTOR
          activation, cap-dependent translation stops, and viral proteins
          cannot be assembled efficiently. This is why rapamycin (a drug that
          blocks mTOR) has well-documented antiviral properties. A dry fast is
          a free, total-body rapamycin signal.
        </div>
        <div className="question-item">
          <span className="question-label">4. Natural Killer (NK) cells get activated and stem cells regenerate the immune system</span>
          Cheng et al. (2014, <em>Cell Stem Cell</em>) showed that prolonged
          fasting triggers haematopoietic stem cell self-renewal: the body
          starts rebuilding the immune system from scratch. NK cells, the
          first-line patrol that destroys virus-infected cells before adaptive
          immunity is even involved, become more active relative to the
          ambient viral load. Your immune system isn&rsquo;t weakened during
          the fast in the way most people think. It&rsquo;s being restructured
          and concentrated where it matters.
        </div>
      </div>

      <p>
        On top of all four mechanisms, dehydration itself concentrates
        antimicrobial peptides in tissue and blood. Less water means higher
        local concentrations of the molecules that kill pathogens. The
        protective barrier is multi-layered, redundant, and active in every
        compartment of the body simultaneously. This is why, in my
        experience, most people get through a dry fast with no viral flare
        even when they&rsquo;ve had monthly outbreaks for years.
      </p>

      <h2>The Refeed: When the Walls Come Down All at Once</h2>
      <p>
        Now picture that fortified city, but every defence drops in the same
        hour the supply caravan arrives at the gates. Food, water, fuel:
        everything pours back in. The patrols haven&rsquo;t restocked. The
        wells haven&rsquo;t been re-secured. And anything that survived inside
        the walls now has all the resources it needs to expand.
      </p>
      <p>
        The dry fast suppressed the virus. The refeed un-suppresses it,
        catastrophically and quickly, while the immune system is still
        rebuilding. Five things happen in parallel during the first 24 to 72
        hours after breaking the fast, and each of them, on its own, would be
        a viral reactivation risk. Together they create a window of near-zero
        antiviral capacity.
      </p>

      <div className="guiding-questions box-danger">
        <h3>The Five Vulnerability Mechanisms in the Refeed Window</h3>
        <div className="question-item">
          <span className="question-label">1. mTOR roars back on within hours</span>
          The first calories (even kompot or coconut water) send an insulin and
          amino acid signal that switches mTOR back on. Cap-dependent translation
          resumes. Cellular protein synthesis resumes. And so does viral
          protein synthesis, on the same machinery, at the same time. Any
          virus that was sitting dormant during the fast now has the green
          light to replicate. This is why mTOR-active states (post-meal,
          post-exercise, glucose-fed) are the moments viruses prefer.
        </div>
        <div className="question-item">
          <span className="question-label">2. Autophagy shuts off as soon as you eat</span>
          The signal that drove autophagy was nutrient absence. The moment
          calories return, autophagy is downregulated within hours. The
          house-cleaning crew clocks out. Any newly emerging viral particles
          are no longer being mopped up at the cellular level.
        </div>
        <div className="question-item">
          <span className="question-label">3. Circulating immune cells haven&rsquo;t returned to the bloodstream yet</span>
          Nagai et al. (2019, <em>Immunity</em>) demonstrated that fasting
          relocates memory T cells out of circulation and into the bone
          marrow. CD8+ T cells (the patrols that contain herpes virus
          reactivation in healthy people within 12 to 24 hours) take days to
          fully redistribute back into the blood after refeeding starts.
          During that lag, the surveillance system is physically not where
          it needs to be.
        </div>
        <div className="question-item">
          <span className="question-label">4. Cortisol is still elevated and is the canonical herpes trigger</span>
          Cortisol peaks late in a dry fast and stays elevated for days into
          the refeed. Padgett et al. (1998, <em>PNAS</em>) showed in mice
          that the only requirement to trigger HSV-1 reactivation was a
          glucocorticoid spike. Adrenalectomy abolished the effect, proving
          cortisol was the trigger. Sainz et al. (2001, <em>Journal of
          Medical Virology</em>) showed the same effect with synthetic
          glucocorticoids in neuronal culture. The exact stress signal that
          tells latent herpesviruses to wake up is at peak intensity in the
          refeed window.
        </div>
        <div className="question-item">
          <span className="question-label">5. T3 has crashed and antiviral immune signalling is blunted</span>
          Free T3 drops about 25% by Day 3 of an absolute fast (Khoroshilov
          fasting study). Reverse T3 rises 56%. T3 directly potentiates Type I
          interferon signalling and NK cell killing capacity (De Vito et al.,
          2011, <em>Thyroid</em>). In my model, the interferon response is the
          immune arm that controls latent viruses specifically, and it depends
          on T3 to run at full strength. Low T3 = blunted antiviral response,
          exactly when you need it most, though raising T3 again is no
          all-clear: the T3 ramp is itself a watch window (see{" "}
          <a href="#five-windows">Five Windows, One Watch</a>).
        </div>
      </div>

      <h2>Why a Reactivation in the Refeed Window Is Worse Than a Normal Outbreak</h2>
      <p>
        Most people have had a cold sore. Most people don&rsquo;t panic about
        them because in a healthy person the immune system contains the
        outbreak in 12 to 24 hours, the lesion stays small, and the viral pool in
        the ganglion gets topped back up but doesn&rsquo;t expand. What
        happens during a refeed reactivation is fundamentally different, and
        much more dangerous in a chronically ill body.
      </p>

      <div className="guiding-questions box-info">
        <h3>What Actually Happens When a Virus Reactivates in the Refeed Window</h3>
        <div className="question-item">
          <span className="question-label">The dry fast eradicated the virus from many of its hiding places</span>
          Autophagy reaches latent reservoirs that drug therapy cannot. Many
          ganglion cells, immune cells, and tissue niches that previously
          carried latent virus have been cleared. This is the upside of the
          fast.
        </div>
        <div className="question-item">
          <span className="question-label">The remaining virus, now liberated, has a multi-day open road</span>
          The cells the virus was hiding in have died (autophagic clearance).
          The viral particles that were inside those cells have been released.
          In a normal state, immune surveillance would mop them up. In the
          refeed window, surveillance is physically absent. Those particles
          have hours to find new host cells.
        </div>
        <div className="question-item">
          <span className="question-label">The virus refills cleared reservoirs AND seeds new ones</span>
          This is the part most clinicians miss. Without immune containment,
          the virus doesn&rsquo;t just return to its old territory. It can
          enter ganglia and tissue regions it never previously occupied. A
          patient who entered the protocol with HSV-1 in the trigeminal
          ganglion can finish a reckless refeed with HSV-1 also seeded in
          spinal ganglia, sacral ganglia, or peripheral nerves. The fast made
          the patient cleaner; the unprotected refeed made them
          <strong> more broadly infected than when they started</strong>.
          This is the worst-case outcome and it is preventable.
        </div>
        <div className="question-item">
          <span className="question-label">In Long Covid / ME-CFS this becomes catastrophic</span>
          Gold et al. (2021, <em>Pathogens</em>) found 66% of Long Covid
          patients show active EBV reactivation, correlating with
          physiological stress events. The Long Covid patient is starting the
          refeed with a higher baseline viral load than a healthy person, a
          weaker baseline antiviral immune system, and (often) spike protein
          persistence in vascular and nerve tissue (Rong et al., 2024). The
          consolidation window is exponentially more dangerous in this
          population. A botched refeed can produce a 6-month crash that wipes
          out everything the fast achieved.
        </div>
      </div>

      <h2 id="bridge">The Bridge Strategy: Dry Fast → Water Fast → Protected Refeed</h2>
      <p>
        The Scorch Protocol does not exit the dry fast directly into eating.
        It bridges through a water fast specifically so the consolidation
        window is guarded before food returns. This is the single most
        important structural decision in the protocol and the reason it
        differs from every recreational fasting program online.
      </p>

      <div className="guiding-questions box-info">
        <h3>What the Water Fast Bridge Accomplishes</h3>
        <div className="question-item">
          <span className="question-label">Rehydrates organs while keeping you in ketosis</span>
          Plain water rehydrates the kidneys, liver, brain, and intestines so
          they can metabolise oral medications and supplements. But because
          there are still no calories, mTOR stays suppressed, autophagy stays
          active, and ketones stay elevated. You are still in the protective
          siege state. You just have working organs again.
        </div>
        <div className="question-item">
          <span className="question-label">Lets L-lysine return before food does, and extends the fast</span>
          You cannot safely take oral acyclovir, valacyclovir, or L-lysine
          during a dry fast. Without renal water flow, the dosing window and
          clearance kinetics are wrong, and you risk concentrated toxicity.
          The water bridge rehydrates the organs, extends the protective
          fasting state, and lets L-lysine come back on water day 1. What it
          does not do is clear the way for prescription antivirals. Water
          fasting still purges water through the kidneys, so the body stays
          systemically dehydrated even on the water days, and electrolytes
          (not recommended in general on the water days) would not fix it.
          Valacyclovir waits for the refeed: day 3 at the earliest, after two
          days of eating with heavy rehydration. (T3 is not part of this
          bridge either. It is held back until at least a month after the
          fast ends.)
        </div>
        <div className="question-item">
          <span className="question-label">Gives the immune system several days to start redistributing back to circulation</span>
          T-cells and monocytes begin returning to the bloodstream during the
          water fast phase, before food signals trigger mTOR. By the time you
          take your first calories, baseline immune surveillance is materially
          better than it would have been on a hard refeed.
        </div>
        <div className="question-item">
          <span className="question-label">Cortisol begins to descend</span>
          Water intake reduces the perceived stress signal compared to dry
          fasting. Cortisol begins its descent from peak. The herpes
          reactivation trigger weakens before the refeed even starts.
        </div>
      </div>

      <h2>The Pharmacological Stack for the Consolidation Window</h2>
      <p>
        Nothing oral runs during the dry fast itself, and the water bridge
        brings back only L-lysine; why a renally cleared drug still has to
        wait is set out under <a href="#bridge">the bridge strategy</a>{" "}
        above. So you build your defensive walls in stages and keep them
        standing through the whole refeed, not just on day one. The first
        wall is antiviral pressure, and it goes up in two steps: L-lysine
        from water day 1, for everyone, then, for the chronically ill,
        valacyclovir as the core antiviral (never during a fast, dry or
        water; earliest refeed day 3), run to refeed day 10 at the least and,
        for most people with chronic illness or long Covid, held through the
        calorie climb and the months between fasts, in my experience for some
        up to a year. It stops before every fast. If valacyclovir cannot be
        obtained, or you truly will not take it, monolaurin and olive leaf
        stand in from the first meal: the much weaker alternative, not an
        equal one. For a parasite or a stubborn viral picture, ivermectin
        runs beside the valacyclovir, per case, from refeed day 2 to about
        day 16: a supportive antiviral (it calms the nervous system and
        inflammation and may mildly inhibit viral entry) and, more
        importantly, the antiparasitic, working in synergy with the fast
        itself. The second wall, immune rebuilding with a
        thymic peptide (Thymalin), is a special case I set with people
        individually, never a general recommendation and never before refeed
        day 8 (Thymus Alpha-1 has been retired from the protocol, see the
        note below). Through
        the first seven days of refeeding you also add a case-by-case
        metabolic layer, methylene blue and in selected cases ethyl
        pyruvate, to support the mitochondria while food scales back in. T3
        is deliberately held until at least a month after the fast: the
        antiviral stack, not T3, is what guards the consolidation
        window. The antiviral wall is not optional for anyone with Long
        Covid, ME/CFS, recurring herpesvirus history, or unexplained chronic
        illness. Each component blocks, rebuilds, or supports a different
        stage of the cascade.
      </p>

      <table>
        <thead>
          <tr>
            <th style={{ width: "20%" }}>Agent</th>
            <th style={{ width: "20%" }}>When to Start</th>
            <th style={{ width: "60%" }}>What It Does Mechanistically</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>L-Lysine (everyone)</strong></td>
            <td>Water day 1, continued through the refeed and between fasts</td>
            <td>
              Competes with arginine for the amino acid transporter herpes
              viruses depend on. Griffith et al. (1987, <em>Dermatologica</em>)
              showed lysine supplementation reduces HSV outbreak frequency.
              Critical because muscle protein breakdown during the fast has
              already mobilised arginine, tilting the ratio in the
              virus&rsquo;s favour.
            </td>
          </tr>
          <tr>
            <td><strong>Monolaurin, with olive leaf (fallback only)</strong></td>
            <td>
              From the first meal, only for anyone who cannot get
              valacyclovir or will not take it
            </td>
            <td>
              Disrupts the lipid envelope of all herpesviruses (HSV-1, HSV-2,
              VZV, EBV, CMV, HHV-6, HHV-7, HHV-8). A virus with a damaged
              envelope cannot enter new cells. This is the &ldquo;containment
              wall&rdquo; component, but with olive leaf it is the much weaker
              alternative to valacyclovir, not an equal one.
            </td>
          </tr>
          <tr>
            <td><strong>Ivermectin (supportive antiviral + antiparasitic, per case)</strong></td>
            <td>
              Only for a parasite or stubborn viral picture: refeed day 2 to
              about day 16, never on the water days
            </td>
            <td>
              Blocks importin α/β nuclear transport, which herpesviruses
              depend on to replicate inside the host cell nucleus (
              <a
                href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7143239/"
                target="_blank"
                rel="noopener noreferrer"
              >
                [1]
              </a>{" "}
              <a
                href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10603647"
                target="_blank"
                rel="noopener noreferrer"
              >
                [2]
              </a>
              ). Where it is used, ivermectin runs in the second seat here,
              alongside the valacyclovir course (from refeed day 3 at the
              earliest, never during a fast), chosen for its gentler gut
              profile and its double duty as an antiparasitic. Treat
              it as a supportive antiviral (it calms the nervous system and
              inflammation and may mildly inhibit viral entry) rather than a
              standalone virus-killer. The combination of ivermectin and dry
              fasting clears most parasitic load, with supportive antiviral
              coverage riding along on top. Where used, it runs from refeed
              day 2 to about day 16.
            </td>
          </tr>
          <tr>
            <td>
              <strong>Acyclovir or Valacyclovir (core antiviral for the chronically ill)</strong>
            </td>
            <td>
              Off for the whole fast, dry and water (a water fast still
              leaves the body dehydrated); the course starts refeed day 3 at
              the earliest, never earlier, after two days of eating with heavy
              rehydration, and runs to refeed day 10 at the least. For most
              people with chronic illness or long Covid it is then held
              through the calorie climb and the months between fasts, in my
              experience for some up to a year, and it stops before every
              fast. On hand <em>before</em> the fast ends.
            </td>
            <td>
              Inhibits viral DNA polymerase. Covers HSV-1, HSV-2, VZV
              completely; partial coverage of EBV and CMV. This is now the
              core of the antiviral layer for the chronically ill: from refeed
              day 3 at the earliest, run daily to lower the burden of
              reactivated EBV, HSV and shingles through the months of
              refeeding and regeneration. The healthy person on a shorter
              fast does not need it. At a prodrome, the tingling, itching, or
              burning at a previous outbreak site that signals an oncoming HSV
              reactivation, the amount goes up, set per case, as an
              escalation on top of the course, not a substitute for it, only
              once the course is running, and it can abort the outbreak before
              lesions form. On a course of months, kidney and liver numbers
              are checked every few months: it is cleared through the
              kidneys, so that is the check that matters. Where ivermectin is
              used, it runs alongside the course in the second seat, for its
              antiparasitic and supportive antiviral role.
            </td>
          </tr>
          <tr>
            <td><strong>Methylene blue (mitochondrial support)</strong></td>
            <td>Per case, refeed days 1 to 7</td>
            <td>
              Acts as an alternative electron carrier for the mitochondria.
              Coming out of the fast the cell is loaded with NADH from
              fat-burning, a reductive stress, and if the electron transport
              chain cannot clear it that NADH backs up and stalls energy
              production. Methylene blue accepts electrons from the backed-up
              NADH and passes them down the chain, restoring the NAD+ to NADH
              balance so the mitochondria can make energy again while food is
              scaling back in and before T3 begins. It is added case by case,
              matched to the individual. No dose is published here: it is set
              with you directly in the consult, in keeping with the Fasting
              Detective approach.
            </td>
          </tr>
          <tr>
            <td><strong>Ethyl pyruvate (metabolic support, selected cases)</strong></td>
            <td>First 7 days of the refeed, selected cases</td>
            <td>
              A metabolic and anti-inflammatory support option considered
              alongside methylene blue for some individuals during the early
              refeed. Used only when it fits the case, and only as decided in
              the consult. As with methylene blue, no dose is published here.
            </td>
          </tr>
          <tr>
            <td>
              <strong>Thymalin (immune rebuild: per case)</strong>
            </td>
            <td>Per case, never before refeed day 8</td>
            <td>
              Thymic peptide used clinically in Russia and Eastern Europe as
              an immunomodulator. Strengthens the thymus, body peptides, and
              overall immune system after the fasting demolition. A special
              case I set with people individually, never a general
              recommendation (see the per-case note on the{" "}
              <a href="/refeeding">Refeed</a> page).
            </td>
          </tr>
          <tr>
            <td>
              <strong>
                <s>Thymus Alpha-1 (Tα1)</s> (retired)
              </strong>
            </td>
            <td>No longer used</td>
            <td>
              Retired from the protocol. Through my own research and
              experiments, I found that T&alpha;1 hypersensitizes immune cells
              and can backfire, driving new allergies instead of balancing the
              immune system. Working theory: the wave of benzyl alcohol
              allergies people keep developing traces back to reconstituting
              T&alpha;1 with bacteriostatic water, which is preserved with
              benzyl alcohol. Thymalin is now the only thymus peptide in the
              protocol.
            </td>
          </tr>
          <tr>
            <td>
              <strong>Avoid arginine-rich foods</strong>
            </td>
            <td>Refeed Day 1 through Week 2</td>
            <td>
              Nuts, seeds, chocolate, peanut butter. These spike free
              arginine and undo the work lysine is doing. Especially critical
              in the first week.
            </td>
          </tr>
        </tbody>
      </table>
      <p style={{ fontSize: "0.9rem", opacity: 0.75, fontStyle: "italic", marginTop: "1rem" }}>
        Doses for this stack, including the valacyclovir course (never
        during a fast, refeed day 3 at the earliest) and its prodrome
        escalation, are intentionally
        not published on this
        page. They are highly patient-specific (dependent on weight, prior
        viral load, baseline immune status, comorbidities, and current
        symptom pattern). Generalised public dosing would contradict the
        &ldquo;Fasting Detective&rdquo; clinical-individualisation approach
        that the protocol is built around. Dose-level work for these
        individualised levers belongs to the members portal and direct
        clinical assessment. This applies with particular force to the
        metabolic supports: methylene blue and ethyl pyruvate are dosed
        strictly per individual, and no amount for them is published on this
        page.
      </p>

      <div style={{ margin: "2rem 0" }}>
        <MermaidCharts charts={[pathogenStack]} />
        <p style={{ fontSize: "0.9rem", color: "#888", marginTop: "0.5rem", fontStyle: "italic", textAlign: "center" }}>
          The Scorch Protocol runs four parallel layers, not a single linear protocol. Pathogen targeting (antiviral, antifungal, antiparasitic) and immune rebuild (the thymus peptide, per case, never before refeed day 8) all run alongside the fasting cycles, with T3 and hGH case by case.
        </p>
      </div>

      <div
        style={{
          margin: "2rem auto",
          maxWidth: "600px",
          padding: "1rem",
          borderRadius: "10px",
          boxShadow: "0 6px 24px rgba(0,0,0,0.4)",
          border: "1px solid rgba(232,93,4,0.3)",
          backgroundColor: "rgba(0,0,0,0.2)",
        }}
      >
        <p
          style={{
            margin: "0 0 0.75rem 0",
            fontSize: "0.9rem",
            color: "#aaa",
            fontStyle: "italic",
            textAlign: "center",
          }}
        >
          My deeper breakdown of ivermectin&rsquo;s antiviral mechanism, from{" "}
          <a
            href="https://x.com/DryFastingClub"
            target="_blank"
            rel="noopener noreferrer"
          >
            @DryFastingClub
          </a>{" "}
          on X:
        </p>
        <blockquote
          className="twitter-tweet"
          data-theme="dark"
          data-dnt="true"
          style={{ margin: 0 }}
        >
          <a href="https://x.com/DryFastingClub/status/2050751775494254711">
            Loading post from @DryFastingClub on X&hellip;
          </a>
        </blockquote>
        <Script
          src="https://platform.twitter.com/widgets.js"
          strategy="lazyOnload"
        />
      </div>

      <h2>Stop Signals: How to Know Reactivation Is Happening</h2>
      <p>
        Even with the full bridge protocol, reactivation can break through,
        especially in cycle 1 or 2 when baseline viral load is highest. Catch
        it early. The earliest signs are the most subtle and almost always
        missed if you don&rsquo;t know what you&rsquo;re looking for. The signs
        below are scoped to the refeed window, when the antiviral course is
        running or about to start, and that is where the focus goes. A
        prodrome that arrives during the fast itself, dry or water, is a
        different call (a mild flare there is not a reason to stop), and it
        is covered directly after them.
      </p>

      <div className="guiding-questions box-danger">
        <h3>Early Reactivation Warning Signs in the Refeed Window</h3>
        <div className="question-item">
          <span className="question-label">Tingling, burning, or itching at a previous outbreak site</span>
          The prodrome: a viral particle has reached a nerve ending and
          replication has started. This is the moment to escalate antivirals,
          not after the lesion appears. Raising the valacyclovir amount, set
          per case and layered on top of the course once that course is
          running, can abort an outbreak entirely at the prodrome. On refeed
          day 1 or 2, before the course has started, the start does not move:
          valacyclovir waits for refeed day 3 at the earliest, and L-lysine
          holds the line until then.
        </div>
        <div className="question-item">
          <span className="question-label">Sudden return of pre-protocol fatigue, brain fog, or post-exertional malaise</span>
          Especially in Long Covid / ME-CFS patients, this often signals EBV
          or HHV-6 reactivation rather than refeeding-syndrome fatigue. The
          quality is different: heavier, more &ldquo;flu-like,&rdquo; with
          lymph node tenderness or sore throat that wasn&rsquo;t present
          before the fast.
        </div>
        <div className="question-item">
          <span className="question-label">Lymph node swelling, low-grade fever, sore throat without infection</span>
          Classic EBV/CMV reactivation pattern. Pull bloodwork (EBV early
          antigen IgG, viral capsid IgM) to confirm if you have lab access.
          Reinforce the valacyclovir course (running by this point, or due to
          start on refeed day 3, never earlier), even though coverage of EBV
          is partial. Combined with L-lysine, it provides meaningful
          pressure. T3 is not
          part of this window: it starts only at least a month after the
          fast.
        </div>
        <div className="question-item">
          <span className="question-label">New pain in nerve territories that weren&rsquo;t previously affected</span>
          This is the most concerning sign. It suggests the virus has spread
          beyond its original ganglion to new nerve tissue, exactly the
          worst-case scenario described above. Stop the refeed advancement,
          maximise antiviral coverage, and, where ivermectin is part of your
          case, reinforce it beside the valacyclovir course (never during a
          fast, refeed day 3 at the earliest).
        </div>
      </div>

      <h2 id="prodrome-in-fast">If a Prodrome Hits During the Fast Itself</h2>
      <p>
        Everything above assumes the antiviral course is running or about to
        start. During the fast it is not, and it cannot be: valacyclovir never
        goes in during a fast, dry or water, for the renal reason set out
        under <a href="#bridge">the bridge strategy</a>, and pushing it in
        risks a kidney injury on top of the outbreak you were trying to stop.
        This is the same boundary that holds the course back until refeed day
        3, and it does not bend because a tingle showed up early.
      </p>
      <p>
        So the answer is not to push a rescue dose into a dehydrated body.
        It is not to end the fast either. In my experience a mild flare during
        the fast is not a reason to stop: stopping breaks the whole cycle of
        healing, and the fasted state is still the most hostile ground the
        virus will meet, for the reasons at the top of this page. Viral
        reactivation is dealt with in the refeed, and that is where the focus
        goes. A flare that feels really bad is handled like anything else that
        feels really bad in a fast: move first (a walk, a belly massage), and
        break the fast if it stays really bad or the pain is excruciating. This
        replaces my older rule, which treated any prodrome inside the fast as
        the signal to end it.
      </p>

      <div className="guiding-questions box-danger">
        <h3>A Flare During the Fast: What Happens Now</h3>
        <div className="question-item">
          <span className="question-label">1. A mild flare: finish the fast</span>
          Note it in your log (what it was and when it started) and carry on.
          The fast keeps going to its planned end, and after the five-day dry
          fast that still means the water bridge. The flare signs are watched
          and acted on in the refeed, not inside the fast.
        </div>
        <div className="question-item">
          <span className="question-label">2. L-lysine the moment water returns</span>
          L-lysine comes back on water day 1, for everyone, as it always
          would. It is gentle enough for a fasting gut, it does not carry
          valacyclovir&rsquo;s renal problem, and it starts tilting the
          arginine ratio away from replication immediately.
        </div>
        <div className="question-item">
          <span className="question-label">3. A flare that feels really bad: break the fast, and how you come out depends on how deep the dry fast was</span>
          A dry fast broken early rehydrates relatively quickly, and food can
          follow soon after. A dry fast broken deep into a long fast is a
          different body: the deficit is larger, it is not water alone, and it
          calls for a substantially longer stretch of aggressive rehydration
          before the first calories. Electrolytes are not recommended in
          general; if you take them, keep the sodium low (magnesium and
          potassium first), unless you have POTS. The specific length, and
          where the line between a shallow and a deep dry fast sits for you,
          are per-case calls and are deliberately not published here. Do not
          estimate them. Ask me for the modified protocol, and keep
          rehydrating while you wait for the answer, because rehydrating is
          the part that is safe to start without one.
        </div>
        <div className="question-item">
          <span className="question-label">4. In the refeed: valacyclovir on the standing rule, with the amount up</span>
          Valacyclovir follows the same rule as a planned refeed: day 3 at the
          earliest, never earlier, after two days of eating with heavy
          rehydration, with the amount raised, set per case, once the course
          is running. If you cannot get valacyclovir or will not take it,
          monolaurin and olive leaf come in with the first calories as the
          much weaker fallback. Monolaurin before food is a different matter:
          because it is a fat, adding it to a water fast converts it into what
          I call a fat-water fast, a deliberate variant with its own rules,
          handled case by case rather than published as a recipe.
        </div>
        <div className="question-item">
          <span className="question-label">5. If it keeps happening, the fast itself is the wrong shape</span>
          A flare that returns cycle after cycle is not telling you the
          rescue was too small. It is telling you the sequence is wrong for
          your viral load. In that situation, per case, I invert the order: the cycle
          opens with a water-first lead-in, and the dry phase only begins
          once the fast&rsquo;s own protective mechanisms are established and
          the natural stack has had time to do its work. That lead-in has one
          condition: at least 3 L of water a day with sodium kept low (a pinch
          of normal salt plus potassium salt, no more), while the drug is held, because
          valacyclovir does not run on the water days either. The restructure
          is built per patient and is not a public template.
        </div>
      </div>

      <p>
        None of this comes from a trial. There is no published literature on
        managing a herpes prodrome inside a dry fast, because almost nobody
        outside this protocol runs fasts deep enough to create the situation.
        What is above is my clinical judgement from running the protocol with
        patients, and the reasoning is set out so you can recognise the
        situation rather than improvise inside it.
      </p>
      <p>
        <em>
          Medical caveat: breaking a fast early, rehydrating a deeply
          dry-fasted body, and starting a prescription antiviral are decisions to make
          with a physician who knows your renal function and your history.
        </em>
      </p>
      <p>
        The parts deliberately left out above (how long to rehydrate, where
        your own shallow-to-deep line falls, how a fat-water fast is run, and
        how a water-first lead-in transitions into the dry fast) are
        the parts that move with the patient. Getting them wrong from a guess
        is how a recoverable prodrome becomes a lost cycle. If a flare has
        ended one of your fasts, or keeps showing up in them, that is the
        modified protocol to ask me for rather than assemble yourself.
      </p>
      <p>
        <Link href="/membership?ref=prodrome-in-fast">
          Ask Yannick for the modified protocol &rarr;
        </Link>
      </p>

      <h2>Why This Becomes Easier With Each Cycle</h2>
      <p>
        Reactivation is most likely in the first one or two protocol cycles
        when total body viral load is at its highest. Each completed cycle,
        if managed correctly, reduces the reservoir. By cycle three or four,
        people who cover the refeed report far fewer reactivation symptoms
        than those who do not; that is my experience, not a measured rate.
        By cycle five or six, the herpes pattern that ran their lives for
        years can be gone entirely. This is the long-term goal and it is
        achievable.
      </p>
      <p>
        The non-negotiable rule: do not chase faster cycles in pursuit of
        faster recovery. Each refeed must be fully protected. A reckless
        refeed in cycle 2 can re-seed reservoirs the cycle 1 fast cleared and
        set you back a year. This mistake is where many recoveries are
        lost, in my experience.
      </p>

      <h2 id="five-windows">Five Windows, One Watch</h2>
      <p>
        The refeed is the biggest reactivation window, not the only one. In my
        experience, the moments the body changes direction, into a fast, out
        of it, onto a hormone or off one, are when latent herpesviruses take
        their chance. I do not treat that as a certainty; I treat it as a
        watch: five windows, the same prodrome checklist at each one, and a
        rule attached to each.
      </p>

      <div className="guiding-questions box-warning">
        <h3>The Prodrome Checklist (the Same at Every Window)</h3>
        <ul>
          <li>Tingling, burning or itching at an old outbreak site, or a cold sore</li>
          <li>A sore throat with no cold or infection behind it</li>
          <li>Swollen or tender lymph nodes</li>
          <li>A low fever: check the thermometer rather than guess</li>
          <li>
            A crash out of proportion: the old fatigue, brain fog or
            post-exertional malaise coming back heavier than the day explains
          </li>
          <li>New pain in a nerve territory that was never affected before</li>
        </ul>
        <p>
          Reactivation does not always announce itself: herpesviruses can
          reactivate and shed without any symptom you would notice. So keep
          logging your readings through every window, temperature above all,
          whether or not you feel anything. A low fever on the thermometer can
          be the only sign you get. Inside a fast the checklist is for your
          log, not a stop signal: temperature is tracked but is not a reason
          to stop, and a mild flare is carried into the refeed.
        </p>
      </div>

      <div className="guiding-questions box-danger">
        <h3>The Five Windows and the Rule at Each</h3>
        <div className="question-item">
          <span className="question-label">1. Fast days 1 to 3</span>
          The switch into the fasted state, before the defences described at
          the top of this page are fully up. The rule: a mild flare here, or
          anywhere in the fast, is noted, not acted on, and it is not a reason
          to stop, because stopping breaks the whole cycle of healing. Finish
          the fast and carry it into the refeed, as set out{" "}
          <a href="#prodrome-in-fast">above</a>. L-lysine comes back with the
          water, and valacyclovir follows on the standing rule: it never goes
          into a fasting body, refeed day 3 at the earliest. A flare that feels really bad is the one
          exception, and it is handled like anything else that feels really
          bad in a fast: break it.
        </div>
        <div className="question-item">
          <span className="question-label">2. The first refeed week (the consolidation window&rsquo;s first seven days)</span>
          The first days of eating, when the four defences come down and five
          vulnerabilities open at once. This is where the focus goes.
          The rule: L-lysine from water day 1 for everyone, valacyclovir for
          the chronically ill from refeed day 3 (never earlier, never during
          a fast), and at the
          first prodrome the amount goes up, set per case, once that course is
          running. Monolaurin and olive leaf from the first meal only as the
          fallback. New nerve-territory pain stops the refeed from advancing
          and takes coverage to its maximum.
        </div>
        <div className="question-item">
          <span className="question-label">3. The T3 ramp</span>
          The start of the 30-day course, while the dose climbs. I have seen
          the ramp trigger HSV in many cases; that is my clinical experience,
          not a published finding (see below). The rule: for the chronically
          ill the valacyclovir course (never during a fast, refeed day 3 at
          the earliest) is already running between fasts;
          anyone who has stopped it goes back on the full antiviral stack at
          the first flare sign. A prodrome raises the valacyclovir amount, set
          per case, and the T3 takes no further step up until we have talked.
        </div>
        <div className="question-item">
          <span className="question-label">4. The T3 taper and the trough after it</span>
          The dose stepping down, and the stretch after the last dose while
          your own thyroid restarts. This is the window the published work
          points at. The rule: the antiviral stack, L-lysine and valacyclovir
          (never during a fast, refeed day 3 at the earliest), runs through
          the taper. For the chronically
          ill, valacyclovir is already running between fasts and simply
          continues. Anyone who stopped it after the refeed restarts it at the
          first taper step and runs it until a week after the last T3 dose,
          and longer if waking temperature has not settled back to baseline.
          At any prodrome the amount goes up, set per case. If you were on
          thyroid medication before the course, your trough runs longer and
          harder, so plan its coverage with me.
        </div>
        <div className="question-item">
          <span className="question-label">5. The hGH wean</span>
          Coming off hGH is a hormone drop of its own: your own production
          takes about a month to come back, which is why no fast runs in that
          window. The rule: if you are on the valacyclovir course (never
          during a fast, refeed day 3 at the earliest) it keeps running, the
          checklist runs through the whole wean, flare signs put
          you back on the full antiviral stack, and a prodrome raises the
          amount, set per case, with a message to me.
        </div>
      </div>

      <div className="guiding-questions box-info">
        <h3>Why Both Ends of the T3 Course Are Covered</h3>
        <p>
          I have seen the T3 ramp trigger HSV in many cases, which is why the
          ramp is on the list. The published work points the other way. In
          neuron-like cells, thyroid hormone bound to its receptor represses
          HSV-1&rsquo;s lytic genes, the ones it needs to replicate, and
          withdrawing the hormone releases that repression and lets replication
          start again (Hsia 2011; Figliozzi 2017). If thyroid hormone matters
          to HSV-1 at all, that work makes the drop the risky moment, not the
          high level, which puts the taper and the trough in the window the
          literature supports. I do not have to choose between my experience
          and the papers: both windows are covered.
        </p>
        <p>
          <em>
            What the evidence says: it is thin. The direct work is cell culture
            in neuron-like lines; the human side is case reports and one
            retrospective records study that found herpes and thyroid
            diagnoses travelling together without showing which way the link
            runs (Hsia 2014); and there is no controlled human study of thyroid
            hormone and herpes reactivation in either direction. None of it
            transfers to EBV: no thyroid hormone response element has been
            published in the switch EBV uses to leave latency, and nothing
            shows thyroid status changing it. EBV is on the same watch because
            it is a herpesvirus that reactivates in this population, not
            because of any thyroid mechanism.
          </em>
        </p>
      </div>

      <h2>Bottom Line for Anyone With Chronic Illness</h2>
      <div className="guiding-questions box-info">
        <h3>The Mental Model to Carry Through the Whole Protocol</h3>
        <p>
          The dry fast is the safest period your immune system experiences
          all year. The refeed is the most dangerous. Your job is not to fear
          the fast. It is to fear the transition. In{" "}
          <Link href="/healing-cycle">healing-cycle</Link> terms, a virus
          waking up in the refeed is the textbook danger signal: it drags the
          cells the fast just freed back into the first, defensive stage. The
          Scorch Protocol&rsquo;s
          structure (dry fast → water fast bridge → controlled refeed with the
          antiviral stack already on board and running straight through it)
          exists specifically so the consolidation window is guarded before
          food opens it. T3 comes later, at least a month after the fast. Honour
          that structure and viral reactivation becomes manageable. Skip it and
          you can undo every gain the fast produced, ending up more broadly
          infected than when you started.
        </p>
        <p>
          The same watch then runs at the four other windows (fast days 1 to
          3, where a mild flare is noted and carried into the refeed rather
          than ending the fast, the T3 ramp, the T3 taper and trough, and the
          hGH wean), each with
          its own rule, as set out in{" "}
          <a href="#five-windows">Five Windows, One Watch</a>.
        </p>
        <p>
          For deeper context on the refeed itself, see the{" "}
          <a href="/refeeding">Phase 3: The Refeed</a> page. For T3 dosing,
          see <a href="/t3-therapy">T3 Therapy</a>. For protocol entry
          decisions (fast first, with T3 first only for the person fasting has
          already failed) and the viral-history branch, see the{" "}
          <a href="/decision-tree">Decision Logic Tree</a>.
        </p>
        <p>
          Once this window has closed and you are in the eating weeks before
          the next cycle (a cycle being a fast, the refeed and at least a
          month to recalibrate, a 30-day T3 course, and two weeks before the
          next fast), the
          standing daily stack that holds the ground the fast took is on the{" "}
          <Link href="/between-fasts">Between Fasts</Link> page.
        </p>
      </div>

      <RefeedPlanPromo source="viral-reactivation" />
      <GuidanceBox />
      <PaidContentBlock
        sectionSlug="viral-reactivation"
        sectionTitle="Viral Reactivation"
      />

      <ReferencesSection
        refs={[
          {
            citation:
              "Hsia SC, Bedadala GR, Balish MD. Effects of thyroid hormone on HSV-1 gene regulation: implications in the control of viral latency and reactivation. Cell Biosci, 2011;1:24. PMID 21756309. DOI 10.1186/2045-3701-1-24.",
            href: "https://doi.org/10.1186/2045-3701-1-24",
            note: "in neuron-like cells, thyroid hormone bound to its receptor repressed HSV-1 lytic transcription and blocked replication, and removing the hormone reversed the block; cell culture, no controlled human study",
          },
          {
            citation:
              "Figliozzi RW, Chen F, Hsia SV. New insights on thyroid hormone mediated regulation of herpesvirus infections. Cell Biosci, 2017;7:13. PMID 28344765. DOI 10.1186/s13578-017-0140-z.",
            href: "https://doi.org/10.1186/s13578-017-0140-z",
            note: "the same repression reproduced in a second, differentiated cell line: thyroid hormone present represses HSV-1, thyroid hormone withdrawn permits it",
          },
          {
            citation:
              "Hsia SH, Hsia SV. A cohort historical analysis of the relationship between thyroid hormone malady and alpha-human herpesvirus activation. J Steroids Horm Sci, 2014;5(2):133. PMID 25838972. DOI 10.4172/2157-7536.1000133.",
            href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4380329/",
            note: "a retrospective claims-database association between alpha-herpesvirus and thyroid disorder diagnoses; it cannot separate low thyroid from high or show direction, and the authors call for controlled studies",
          },
        ]}
      />
    </>
  );
}
