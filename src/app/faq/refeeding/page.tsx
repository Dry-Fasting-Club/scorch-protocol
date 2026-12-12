import type { Metadata } from "next";
import GuidanceBox from "@/components/GuidanceBox";
import HealthyFasterNote from "@/components/HealthyFasterNote";
import PaidContentBlock from "@/components/PaidContentBlock";
import FaithBlock from "@/components/FaithBlock";
import JsonLd from "@/components/JsonLd";
import { faqPageLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Refeeding Strategy FAQ",
  description:
    "Refeeding FAQ: How to avoid refeeding syndrome, what to eat first, electrolyte management, and calorie ramp-up schedule.",
};

const faqItems = [
  {
    question: "Why do you say the refeed is \"dangerous\"?",
    answer: "Your body has switched entirely to fat oxidation during the fast. The pancreas has stopped making insulin and stomach acid is low. Introducing a complex meal or too much salt too soon risks Refeeding Syndrome: massive fluid retention, electrolyte antagonism, and renal stress. The Khoroshilov 1994 thesis found improper refeeding (too fast, or wrong foods) was the primary cause of adverse reactions in 13% of dropout cases. You must wake up the machinery slowly.",
  },
  {
    question: "Can I speed up the refeed? I feel fine after 1 day.",
    answer: "Yes, but with conditions. The slow refeed is a safety buffer. If you have completed the T3 Therapy Phase and your basal body temperature is consistently above 37 degrees C, your digestive enzymes and insulin sensitivity are likely more robust. In that case you can compress the liquid phase (days 1 and 2 after a long dry fast) to a single day instead of two. However, Zero Fat and Zero Protein for the first few days remains non-negotiable to prevent insulin resistance rebound.",
  },
  {
    question: "Many protocols recommend vegetable broth or bone broth. You recommend fruit and rice. Why?",
    answer: "This reflects the difference between a Clinical Model and a Metabolic/Bio-Energetic Model. The Clinical Model focuses on gentle rehydration and electrolytes using broth or vegetable juice, which is safer for the gut but slower for energy. The Metabolic Model uses simple sugars (fruit and rice) to signal abundance to the hypothalamus immediately, creating a stronger hormonal rebound, but it requires strict avoidance of fat to work safely. After the main fast, the water days have already rehydrated you, so refeed day 1 starts at kompot (a weak unsweetened fruit infusion) and the plant-first pace is the default for the chronically ill. After a practice fast, the refeed ladder starts on plain water, then kompot, for the same hydration safety as broth without a mineral load on kidneys that are still holding water. On the ladder, unsalted broth and small amounts of coconut water join on day 2, and the glucose needed for T3 conversion comes from cooked vegetables first on day 3, then some raw fruit later that day, and rice from day 4.",
  },
  {
    question: "I am craving salt like crazy. Can I have just a pinch?",
    answer: "Caution is warranted. Your kidneys have been hoarding sodium (aldosterone is high). Adding dietary salt while aldosterone remains elevated causes your body to super-saturate with water, producing puffiness or edema. However, if you feel dizzy or have low blood pressure (hyponatremia symptoms), a tiny pinch under the tongue is a medical necessity. Use your symptoms, not your cravings, as the guide. POTS is the exception: extra salt is a very common tool for keeping it manageable, it is trial and error, and you will know if you need it.",
  },
  {
    question: "My ankles are swollen (Edema) on Day 3. Did I ruin it?",
    answer: "You did not ruin the healing, but you overstressed the kidneys. This usually means you consumed sodium or too much volume too fast. The fix typically involves eating a high-potassium diet to flush the excess sodium. The swelling will often subside on its own if you slow down with sodium. A future dry fast or sauna session may also help if it persists.",
  },
  {
    question: "I gained all the weight back in 3 days. Is that fat?",
    answer: "No. It is physically impossible to gain 5 lbs of fat in 3 days. This is Glycogen Replenishment plus Water Weight. Every gram of carbohydrate stores approximately 3 grams of water. As you refill your muscles, they pull water in. This is healthy intracellular hydration. Do not panic.",
  },
  {
    question: "Why do I have to wait about 7 days for eggs and fish, and longer for meat?",
    answer: "On the refeed ladder a soft egg and low-fat fish come back on day 7, chicken about day 12, then red meat. Three reasons. First, protein (amino acids) shuts down autophagy instantly; a slow taper preserves more of the healing benefits. Second, your stomach has stopped producing pepsin (the protein-digesting enzyme); if you eat meat too soon, it ferments rather than digests properly. Third, protein and insulin are what switch the body's growth signal (mTOR) back on, and a 2024 mouse study found that the first day of refeeding after a fast is a burst of stem-cell growth in the gut, in which a deleted tumour-suppressor gene produced more tumours. Nobody has measured that in people, but it is why days 1 to 3 carry no protein powders, no leucine or BCAA supplements, and no steak.",
  },
  {
    question: "I felt great fasting, but now I feel tired and achy after eating. Why?",
    answer: "This is Metabolic Switching Fatigue combined with electrolyte rebalancing. As your body transitions from ketosis back to glucose metabolism it can cause fatigue and achiness. This is normal and temporary.",
  },
  {
    question: "Should I take probiotics or vitamins immediately?",
    answer: "Mostly no. Your gut mucosa is open and sensitive during early refeeding; strong supplements can irritate it. Two exceptions. Vitamin B1 (benfotiamine) starts on refeed day 1, before the carbohydrates scale up. And the antivirals, whether or not you know you carry one of the nine herpesviruses (HSV-1, HSV-2, VZV, EBV, CMV, HHV-6A, HHV-6B, HHV-7, or HHV-8): L-lysine is already back from water day 1, keeps going, and carries refeed days 1 and 2, for everyone. For the chronically ill, valacyclovir joins on refeed day 3 at the earliest (never during a fast) and runs to day 10 at the least, and for most it keeps running between fasts. Monolaurin and olive leaf are only the much weaker fallback, from the first meal, for anyone who cannot get valacyclovir or will not take it. You do not wait because the reactivation window is open right now, in the energetic trough between the fasted and fully refed states, and L-lysine is gentle enough for an open gut. Probiotics come as raw ferments once cooked food is in, kefir first (with MCAS, ferments wait two weeks; see the MCAS page). Note that T3 is not running at this point. In the current protocol you finish the entire fast with no T3, keep the antiviral coverage going across the refeed, and T3 therapy does not begin until at least a month after the fast ends, so it plays no part in this early-refeed decision. Monolaurin and L-lysine together disrupt viral envelopes and block arginine-dependent replication.",
  },
  {
    question: "When does T3 therapy actually start? I thought it ran during the fast.",
    answer: "It does not run during the fast anymore. You finish the whole fasting block, dry fast then water fast, with no T3 on board. Across the refeed you keep the antiviral coverage going, and during the first seven days, where your case calls for it, we add mitochondrial support, methylene blue and in some cases ethyl pyruvate, decided case by case with no fixed dose published here. T3 therapy begins only at least a month after the fast ends, and only if how you come out of the fast shows you need it. One month is the minimum buffer: in my experience starting T3 early looked worse than waiting, because the body needs that time to recalibrate, and the thyroid system alone can take one to four months. Running hot, holding your weight and feeling great means you skip T3 this cycle, while cold, weight stuck and the old symptoms back means the 30-day course runs on the Wilson's pattern (ramp, hold, taper) described on the T3 Therapy page. Starting T3 on top of a gut and metabolism that are still coming back online is the mistake this sequence is built to prevent.",
  },
  {
    question: "When can I go back to \"normal\" eating?",
    answer: "The Khoroshilov standard is: refeed length equals fast length. In the Scorch Protocol the full fasting block is 10 days (5 dry + 5 water), so be strict for at least 10 days. After that you are biologically safe, but for maximum tissue remodeling the protocol recommends extending the High Carb/Low Fat phase for 2 to 4 weeks so the new cells can settle in and the thyroid can recover. Whatever you eat in those first two weeks, the consolidation window's mutagen rules hold for refeed days 1 to 14: no alcohol, nicotine, smoked, charred or processed meat, mouldy food, sunburn, elective scans or new drugs you do not need. The rules rest on one mouse study and have not been measured in people; they cost nothing to keep.",
  },
];

