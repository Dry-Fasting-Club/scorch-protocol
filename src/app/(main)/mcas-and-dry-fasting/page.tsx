import type { Metadata } from "next";
import Link from "next/link";
import GuidanceBox from "@/components/GuidanceBox";
import RefeedPlanPromo from "@/components/RefeedPlanPromo";
import KeyTakeaways from "@/components/KeyTakeaways";
import ReferencesSection from "@/components/ReferencesSection";
import JsonLd from "@/components/JsonLd";
import { medicalWebPageLd, faqPageLd } from "@/lib/structured-data";

const PAGE_DESCRIPTION =
  "Mast cell activation (MCAS) in Long Covid: how histamine overload drives insomnia and flares, the calming stack (cyproheptadine, ketotifen, H1/H2), and how fasting fits in.";

export const metadata: Metadata = {
  title:
    "MCAS and Dry Fasting: Calming Mast Cells in Long Covid",
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "https://scorchprotocol.com/mcas-and-dry-fasting" },
};

const mcasFaq = [
  {
    question: "Can you fast with MCAS?",
    answer:
      "Many people with MCAS do fast, but it requires preparation, and severe MCAS is planned with me first. During the dry fast itself, autophagy and ketosis create an environment that is generally hostile to the inflammatory cascade mast cells drive. The higher-risk moment is the refeed, when food and mTOR reactivation can trigger a histamine surge. Following a gentle refeed that brings foods back one at a time (after the water days it starts at kompot), with no fermented or high-histamine foods for two weeks and a slower climb set per case, reduces that risk, and having H1 and H2 blockers in place before you break the fast gives symptom relief if a surge comes.",
  },
  {
    question: "Does fasting help MCAS?",
    answer:
      "Dry fasting appears to help MCAS indirectly, by targeting the underlying drivers (viral persistence, chronic immune activation, and mitochondrial damage) that keep mast cells in a primed, hypersensitive state. It does not replace antihistamine support in the short term. The calming stack (cyproheptadine, the first choice in the protocol, or ketotifen, plus H1 and H2 blockers) manages symptoms while the protocol addresses the root cause.",
  },
  {
    question: "Why does MCAS cause insomnia?",
    answer:
      "Mast cells release histamine, which is a potent stimulant that keeps the brain awake. In Long Covid, mast cells become chronically overactive, releasing histamine at night and elevating cortisol. Standard sleep hygiene and sedatives cannot override this because the cause is biochemical, not behavioral. Cyproheptadine and ketotifen work for MCAS-driven insomnia because they block histamine at H1 receptors and act on serotonin receptors to restore genuine sleep architecture, addressing the actual mechanism rather than just sedating around it.",
  },
];

