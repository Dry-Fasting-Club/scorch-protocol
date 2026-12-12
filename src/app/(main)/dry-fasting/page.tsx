import type { Metadata } from "next";
import GuidanceBox from "@/components/GuidanceBox";
import PaidContentBlock from "@/components/PaidContentBlock";
import FaithBlock from "@/components/FaithBlock";
import MermaidCharts from "@/components/MermaidCharts";
import KeyTakeaways from "@/components/KeyTakeaways";
import StarterKitCallout from "@/components/StarterKitCallout";
import EmailCapture from "@/components/EmailCapture";
import RefeedPlanPromo from "@/components/RefeedPlanPromo";
import HealthyFasterNote from "@/components/HealthyFasterNote";
import JsonLd from "@/components/JsonLd";
import ReferencesSection from "@/components/ReferencesSection";
import ProtocolFurtherReading from "@/components/ProtocolFurtherReading";
import { medicalWebPageLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Phase 2: The Dry Fast",
  description:
    "Phase 2: A step-by-step guide to dry fasting safely: day-by-day breakdown, red flags, weight milestones, and refeeding timing.",
  alternates: { canonical: "https://scorchprotocol.com/dry-fasting" },
};

const dryFastStages = `graph LR
  D0["Day 0<br/>Last meal<br/>Prep complete"] --> D1["Day 1<br/>Glycogen burn<br/>Cortisol surge<br/>HR up 10-20 bpm"]
  D1 --> D2["Day 2<br/>Acidosis onset<br/>Ketones ramping<br/>Hunger fades"]
  D2 --> D3["Day 3<br/>ACIDOTIC CRISIS<br/>pH 7.40 → 7.34<br/>Parasympathetic flip<br/>The hard wall"]
  D3 --> D4["Day 4-5<br/>Deep repair phase<br/>Healing fever<br/>Mental clarity<br/>Stem cells active"]
  D4 --> D7["Day 7-9 (extension)<br/>2nd ACIDOTIC CRISIS<br/>pH drops further<br/>Per case with me, not at home"]

  style D0 fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1
  style D1 fill:#713f12,stroke:#eab308,stroke-width:2px,color:#fde047
  style D2 fill:#713f12,stroke:#eab308,stroke-width:2px,color:#fde047
  style D3 fill:#7c2d12,stroke:#f97316,stroke-width:3px,color:#fdba74
  style D4 fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#86efac
  style D7 fill:#7f1d1d,stroke:#ef4444,stroke-width:2px,color:#fca5a5`;