export default function RefeedingFaqPage() {
  return (
    <>
      <JsonLd data={faqPageLd(faqItems)} />
      <h1>Refeeding: The Art of Landing</h1>
      <p>
        Refeeding is not just &ldquo;eating again.&rdquo; It is a biological
        surgery where you reconstruct your microbiome, hormones, and immune
        system. The following questions integrate findings from the Khoroshilov
        Thesis (1994) with the Scorch Protocol&rsquo;s metabolic objectives.
      </p>

      <HealthyFasterNote source="faq-refeeding" />

      <div className="guiding-questions">

        <div className="question-item">
          <h3>1. Why do you say the refeed is &ldquo;dangerous&rdquo;?</h3>
          <div className="answer-text">
            <p>
              Because your body has switched its machinery entirely to fat
              oxidation. Your pancreas has stopped making insulin, and your
              stomach acid is low. If you dump a complex meal (steak and
              potatoes) or too much salt into this system, you risk{" "}
              <strong>Refeeding Syndrome</strong>: massive fluid retention,
              electrolyte antagonism, and renal stress. You must &ldquo;wake
              up&rdquo; the machinery slowly.
            </p>
          </div>
          <div className="faq-data-box faq-data-orange">
            <strong>🧪 The Research (Khoroshilov 1994):</strong>
            <br />
            The study emphasizes that the refeeding period is critical for
            &ldquo;consolidating therapeutic effects.&rdquo; It notes that
            improper refeeding (too fast, or wrong foods) was the primary cause
            of adverse reactions like edema and intestinal colic in the 13% of
            dropout cases.
          </div>
        </div>

        <div className="question-item">
          <h3>2. Can I speed up the refeed? I feel fine after 1 day.</h3>
          <div className="answer-text">
            <p>
              <strong>Yes, but with conditions.</strong> The &ldquo;Slow
              Refeed&rdquo; is a safety buffer. If you have done multiple fasts,
              or better yet, if you have completed the{" "}
              <strong>T3 Therapy Phase</strong> and your basal metabolic rate
              (body temp) is consistently high (&gt;37&deg;C), your digestive
              enzymes and insulin sensitivity are likely more robust.
            </p>
            <p>
              In this specific case, you can compress the &ldquo;Liquid
              Phase&rdquo; (days 1 and 2 after a long dry fast) to a single day instead of two. However, the
              rule of <strong>Zero Fat/Zero Protein</strong> for the first few
              days remains non-negotiable to prevent insulin resistance rebound.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>
            3. Many protocols recommend vegetable broth or bone broth. You
            recommend fruit and rice. Why?
          </h3>
          <div className="answer-text">
            <p>
              This is the difference between a &ldquo;Hygienic/Clinical
              Model&rdquo; and a &ldquo;Metabolic/Bio-Energetic Model.&rdquo;
            </p>
            <p>
              <strong>Clinical Model:</strong> Focuses on gentle rehydration
              and electrolytes (Broth, Veg Juice). This is safer for the gut
              but slower for energy.
            </p>
            <p>
              <strong>Metabolic Model:</strong> Focuses on spiking the thyroid
              and fueling stem cells. We use simple sugars (Fruit/Rice) to
              signal &ldquo;abundance&rdquo; to the hypothalamus immediately.
              This creates a stronger hormonal rebound but requires strict
              avoidance of fat to work safely.
            </p>
          </div>
          <div className="faq-data-box faq-data-orange">
            <strong>🧪 Analysis:</strong>
            <br />
            Khoroshilov&rsquo;s data supports starting with 100-200mL of
            water/broth to avoid &ldquo;washout.&rdquo; The Scorch Protocol
            follows the same shape. After the main fast the water days do
            that rehydrating, so refeed day 1 starts at kompot (a weak
            unsweetened fruit infusion) and the plant-first pace is the default
            for the chronically ill. After a practice fast, on the refeed
            ladder, the first fluid is plain water, about a cup an hour for the
            first four hours, then kompot once urination is normal. Coconut
            water comes in on day 2, unsweetened and in small amounts, when
            the kidneys are awake enough to handle its potassium. The glucose
            that drives T3 conversion comes from cooked vegetables first on day
            3, then some raw fruit later that day, and the rice from day 4.
          </div>
        </div>

        <div className="question-item">
          <h3>4. I am craving salt like crazy. Can I have just a pinch?</h3>
          <div className="answer-text">
            <p>
              <strong>Caution.</strong> Your kidneys have been hoarding sodium
              for days (Aldosterone is high). If you add dietary salt now,
              while Aldosterone is still high, your body will super-saturate
              with water. This causes the &ldquo;puffiness&rdquo; or Edema.
            </p>
            <p>
              However, if you feel dizzy or have low blood pressure
              (Hyponatremia symptoms), a tiny pinch under the tongue is a
              medical necessity. Use your symptoms, not your cravings, as the
              guide.
            </p>
            <p>
              POTS is the exception: extra salt is a very common tool for
              keeping it manageable, it is trial and error, and you will know
              if you need it.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>5. My ankles are swollen (Edema) on Day 3. Did I ruin it?</h3>
          <div className="answer-text">
            <p>
              You didn&rsquo;t ruin the healing, but you overstressed the
              kidneys. This usually means you consumed sodium or simply too much
              volume too fast.
            </p>
            <p>
              The fix is not easy, but sometimes requires eating a high
              potassium diet, or performing another dry fast or sauna in the
              future. Often the swelling will subside by itself if you slow down
              with the sodium.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>6. I gained all the weight back in 3 days. Is that fat?</h3>
          <div className="answer-text">
            <p>
              <strong>No.</strong> It is physically impossible to gain 5lbs of
              fat in 3 days. This is{" "}
              <strong>Glycogen Replenishment + Water Weight</strong>.
            </p>
            <p>
              Every gram of carbohydrate stores ~3 grams of water. As you
              refill your muscles (which were flat), they pull water in. This
              is healthy &ldquo;Intracellular Hydration.&rdquo; Do not panic.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>7. Why do I have to wait about 7 days for eggs and fish, and longer for meat?</h3>
          <div className="answer-text">
            <p>
              On the refeed ladder a soft egg and low-fat fish come back on day
              7, chicken about day 12, then red meat. Three reasons:
              <br />
              1. <strong>Autophagy braking:</strong> Protein (Amino Acids) shuts
              down autophagy instantly. We want a &ldquo;soft landing&rdquo;
              where autophagy tapers off slowly.
              <br />
              2. <strong>Enzymes:</strong> Your stomach has stopped producing
              Pepsin (protein-digesting enzyme). If you eat meat now, it will
              rot/ferment rather than digest.
              <br />
              3. <strong>Growth signal:</strong> Protein and insulin switch
              mTOR, the body&rsquo;s master growth switch, back on. A 2024
              mouse study found that the first day of refeeding after a fast is
              a burst of stem-cell growth in the gut, and a tumour-suppressor
              gene deleted during that burst produced more tumours (Imada
              2024). Nobody has measured this in people, but it is why days 1
              to 3 carry no protein powders, no leucine or BCAA supplements,
              and no steak. More on the{" "}
              <a href="/refeeding#mutagen-holiday">Refeed page</a>.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>
            8. I felt great fasting, but now I feel tired and achy after
            eating. Why?
          </h3>
          <div className="answer-text">
            <p>
              This is <strong>Metabolic Switching Fatigue</strong> and
              electrolyte rebalance. As your body transitions from ketosis to
              glucose metabolism, it can cause fatigue and achiness.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>9. Should I take probiotics or vitamins immediately?</h3>
          <div className="answer-text">
            <p>
              <strong>Mostly no.</strong> Your gut mucosa is &ldquo;open&rdquo;
              and sensitive. Strong supplements can irritate it.
            </p>
            <p>
              <strong>Exception: vitamin B1.</strong> Benfotiamine starts on
              refeed day 1, before the carbohydrates scale up.
            </p>
            <p>
              <strong>Exception: antivirals.</strong> Whether or not you know
              you carry one of the nine herpesviruses (HSV-1, HSV-2, VZV, EBV,
              CMV, HHV-6A, HHV-6B, HHV-7, or HHV-8),{" "}
              <strong>L-lysine</strong> is already back from water day 1, keeps
              going across the refeed, and carries refeed days 1 and 2, for
              everyone. For the chronically ill,{" "}
              <strong>valacyclovir</strong> joins on refeed day 3 at the
              earliest (never during a fast) and runs to day 10 at the least,
              and for most it keeps running between fasts.{" "}
              <strong>Monolaurin</strong> and olive leaf are only the much
              weaker fallback, from the first meal, for anyone who cannot get
              valacyclovir or will not take it. You do not wait
              because the reactivation window is open right now, in the
              energetic trough between the fasted and fully refed states, and
              L-lysine is gentle enough for an open gut. Probiotics come as raw
              ferments once cooked food is in, kefir first (with MCAS, ferments
              wait two weeks; see the{" "}
              <a href="/mcas-and-dry-fasting">MCAS page</a>). Note that T3 is not
              running at this point. In the current protocol you finish the
              entire fast with no T3, keep the antiviral coverage going across
              the refeed, and T3 therapy does not begin until at least a month
              after the fast ends, so it plays no part in this early-refeed
              decision. Monolaurin and L-lysine together disrupt viral envelopes
              and block arginine-dependent replication. This also applies to
              Lyme herbal protocols, but those must be reintroduced very gently.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>
            10. When does T3 therapy actually start? I thought it ran during
            the fast.
          </h3>
          <div className="answer-text">
            <p>
              It does not run during the fast anymore. You finish the whole
              fasting block, dry fast then water fast, with no T3 on board.
              Across the refeed you keep the antiviral coverage going, and
              during the first seven days, where your case calls for it, we add
              mitochondrial support, methylene blue and in some cases ethyl
              pyruvate, decided case by case with no fixed dose published here.
              T3 therapy begins only at least a month after the fast ends, and
              only if how you come out of the fast shows you need it. One month is the minimum buffer: in my
              experience starting T3 early looked worse than waiting, because
              the body needs that time to recalibrate, and the thyroid system
              alone can take one to four months. Running hot, holding your weight
              and feeling great means you skip T3 this cycle. Cold, weight
              stuck and the old symptoms back means the 30-day course runs on
              the Wilson&rsquo;s pattern (ramp, hold, taper) described on the{" "}
              <a href="/t3-therapy">T3 Therapy</a> page. Starting T3 on top of
              a gut and metabolism that are still coming back online is the
              mistake this sequence is built to prevent.
            </p>
          </div>
        </div>

        <div className="question-item">
          <h3>11. When can I go back to &ldquo;normal&rdquo; eating?</h3>
          <div className="answer-text">
            <p>
              The Khoroshilov standard is:{" "}
              <strong>Refeed length = Fast length.</strong>
              <br />
              In the Scorch Protocol, the full fasting block is 10 days (5 dry
              + 5 water), so be strict for at least 10 days. After that, you
              are biologically &ldquo;safe,&rdquo; but for maximum tissue
              remodeling, the Scorch Protocol recommends extending the &ldquo;High
              Carb/Low Fat&rdquo; phase for 2 to 4 weeks so the new cells can
              settle in and the thyroid can recover.
            </p>
            <p>
              Whatever you eat in those first two weeks,{" "}
              <strong>the consolidation window&rsquo;s mutagen rules</strong>{" "}
              hold for refeed days 1 to 14: no alcohol,
              nicotine, smoked, charred or processed meat, mouldy food,
              sunburn, elective scans or new drugs you do not need. The rules
              rest on one mouse study and have not been measured in people; they
              cost nothing to keep. The reasoning is on the{" "}
              <a href="/refeeding#mutagen-holiday">Refeed page</a>.
            </p>
          </div>
        </div>

      </div>

      {/* FaithBlock hidden for now: to restore, remove the `false && (` wrapper and matching `)` */}
      {false && (
      <FaithBlock
        title="At the Proper Time We Will Reap if We Do Not Give Up"
      >
        <p>
          <strong>Galatians 6:9: &ldquo;Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.&rdquo;</strong>
        </p>
        <p>
          The refeeding phase demands patience in a culture that has none. The people who healed most fully were not the ones who rushed. They were the ones who finally, after years of fighting their own body, learned to cooperate with it. Every question on this page is ultimately a question about trust. <strong>At the proper time you will reap. Do not give up.</strong>
        </p>
      </FaithBlock>
      )}

      <GuidanceBox />
      <PaidContentBlock sectionSlug="faq/refeeding" sectionTitle="Refeeding Strategy" />
    </>
  );
}