export default function MCASAndDryFastingPage() {
  return (
    <>
      <JsonLd
        data={[
          ...medicalWebPageLd({
            name: "MCAS and Dry Fasting: Calming Mast Cells in Long Covid",
            description: PAGE_DESCRIPTION,
            path: "/mcas-and-dry-fasting",
            breadcrumbName: "MCAS and Dry Fasting",
            about: ["Mast cell activation syndrome", "Long COVID"],
          }),
          faqPageLd(mcasFaq),
        ]}
      />

      <h1>MCAS and Dry Fasting</h1>

      <KeyTakeaways
        points={[
          "MCAS (Mast Cell Activation Syndrome) as a driver of Long Covid is a hypothesis the allergy bodies have not endorsed, which matches what I see in some members: chronically overactive mast cells pour histamine into the body, causing flares, food sensitivities, racing heart after meals, and insomnia that no standard sleep aid can touch.",
          "The cascade starts upstream: viral persistence and chronic immune activation prime mast cells, which then release histamine continuously, locking patients in a high-inflammation loop (the first, defensive stage of the healing cycle, stuck on).",
          "The calming stack centers on cyproheptadine, my first choice (some prefer ketotifen, I do not); if you cannot get it, cetirizine or another over-the-counter H1 is the fallback, with an H2 blocker for daytime symptom control.",
          "MCAS-driven insomnia is biochemical, not behavioral. It requires an antihistamine that also acts on serotonin receptors, not a sedative or standard sleep hygiene advice.",
          "Dry fasting targets the upstream drivers of mast cell priming. The calming stack manages symptoms while the protocol addresses the root cause.",
        ]}
      />

      <p>
        If you have Long Covid and cannot sleep no matter what you try, react to
        foods that never bothered you before, flush or get a racing heart for no
        clear reason, and feel generally wired and inflamed at the same time, you
        are most likely dealing with mast cell activation. This page explains what
        is happening, what the calming stack looks like, and how dry fasting fits
        into the picture.
      </p>

      <h2>What MCAS Is and How It Shows Up</h2>
      <p>
        Mast cells are immune cells that sit in connective tissue throughout the
        body, especially in the gut, skin, lungs, and brain. In a healthy person
        they respond to genuine threats by releasing histamine and other mediators,
        then settle back down. In Long Covid, mast cells become chronically
        overactive: they fire too easily, release too much histamine, and never
        fully calm between episodes.
      </p>
      <p>
        Histamine is a potent stimulant. When mast cells release it continuously,
        it drives a recognizable cluster of symptoms:
      </p>
      <ul>
        <li>
          <strong>Flushing, hives, or itching</strong> that appear without obvious
          cause or after foods that never caused problems before
        </li>
        <li>
          <strong>Racing heart after meals</strong> (a hallmark MCAS pattern: the
          gut is dense with mast cells and eating triggers release)
        </li>
        <li>
          <strong>New food sensitivities</strong> that keep expanding, especially
          to high-histamine foods like fermented products, aged cheese, and alcohol
        </li>
        <li>
          <strong>GI symptoms</strong> such as bloating, cramping, and diarrhea
          that shift day to day
        </li>
        <li>
          <strong>Brain fog and anxiety</strong> driven by histamine crossing into
          the central nervous system
        </li>
        <li>
          <strong>Insomnia that does not respond to magnesium, melatonin, or
          standard sleep aids</strong> (covered in detail below)
        </li>
      </ul>

      <div className="guiding-questions box-info">
        <h3>MCAS in Long Covid: Not a Coincidence</h3>
        <p>
          In my model, MCAS is not a separate diagnosis that happens to coexist
          with Long Covid. It is a direct consequence of the same upstream
          drivers. The Long Covid cascade primes mast cells specifically: Th2
          immune dominance, chronic immune activation from viral persistence,
          and autonomic dysregulation all push mast cells toward a hair-trigger
          state. In some Long Covid members I see a degree of mast cell
          overactivation even where a formal MCAS diagnosis has never been
          made.
        </p>
      </div>

      <h2>Why Long Covid Primes Mast Cells</h2>
      <p>
        The cascade that leads to mast cell overactivation in Long Covid follows
        a recognizable chain. SARS-CoV-2 spike protein persists in tissue (skull
        marrow, meninges, and vasculature, sometimes for years post-infection).
        That persistence drives chronic immune activation, shifting the immune
        system toward Th2 dominance and directly priming mast cells for
        hyperactivation.
      </p>
      <p>
        Latent virus reactivation adds a second layer. Viruses like EBV and
        HHV-6, which nearly every adult already carries, become more active in
        the context of Long Covid immune dysregulation. Their
        activity further stimulates mast cells and amplifies the histamine surges.
        The result is MCAS sitting at the bottom of a cascade that started at
        the top with viral persistence, with every intermediate step feeding it.
      </p>
      <p>
        This matters for treatment decisions. Antihistamines calm the bottom of
        the cascade. The Scorch Protocol targets the top, by clearing viral
        reservoirs through deep autophagy and restoring the metabolic foundation
        that allows the immune system to come back into balance. Both are
        necessary: antihistamines buy you functional days while the protocol
        works on the underlying cause.
      </p>

      <h2>The Calming Stack: Cyproheptadine, Ketotifen, H1/H2 Blockers</h2>
      <p>
        Managing active MCAS requires blocking histamine at multiple receptor
        types simultaneously. H1 receptors drive the neurological symptoms
        (insomnia, anxiety, brain fog, itching). H2 receptors drive the GI
        symptoms (stomach acid, cramping, nausea). Blocking both is the standard
        approach; it reduces the symptom load while the protocol addresses the
        upstream cause.
      </p>

      <div className="guiding-questions box-info">
        <h3>Daytime H1 and H2 Support</h3>
        <div className="question-item">
          <span className="question-label">H1 Blocker (Daytime, and the Fallback):</span>
          Cetirizine 10 mg or loratadine 10 mg daily. These are non-sedating H1
          antihistamines that reduce histamine-driven flushing, itching, food
          reactions, and racing heart. This is what I reach for when
          cyproheptadine cannot be obtained: cetirizine (Zyrtec) or another
          over-the-counter H1 antihistamine helps a lot of people who cannot eat
          anything without symptoms. They do not address serotonin dysregulation
          and are not sufficient on their own for severe insomnia.
        </div>
        <div className="question-item">
          <span className="question-label">H2 Blocker (Daytime):</span>
          Famotidine 20 to 40 mg twice daily. Targets the GI branch of histamine
          overload: stomach acid dysregulation, cramping, bloating, and the
          gut-based histamine releases that follow meals. Famotidine is the most
          commonly used H2 blocker in the Long Covid community and is generally
          well tolerated.
        </div>
        <div className="question-item">
          <span className="question-label">Quercetin (Mast Cell Stabilizer):</span>
          500 mg twice daily. A flavonoid with mast cell stabilizing properties
          that reduces the likelihood of mast cell degranulation. Paired with the
          H1 and H2 blockers, it helps reduce the volume of histamine being
          released rather than just blocking its effects.
        </div>
        <div className="question-item">
          <span className="question-label">Low-Histamine Diet:</span>
          Two to four weeks of low-histamine eating alongside the blockers, in
          my practice: no fermented products, aged cheese, alcohol or the other
          high-histamine foods while the load comes down.
        </div>
      </div>

      <p>
        <em>
          Where the protocol stands, and what the evidence says: inside the
          Scorch cycle itself, cyproheptadine is the antihistamine I build in,
          for appetite and sleep on T3, and it is itself an H1 antihistamine,
          so anyone running it already has H1 cover. Beyond that, the protocol
          has no antihistamine rule for members without histamine symptoms;
          the stack on this page is my MCAS-specific practice for those who
          have them. An H2 blocker such as
          famotidine might also help with histamine symptoms in a flare. Treat
          it as symptom relief only: the evidence is weak and the benefit
          transient. In STIMULATE-ICP, an open-label trial of 778
          non-hospitalised adults with long Covid, famotidine plus loratadine
          gave a small fatigue benefit at 12 weeks that was gone 12 weeks after
          stopping. No antihistamine is an antiviral; it does nothing to the
          virus itself.
        </em>
      </p>

      <p>
        For severe insomnia or when the daytime stack is not enough, a different
        class of drug is needed: one that combines H1 blockade with serotonin
        receptor activity. That combination is what separates effective MCAS
        sleep tools from simple antihistamines.
      </p>

      <div className="guiding-questions box-info">
        <h3>Evening Support: Cyproheptadine vs Ketotifen</h3>
        <div className="question-item">
          <span className="question-label">Cyproheptadine (First Choice):</span>
          Cyproheptadine is an H1 antihistamine and serotonin (5-HT2) antagonist.
          It blocks histamine at H1 receptors to calm the nervous system, and acts
          on serotonin receptors to promote genuine sleep architecture. It
          stimulates appetite, calms the brain-gut nerves that make large meals
          nauseating (the same action used for cyclic vomiting and abdominal
          migraine in children), and dampens the serotonin-driven cortisol surge
          that keeps the nervous system wired. It is slightly more sedating than
          ketotifen, but for most people that is a feature: the deeper sedation is
          what finally breaks MCAS-driven insomnia, and the sedation goes away
          after a few weeks. Dose in the evening; the range
          is 1 to 4 mg, set individually. Always use the lowest dose that works.
          <br />
          <br />
          <strong>Cycle note:</strong> cyproheptadine and hGH are compatible.
          You do not need to stop it before hGH: it blunts the pituitary&rsquo;s
          own growth-hormone signal, but injected hGH bypasses that signal, so
          the two work together (and continuing the calming stack through the
          rebuild is often what you want anyway). See the{" "}
          <a href="/t3-therapy#cyproheptadine-caveat">T3 Therapy page</a> for the
          full framing.
        </div>
        <div className="question-item">
          <span className="question-label">Ketotifen (An Alternative Some Prefer):</span>
          Ketotifen is an antihistamine and mast cell stabilizer with serotonin
          antagonist properties. It produces less next-day sedation than
          cyproheptadine and less of the cognitive blunting some describe as a
          &ldquo;zombie effect,&rdquo; making it a reasonable choice when
          cyproheptadine&rsquo;s sedation is too strong or when you need to stay
          sharp the next morning. Start at 1 mg before bed to test your response.
          The effective range for sleep is typically 1 to 4 mg. It also helps
          directly with MCAS-driven digestive problems, a useful secondary benefit.
          Always use the lowest dose that works and titrate up slowly. Some
          people prefer ketotifen; I do not. Cyproheptadine&rsquo;s sedation goes
          away after a few weeks.
        </div>
        <div className="question-item">
          <span className="question-label">Why Not Benadryl?</span>
          Diphenhydramine (Benadryl) is a pure H1 antihistamine with no mast cell
          stabilizing effect and no serotonin activity. It causes rapid tolerance
          (stops working within days), carries a significant anticholinergic load
          associated with long-term cognitive impairment, and produces heavy
          next-day sedation without improving sleep quality. It is not effective
          for MCAS-driven insomnia and has more side effects than both ketotifen
          and cyproheptadine. Avoid it.
        </div>
      </div>

      <p>
        Both cyproheptadine and ketotifen address the same root mechanism:
        histamine and serotonin dysregulation driven by mast cell overactivity.
        They buy functional sleep while the Scorch Protocol addresses the
        underlying cause. Always start at the lowest effective dose and do not
        increase until you have tested that dose for several nights.
      </p>

      <h2 id="insomnia">MCAS-Driven Insomnia: The Part Standard Sleep Aids Miss</h2>
      <p>
        In the early stages of chronic illness, insomnia is usually driven by a
        hyperactive nervous system and elevated cortisol. As the condition
        progresses, MCAS becomes a major driver. Mast cells release histamine,
        which is a potent stimulant that keeps the brain awake. Standard sleep
        hygiene advice does almost nothing for this type of insomnia because the
        root cause is biochemical, not behavioral.
      </p>

      <div className="guiding-questions box-info">
        <h3>Natural Sleep Aids: Try These First</h3>
        <p>
          These are low-risk and genuinely helpful for mild to moderate sleep
          dysfunction. If they work for you, use them. If they do not move the
          needle after a fair trial, that is your signal.
        </p>
        <div className="question-item">
          <span className="question-label">Magnesium Glycinate:</span>
          400 to 600 mg before bed. Calms the nervous system and supports the
          production of GABA, the brain&rsquo;s main calming signal. Glycinate is
          the most absorbable form and the least likely to cause digestive upset.
        </div>
        <div className="question-item">
          <span className="question-label">GABA:</span>
          500 to 750 mg before bed. A direct calming neurotransmitter. Helpful for
          a racing mind and physical tension. Works well stacked with magnesium.
        </div>
        <div className="question-item">
          <span className="question-label">Melatonin:</span>
          Common in chronic illness, not part of the protocol: I do not
          prescribe it, though many people arrive already taking it. If you
          do, 0.5 to 1 mg, the lowest effective dose. High doses (5 to 10 mg) are
          counterproductive and can increase cortisol and cause next-day
          grogginess. Melatonin is a timing signal, not a sedative.
        </div>
        <div className="question-item">
          <span className="question-label">Valerian Root:</span>
          300 to 600 mg. Mild sedative effect, particularly useful for
          anxiety-driven insomnia. Some people respond well, others notice nothing.
          Worth trying before moving to pharmaceutical options.
        </div>
        <p
          style={{
            marginTop: "1rem",
            fontStyle: "italic",
            color: "var(--text-secondary)",
          }}
        >
          If none of the above move the needle, that is your signal. Natural sleep
          aids cannot override histamine-driven CNS activation. You are not failing
          them, they are simply the wrong tool for your problem. This is a strong
          indicator that MCAS is at the root and that you need antihistamine
          support (cyproheptadine or ketotifen) in the meantime while working
          toward the Scorch Protocol.
        </p>
      </div>

      <p>
        Severe insomnia that does not respond to magnesium, GABA, or melatonin is
        one of the clearest signs of MCAS-driven neurological dysfunction. It is
        a direct indicator that the histamine burden is high enough to require
        pharmaceutical support, not a sign of a sleep disorder in the conventional
        sense.
      </p>

      <h2>How Fasting Fits, and a Caution About Die-Off</h2>
      <p>
        Dry fasting does not directly suppress mast cells in the way antihistamines
        do. What it does is target the upstream drivers that keep mast cells in a
        primed state: viral reservoirs cleared by autophagy, damaged mitochondria
        removed, and the chronic immune activation that sustains mast cell
        hyperactivation gradually reduced across protocol cycles. Because the
        protocol reduces the viral and immune drivers with each cycle (the same
        cycle-over-cycle reduction described on the{" "}
        <Link href="/viral-reactivation">Viral Reactivation</Link> page), people
        report that mast cell reactivity eases over successive cycles.
      </p>
      <p>
        During the fast itself, the combination of ketosis, mTOR suppression, and
        autophagy creates an environment that is hostile to the viral and immune
        drivers of MCAS. In my experience, significant histamine flares during
        the fast itself are uncommon.
      </p>

      <div className="guiding-questions box-warning">
        <h3>The Herxheimer and Histamine Warning: What Can Happen During and After the Fast</h3>
        <p>
          Two things can produce a histamine-like surge during or immediately after
          a dry fast, and it is worth knowing the difference before you start.
        </p>
        <div className="question-item">
          <span className="question-label">Herxheimer Reaction During the Fast:</span>
          As autophagy clears virus-infected cells and cellular debris, the immune
          system responds to the released material. This can feel like a histamine
          flare: flushing, skin reactions, itching, energy crash, and mood shifts.
          This is a Herxheimer (die-off) reaction, not a sign that fasting is
          making MCAS worse. It is uncomfortable but expected. My rule for it:
          go on walks, do massages, move the whole system. As long as your
          heart rate, blood pressure and urination look fine (the thresholds
          are in the box below) and the discomfort is bearable, you can
          continue. If it
          starts to feel really bad, or the pain is excruciating, break the
          fast. See the{" "}
          <Link href="/symptom-management">Symptom Management</Link> page for the
          full triage decision tree.
        </div>
        <div className="question-item">
          <span className="question-label">Histamine Surge at the Refeed:</span>
          The refeed is the higher-risk moment for mast cell patients specifically.
          When mTOR reactivates and food returns, a temporary immune surge can
          trigger mast cell degranulation. Keep your H1 and H2 blockers active
          through the refeed. Follow the slow-introduction refeed schedule
          (after the water days it starts at kompot) to avoid the high-antigen
          food load that triggers reactions, with a slower climb set per case
          with me. Avoid known high-histamine foods (fermented products, aged
          cheese, alcohol, spinach) during the first two weeks of the refeed;
          with MCAS, the raw ferments the refeed brings in once cooked food is
          back wait those two weeks too. See
          the <Link href="/refeeding">Refeed</Link> page for the full schedule.
        </div>
        <div className="question-item">
          <span className="question-label">Continue the Calming Stack Through the Refeed:</span>
          Do not stop cyproheptadine or ketotifen the moment the fast ends. The
          mast cell priming that caused MCAS has not been fully resolved in the
          first cycle. Maintain antihistamine support through the refeed and taper
          slowly as your symptom load decreases over subsequent cycles; the
          antihistamines come down over the cycles, they do not stop when a
          fast ends.
        </div>
      </div>

      <div className="guiding-questions box-danger">
        <h3>When to Stop the Fast</h3>
        <p>
          Break the fast if your resting heart rate stays above 120 bpm or
          falls under 40, your systolic blood pressure stays under 80 or goes
          over 180 mmHg or drops more than 30 mmHg when you stand, you have
          had no urine for 24 hours, or you faint or get severely dizzy,
          become confused, your vision blurs, or you have severe chest pain,
          new swelling of your legs or face, or strong kidney pain that
          walking and massage do not ease; waking with no urine at all means
          stop and assess. Weight and temperature are tracked but are not
          stop rules (37.5&deg;C is the normal acidotic fire), and a mild
          viral flare is not a reason to stop. The
          hard stops above are never a Herxheimer reaction or a histamine
          flare. The full list is on the{" "}
          <Link href="/symptom-management#stop-rules">Symptom Management</Link> page,
          under Herxheimer vs Warning Sign.
        </p>
      </div>

      <p>
        For a deeper look at the Long Covid cascade and the foundational
        supportive-care stack that runs alongside the protocol, see the{" "}
        <Link href="/long-covid-basics">Long Covid Basics</Link> page. For the
        Herxheimer triage chart, the stop rules in full and a pointer to the
        page that covers each symptom, see{" "}
        <Link href="/symptom-management">Symptom Management</Link>.
      </p>

      <h2>Frequently Asked Questions</h2>
      <div className="guiding-questions box-info">
        {mcasFaq.map((item) => (
          <div className="question-item" key={item.question}>
            <span className="question-label">{item.question}</span>
            {item.answer}
          </div>
        ))}
      </div>

      <RefeedPlanPromo source="mcas-and-dry-fasting" />
      <GuidanceBox />

      <ReferencesSection
        refs={[
          {
            citation:
              "STIMULATE-ICP trial, drug arms (colchicine, rivaroxaban, famotidine plus loratadine). The Lancet Infectious Diseases, published 8 July 2026.",
            note: "778 non-hospitalised adults with long Covid across 12 NHS clinics, open-label: famotidine plus loratadine gave a small fatigue reduction at 12 weeks that disappeared 12 weeks after stopping; the trial concludes that current evidence does not support routine repurposed drug therapy",
          },
        ]}
      />
    </>
  );
}