export default function DryFastingPage() {
  return (
    <>
      <JsonLd data={medicalWebPageLd({ name: "Phase 2: The Dry Fast", description: "Phase 2: A step-by-step guide to dry fasting safely: day-by-day breakdown, red flags, weight milestones, and refeeding timing.", path: "/dry-fasting", breadcrumbName: "The Dry Fast" })} />
      <h1>Phase 2: The Dry Fast (The Scorch)</h1>
      <StarterKitCallout />

      <KeyTakeaways points={[
        "The fast is the push out of the stuck state: a short, deliberate stress that clears damaged cells and mitochondria and takes away the growth signal that keeps sick cells defending. Deeper fasts go deeper and may bring results faster, but they demand a stricter refeed and more care; how far is set with me, and five days dry is the cap at home because five days is still safe there. Anything past five days is per case with me, not a home fast; some people get their best results from seven to nine days, once five is very comfortable.",
        "Build up gradually: start with 36 hours, then 72 hours, then 5 days dry. Do not jump straight to a long fast. The 36-hour and 72-hour rungs go straight to the refeed, with no water days and no T3 course after them.",
        "The full protocol is 5 days dry followed by 5 days water (not food). Never reverse that order. A soft dry fast (showers and brushing, nothing swallowed) is acceptable under three days; past the three-day mark it is a hard dry fast, with no water contact at all.",
        "Day 3 is the hard wall (acidotic crisis). Days 4 to 5 are where deep repair and stem cell activity happen.",
        "Feeling worse mid-fast: go on walks, do massages, move the whole system. If it starts to feel really bad, or the pain is excruciating, break the fast. While heart rate, blood pressure and urination look fine, you can continue.",
        "Stop if your resting heart rate stays above 120 bpm or falls under 40, your top blood pressure number goes under 80 or over 180 or drops more than 30 on standing, you have had no urine for 24 hours, you faint or get very dizzy, you feel confused or get blurry vision, you have severe chest pain (and get help), new swelling of your legs or face, or strong kidney pain that does not ease with walking and belly massage. Weight and temperature are tracked but are not stop rules, and a mild viral flare is not a reason to stop.",
        "A cycle is a fast, the refeed and at least a month to recalibrate, and, if the refeed shows a metabolic slowdown, a 30-day T3 course. The next fast opens two weeks after the T3 course ends. Fast first, always; T3 before the fast is only for the person fasting has already failed.",
        "After the full block (five dry days, then five water days), refeeding starts at kompot, because the water days have already rehydrated you, and the plant-first pace is the default for the chronically ill. After a practice fast with no water days, it starts with plain water, about a cup an hour for the first four hours, then kompot; coconut water waits for day 2. Eating too much too fast is dangerous.",
        "No T3 during the fast. You finish the dry and water fast clean, keep antiviral coverage running through the refeed, and T3 therapy only begins at least a month after the fast ends.",
      ]} />

      <HealthyFasterNote source="dry-fasting" />

      <h2>Step 1: Getting Ready</h2>
      <p>Preparing correctly avoids a &ldquo;detox crash&rdquo; and makes the fast easier.</p>

      <div className="guiding-questions">
        <h3>Pre-Fast Checklist</h3>
        <div className="question-item">
          <span className="question-label">Hard Stops:</span>
          Do <strong>NOT</strong> start if you are pregnant or breastfeeding,
          under 18, have type 1 diabetes, active cancer, active kidney or
          heart disease or a significant arrhythmia, are underweight (BMI under 18.5) or have an eating
          disorder, have a current acute infection, or are still on diuretics
          (they are weaned off with your prescriber first). These are
          absolute contraindications, not suggestions. With active cancer,
          any multi-day dry fast is out; short dry fasts, or water fasts
          alongside treatment where your oncology team allows them, are case
          by case with me. Any cancer history, however old, is a
          conversation with me before you start (see the{" "}
          <a href="/contraindications">contraindications page</a>).
        </div>
        <div className="question-item">
          <span className="question-label">Support Team:</span>
          Have you set up a way to check in daily with someone you trust? (Very
          important for fasts over 3 days).
        </div>
      </div>

      <ul>
        <li>
          <strong>Choosing Your Path:</strong> Preparation comes in two roads.
          <ul>
            <li>
              <em>Plant-based path (gold standard, the default):</em> A whole-food,
              salt/oil/sugar-free taper over the final days (from two weeks
              out if you can, from five days out at the latest), finishing on
              raw and steamed vegetables and a juice-only last day. It heals deeper and gets you closest to
              fully healed, but it asks for precision.
            </li>
            <li>
              <em>Ketogenic path (the exception):</em> 50g of carbs a day or
              less for <strong>1 to 2 months</strong> before you start. Far more
              forgiving, and the right call for gut cases: SIBO, heavy
              bloating, or carbs you do not yet tolerate.
            </li>
          </ul>
          The full breakdown of both paths is on the{" "}
          <a href="/preparation">Preparation page</a>.
        </li>
        <li>
          <strong>Get Your Mind Right:</strong> Write down why you are doing
          this and focus your mind. A strong mindset helps you through the tough
          emotional parts.
        </li>
      </ul>

      <h2>Step 2: Starting Slowly</h2>
      <p>
        <strong>Do NOT jump straight to 5 days.</strong> You must build up your
        body&rsquo;s strength.
      </p>
      <table>
        <tbody>
          <tr>
            <td style={{ width: "30%" }}>
              <strong>1. Beginner</strong>
              <br />
              &ldquo;The First Step&rdquo;
            </td>
            <td>
              Start with a <strong>36-hour</strong> dry fast. Then recover fully.
            </td>
          </tr>
          <tr>
            <td>
              <strong>2. Intermediate</strong>
              <br />
              &ldquo;The Scorch&rdquo;
            </td>
            <td>
              After a successful 36-hour fast (and a week-long break), try{" "}
              <strong>72 hours</strong>.
            </td>
          </tr>
          <tr>
            <td>
              <strong>3. Advanced</strong>
              <br />
              &ldquo;Deep Repair&rdquo;
            </td>
            <td>
              Only after finishing 72 hours successfully, move to{" "}
              <strong>5 days dry</strong>, followed immediately by{" "}
              <strong>5 days water</strong> (10 days total). This is the full
              Scorch Protocol fasting block.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        <em>
          Between the build-up fasts: recover fully with 5 to 10 days of
          normal eating before the next step up. You have cleared a rung when
          your waking temperature and pulse are back at your own baseline, you
          are eating normally, and you feel at least as good as before it; a
          rung you cleared in the past year counts. The 36-hour and 72-hour
          rungs go straight to the refeed, with no water days after them, and
          there is no T3 course after a rung: the T3 decision is read after
          the main fast only. Once you are running the full protocol, the
          rhythm is a cycle: a fast, the refeed and at least a month to
          recalibrate, and, if the refeed shows a metabolic slowdown, a 30-day
          T3 course, with the next fast opening two weeks after the T3 course
          ends.
        </em>
      </p>

      <div className="guiding-questions box-info">
        <h3>How Deep: Five Days Is the Cap, Not a Wall</h3>
        <p>
          I cap the Scorch Protocol at five days dry because five days is still
          safe to do at home, and it does get a bit difficult by then. Once you
          are very comfortable with five, going longer is a case-by-case call
          with me, and never a home fast: anything past five days dry,
          including a nine-day fast at a supervised retreat, is set per case.
          Some people get their best results from a seven-to-nine-day
          fast. In my observation the deeper fasts clear more of the allergic
          and autoimmune load, and they demand a stricter refeed and more care;
          how far you go is set with me. The margin
          narrows with every day past five, so this is an extension you earn
          with comfortable five-day fasts behind you, not a target you set from
          the start.
        </p>
        <p>
          <em>
            What the evidence says: the measured dry-fasting literature stops
            at day five. Khoroshilov&rsquo;s thesis studied six healthy men for
            68 hours and his own method is a dry start of one to three days by
            individual tolerance, then water fasting (Khoroshilov 1994); the two
            Athens studies took twenty healthy,
            unmedicated adults through five dry days with a physician checking
            bloods daily, and their authors call medical supervision obligatory
            (Papagiannopoulos 2013; Papagiannopoulos-Vatopaidinos 2020), so
            &ldquo;safe at home&rdquo; is my judgement, not theirs. Nothing
            measures a human past day five without water, and no study
            compares five against seven to nine days on any immune or clinical
            endpoint; the one published harm report from a multi-day dry fast
            is kidney failure on day four, alone, in a single conference
            abstract (Philip 2026). The deeper immune reset and the
            allergic and autoimmune clearing are my observation; the
            regeneration science behind the idea comes from water-type fasting
            cycles, mostly in mice (Cheng 2014).
          </em>
        </p>
      </div>

      <h2>Step 3: The Dry Fast (The Scorch)</h2>
      <p>
        <strong>How it works:</strong> Your body starts getting water by
        burning old, damaged cells and fat. This speeds up deep cleaning
        (autophagy) and releases new building blocks (stem cells).
      </p>

      <h3>The Stages of a 5-Day Fast</h3>

      <div style={{ margin: "1.5rem 0" }}>
        <MermaidCharts charts={[dryFastStages]} />
        <p style={{ fontSize: "0.9rem", color: "#888", marginTop: "0.5rem", fontStyle: "italic", textAlign: "center" }}>
          The full arc of a dry fast. Day 3 is the hard wall (acidotic crisis); Days 4 to 5 are where the deep repair lives. Five days is the cap I set because it is still safe at home; days 7 to 9 are the extension some people reach once five days is very comfortable, set with me case by case and never at home (see How Deep above).
        </p>
      </div>

      <ul>
        <li>
          <strong>Burning Sugar (0 to 24h):</strong> Your body uses up its sugar
          stores. You will feel hungry, but thirst is usually okay.
        </li>
        <li>
          <strong>The Acidosis Stage (24 to 72h):</strong> Your body switches to
          burning fat. This creates a mild &ldquo;acid&rdquo; state that
          triggers a massive &ldquo;deep clean&rdquo; (The Scorch). You might
          feel heat inside your body.
        </li>
        <li>
          <strong>The Peak Stage (Days 4 to 5):</strong> This is the deepest repair
          phase. You might feel a &ldquo;healing fever.&rdquo; You will pee
          less, and your energy might dip before you feel clear-headed.
        </li>
        <li>
          <strong>Regeneration (Day 5+):</strong> New cells are released, and
          you might feel a surge of energy as your body adapts.
        </li>
      </ul>

      <h3>What to do During the Fast</h3>
      <ul>
        <li>
          <strong>Environment:</strong> Stay in a cool room with fresh air.
          Rest as much as possible, only do very light walking.
        </li>
        <li>
          <strong>Daily Habits:</strong> Try gentle belly massage, dry skin
          brushing, and light stretching.
        </li>
        <li>
          <strong>Soft or Hard:</strong> A soft dry fast (showers, brushing
          and rinsing, nothing swallowed) is acceptable for fasts under three
          days. Once a fast passes the three-day mark it is a hard dry fast:
          no showers, no tooth brushing, no water contact.
        </li>
        <li>
          <strong>Tracking:</strong> Every day, watch your weight (you will
          lose 1 to 2 lbs per day), heart rate, blood pressure, temperature,
          urine, and the coating on your tongue. Weight and temperature are
          tracked, not stop rules.
        </li>
      </ul>

      <div className="guiding-questions box-warning">
        <h3>Feeling Worse: Push Through or Stop?</h3>
        <p>
          Feeling worse partway through is the normal texture of a dry fast,
          and the first response is movement, not panic: go on walks, do
          massages, move the whole system. The protocol has a few hacks for
          this, and the organ massage and walking notes on the{" "}
          <a href="/tips-and-tricks">Tips and Tricks</a> page are the ones I
          reach for first. The rule from there is simple. If it starts to feel
          really bad, break the fast. If the pain is excruciating, break the
          fast. As long as you are tracking heart rate, blood pressure and
          urination and they look fine, you can continue; your weight and
          temperature are tracked too, but on their own they are not reasons
          to stop. The red flags below override all of this: when to stop,
          and when to stop and assess.
        </p>
        <p>
          One pattern is different: no second wind by day 3, only complete
          exhaustion. In my experience that is a clue the thyroid system is not
          working. Stop, and consider T3 with me.
        </p>
      </div>

      <div className="guiding-questions box-danger">
        <h3>When to Stop, and When to Stop and Assess</h3>
        <ul>
          <li>Resting heart rate sustained above 120 bpm, or under 40</li>
          <li>
            Top blood pressure number under 80 or over 180, or a drop of more
            than 30 on standing
          </li>
          <li>Feeling very dizzy or fainting</li>
          <li>Feeling confused or having blurry vision</li>
          <li>No urine for 24 hours</li>
          <li>Severe chest pain: stop and get help</li>
          <li>
            Strong kidney pain that does not ease with walking and belly
            massage
          </li>
          <li>New swelling of your legs or face</li>
        </ul>
        <p>
          Waking with no urine at all is a red flag: stop and assess. Weight
          and temperature are tracked but are not stop rules: a large drop on
          the scale can be water weight, and a temperature reading alone is
          not a reason to stop while you feel fine (37.5&deg;C is the normal
          acidotic fire). A mild viral flare during the fast is not a reason
          to stop either: stopping breaks the whole cycle of healing, and
          viral reactivation is dealt with in the refeed, which is where the
          focus goes. A flare that feels really bad is handled like anything
          else that feels really bad (see above). The full
          triage is on the <a href="/symptom-management">Symptom Management</a>{" "}
          page, under Herxheimer vs Warning Sign.
        </p>
      </div>

      <h2>Step 3B: The Water Fast (Days 6 to 10)</h2>
      <p>
        After completing the 5-day dry fast, you do <strong>not</strong> break
        the fast with food. You transition directly into a 5-day water fast.
        This is not a cool-down period: it is its own distinct and powerful
        therapeutic phase.
      </p>

      <div
        style={{
          backgroundColor: "rgba(220,53,69,0.12)",
          border: "1px solid rgba(220,53,69,0.35)",
          borderRadius: "8px",
          padding: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        <h3 style={{ color: "#ff6b6b", marginTop: 0 }}>
          Order Is Locked: Never Reverse This
        </h3>
        <p style={{ marginBottom: 0 }}>
          The sequence is always <strong>dry fast first, water fast second.</strong>{" "}
          Going the other way (water fasting before a dry fast) is dangerous
          and defeats the purpose. The dry fast creates the internal conditions
          that make the water fast supercharged. Do not attempt this in reverse.
        </p>
      </div>

      <h3>Why the Water Fast After a Dry Fast Is Different</h3>
      <p>
        A water fast done after a 5-day dry fast is not the same as a
        standalone water fast. The dry fast has already completed the deep
        cellular cleanup: the old damaged cells are gone, toxins have been
        burned, and your body is primed at a cellular level it cannot reach
        through water fasting alone. The water fast that follows is supercharged
        by this state: you are washing through a body that has already been
        restructured from the inside.
      </p>

      <h3>What Is Allowed During the Water Fast Phase</h3>
      <ul>
        <li>
          <strong>Water:</strong> drink freely. A good mineral water, low in
          sodium, as much as you want. Your body is now able to absorb it
          properly.
        </li>
        <li>
          <strong>L-lysine, from water day 1, for everyone:</strong> the first
          thing back and the start of the antiviral cover. Better safe than
          sorry.
        </li>
        <li>
          <strong>No T3 during the fast:</strong> T3 is no longer taken during
          the water fast. It now begins only at least a month after the fast
          ends (see below).
        </li>
        <li>
          <strong>No L-carnitine:</strong> we no longer use L-carnitine. In my
          experience it works against the thyroid gains the protocol is driving
          (it blunts thyroid hormone&rsquo;s effect in the tissues), and my
          working theory is that this is part of why the thyroid slows on
          carnivore-style diets.
        </li>
        <li>
          <strong>Nothing else:</strong> no food, no juice, no broth. No
          valacyclovir either: without carbohydrates the body is still
          dehydrated, so it waits for refeed day 3 at the earliest. Ivermectin
          and fluconazole are refeed-day considerations, never water-day ones.
        </li>
        <li>
          <strong>Electrolytes:</strong> not recommended in general. Some
          people take them anyway, and that is fine; if you do, keep the
          sodium low (magnesium and potassium first), unless you have POTS.
          The fasted body holds on to sodium hard, so too much of it brings
          swelling.
        </li>
      </ul>

      <h3>No T3 During the Fast</h3>
      <p>
        You finish the whole fast, dry first and then water, with no T3 in it:
        a metabolism accelerator added while the body is deep in the fast works
        against it, so let the fast finish its job clean. What carries through
        the handoff is your antiviral coverage: L-lysine from water day 1, for
        everyone, and valacyclovir from refeed day 3 at the earliest, never
        during the fast, dry or water. For the chronically ill valacyclovir is
        a core part of the protocol; monolaurin and olive leaf stand in from
        the first meal only if you cannot get it or will not take it, and they
        are the much weaker alternative, not an equal one. The{" "}
        <a href="/viral-reactivation">Viral Reactivation</a> page has the full
        stack. A mild flare mid-fast is not a reason to stop; the focus goes
        to the refeed. T3 waits until
        at least a month after the fast, and not everyone
        needs it. It is for the person who comes out of the fast and the refeed
        still cold, with whole-body and brain fatigue that does not lift. When
        and how it starts is on the <a href="/t3-therapy">T3 Therapy</a> page,
        under When to Start T3.
      </p>
      <p>
        Fast first, always; T3 first only for the person who has struggled with
        fasting and kept getting worse; the reasoning and the evidence are on
        the <a href="/decision-tree#baselinetemp">decision tree</a>.
      </p>

      <h2>Step 4: Breaking the Fast (Refeeding)</h2>
      <p>
        <strong>Very Important:</strong> Eating too much too fast can be
        dangerous. Your refeed should last roughly as long as the fasting block.
        For a 10-day fast (5 dry + 5 water), give your body at least 10 days
        before returning to normal eating. Your antiviral coverage keeps running
        straight through this refeed window. During the first 7 days of
        refeeding we also add case-by-case mitochondrial support (methylene
        blue, and in some cases ethyl pyruvate), worked out individually rather
        than by any published dose. T3 therapy is deliberately not part of this
        window: it begins only at least a month after the fast ends.
      </p>
      <p>
        Which pace you follow depends on the fast. After the full block (five
        dry days and the five water days), the plant-first pace is the default
        for the chronically ill: day 1 starts at kompot, since the water days
        have already rehydrated you, and then five phases bring one food family
        back at a time (fruit and vegetable juice, raw fruit and vegetables,
        steamed vegetables, whole grains, legumes), with no added salt, oil or
        sugar through the phases. After a practice fast (36 or 72 hours dry,
        no water days), or for a healthy person on a shorter fast, the ladder
        below applies. Either way the refeed is always gentle and
        carbohydrate focused, never keto, with no calorie counting in the
        first week.
      </p>
      <ul>
        <li>
          <strong>The First 4 Hours:</strong>{" "}
          <strong>Plain water only.</strong> Room temperature, small sips,
          about a cup (200 to 250 ml) an hour, 1 litre at most over the four
          hours. No gulping. Not coconut water: after days without water your
          kidneys are holding on to every drop and your blood is thicker than
          normal, and a potassium load into that state is the wrong first
          move. Plain water lets the kidneys wake up.
        </li>
        <li>
          <strong>After Hour 4:</strong> Once you are urinating normally, kompot
          joins (a large pot of water with a little fruit, fresh or dried,
          simmered, strained, no sugar, cooled; it should taste like faintly
          flavoured water, not juice). Same pace, never more than a cup an
          hour. Day 1 total is about 2.5 litres across water and kompot, and
          nothing else to eat or drink: no food, no electrolyte powders.{" "}
          <em>Caveat:</em> coconut water is not part of day 1. If a diuretic
          kick-start is clearly needed, a small unsweetened coconut water may
          be added, not before about 12 hours after the first water, at most
          250 ml in an hour and 500 ml for the day.
        </li>
        <li>
          <strong>Day 1 After the Fast:</strong> Water, then kompot, no other
          food or drink. Continue your antiviral protocol (L-lysine in your water from
          day 1; for the chronically ill, valacyclovir joins on day 3 at the
          earliest, never during a fast; monolaurin and olive leaf only as the
          much weaker fallback for someone who cannot get valacyclovir or will
          not take it), and vitamin B1 (benfotiamine) starts on day 1, before
          the carbohydrates scale up. This is also where case-by-case mitochondrial support
          (methylene blue, and in some cases ethyl pyruvate) is layered in. No
          T3 yet: it does not begin until at least a month after the fast.
        </li>
        <li>
          <strong>Day 2 to 7:</strong> Day 2 is kompot, unsweetened coconut
          water in small amounts and broth with no added salt, still liquids
          only. Day 3 brings the first solid food: cooked vegetables first,
          and later in the day some raw fruit, to get raw fibre into the
          body. White rice joins on day 4; from there follow the food
          ladder on the <a href="/refeeding">Refeeding Page</a>. Through this
          first week, keep the antiviral coverage and the case-by-case
          methylene blue (and, for some, ethyl pyruvate) support going. T3 has
          still not started.
        </li>
        <li>
          <strong>A Month After the Fast:</strong> Decide on T3. If the fast left you
          running hot, holding your weight and feeling great, you skip it this
          cycle. If the metabolic slowdown is there, begin the 30-day T3
          course; one month after the fast is the minimum, because the body
          needs that time to recalibrate. See the <a href="/t3-therapy">T3 Therapy</a> page for the
          ramp, hold, and taper.
        </li>
      </ul>

      <h3>What to Expect at Each Stage</h3>
      <ul>
        <li>
          <strong>36 Hours:</strong> A quick energy reset and light detox.
        </li>
        <li>
          <strong>72 Hours:</strong> Deep cleaning starts and inflammation goes
          down.
        </li>
        <li>
          <strong>5 Days Dry:</strong> Maximum repair, new stem cells are
          released. The body is primed for the water phase.
        </li>
        <li>
          <strong>5 Days Dry + 5 Days Water (10 Days Total):</strong> The full
          protocol fasting block. Deep cellular restructuring followed by a
          supercharged water fast that carries straight into a guided refeed.
          This is the definitive version.
        </li>
        <li>
          <strong>7 to 9 Days Dry (the extension):</strong> For people who are
          already very comfortable with five days, set with me. The second
          acidotic crisis; the refeed discipline rises with every extra day.
        </li>
      </ul>

      {/* FaithBlock hidden for now: to restore, remove the `false && (` wrapper and matching `)` */}
      {false && (
      <FaithBlock
        title="Jesus on Fasting: What is Done in Secret, God Rewards"
      >
        <p>
          <strong>Matthew 6:17-18: &ldquo;But when you fast, put oil on your head and wash your face, so that it will not be obvious to others that you are fasting, but only to your Father, who is unseen; and your Father, who sees what is done in secret, will reward you.&rdquo;</strong>
        </p>
        <p>
          Jesus did not debate whether fasting was valid. He assumed you would do it, and told you how. The dry fast is one of the most private things a person can do: no food, no water, no performance. Just you and God and the silence. In that silence, old grief surfaces and old fears dissolve. I found that the fast was also a confrontation with truth. <em>Evil propagates when good men look away.</em> The fast is a recommitment to looking directly at what is true, in your body, your spirit, and the world.
        </p>
        <p>
          <strong>Your Father sees what is done in secret. He will reward you.</strong>
        </p>
      </FaithBlock>
      )}

      <EmailCapture compact source="dry-fasting-footer" />
      <RefeedPlanPromo source="dry-fasting" />
      <GuidanceBox />
      <PaidContentBlock sectionSlug="dry-fasting" sectionTitle="Phase 2: The Dry Fast" />

      <ReferencesSection
        refs={[
          {
            citation:
              "Papagiannopoulos IA, Sideris VI, Boschmann M, Koutsoni OS, Dotsika EN. Anthropometric, Hemodynamic, Metabolic, and Renal Responses during 5 Days of Food and Water Deprivation. Forsch Komplementmed, 2013;20(6):427-433.",
            href: "https://doi.org/10.1159/000357718",
            note: "5 days of total food and water deprivation was hemodynamically stable in healthy adults (~1.4 kg/day weight loss)",
          },
          {
            citation: "Hyperosmotic Stress Induces Unconventional Autophagy Independent of the Ulk1 Complex.",
            note: "dehydration triggers autophagy independently of the nutrient-sensing pathway, and turns on faster",
          },
          {
            citation: "Hypertonic stress promotes autophagy and microtubule-dependent autophagosomal clusters. Autophagy, 2013.",
            note: "hypertonic (dehydration) stress rapidly clears p62-positive protein aggregates",
          },
          {
            citation: "Absolute fasting: the effect of the complete absence of food and water on the human body (Khoroshilov).",
            note: "metabolic-water production (about 0.5 to 0.8 L a day) from fat and glycogen oxidation",
          },
          {
            citation: "Cahill GF Jr. Starvation in Man. New England Journal of Medicine, 1970.",
            note: "the day-by-day starvation metabolic timeline (glycogen → gluconeogenesis → ketosis)",
          },
          {
            citation:
              "Khoroshilov IE. Clinical and hygienic aspects of absolute (dry) fasting. Author's abstract of a Candidate of Medical Sciences thesis, Military Medical Academy, St Petersburg, 1994 (abridged English translation, Siberika Publishing, 2020).",
            note: "six healthy men fasted 68 hours without food or water: a 2 to 4 percent fluid deficit, no rhythm disturbance, the acidotic switch around day three; the author's own method is a dry start of one to three days by individual tolerance, then water fasting, and nothing in it measures a fourth day",
          },
          {
            citation:
              "Papagiannopoulos-Vatopaidinos IE, Papagiannopoulou M, Sideris V. Dry fasting physiology: responses to hypovolemia and hypertonicity. Complement Med Res, 2020;27(4):242-251. PMID 31958788. DOI 10.1159/000505201.",
            href: "https://doi.org/10.1159/000505201",
            note: "ten healthy, unmedicated adults through five dry days under daily medical measurement: compensated hypovolaemia, cortisol and uric acid sharply up, and the authors' own statement that supervision is obligatory and the method is limited to a few days",
          },
          {
            citation:
              "Philip R, Shahid R, Rehman S, Jussa M, Rao HS, Philip M. Severe dialysis disequilibrium following an extreme dry fast: hypernatremic dehydration and rhabdomyolysis leading to multiorgan failure. Am J Respir Crit Care Med, 2026;212(Suppl 1), ATS conference abstract A51-43. DOI 10.1093/ajrccm/aamag162.4785.",
            href: "https://academic.oup.com/ajrccm/article/212/Supplement_1/aamag162.4785/8684721",
            note: "the one published harm report from a multi-day dry fast: oliguric kidney injury with rhabdomyolysis after four days alone; a single conference abstract with unknown confounders",
          },
          {
            citation:
              "Cheng CW, Adams GB, Perin L, et al. Prolonged fasting reduces IGF-1/PKA to promote hematopoietic-stem-cell-based regeneration and reverse immunosuppression. Cell Stem Cell, 2014;14(6):810-823. PMID 24905167. DOI 10.1016/j.stem.2014.04.014.",
            href: "https://doi.org/10.1016/j.stem.2014.04.014",
            note: "the immune-regeneration finding behind the 'immune reset' idea: 48 to 72 hour fasting cycles in mice drove stem-cell self-renewal; water-type fasting, mostly in mice, with no comparison of dry-fast depth",
          },
        ]}
      />

      <ProtocolFurtherReading protocolSlug="dry-fasting" />
    </>
  );
}
