import type { Metadata } from "next";
import GuidanceBox from "@/components/GuidanceBox";
import PaidContentBlock from "@/components/PaidContentBlock";
import MermaidCharts from "@/components/MermaidCharts";
import KeyTakeaways from "@/components/KeyTakeaways";
import RefeedPlanPromo from "@/components/RefeedPlanPromo";
import HealthyFasterNote from "@/components/HealthyFasterNote";
import JsonLd from "@/components/JsonLd";
import ReferencesSection from "@/components/ReferencesSection";
import { medicalWebPageLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Decision Logic Tree",
  description:
    "Use this decision logic tree to determine which phase of The Scorch Protocol applies to your current health status and symptoms.",
  alternates: { canonical: "https://scorchprotocol.com/decision-tree" },
};

const chart0 = `graph TD
  Start["Start: Protocol Selection"] --> Q1{"I have recently been feeling ill for the past few
  months<br />and/or I am still fairly functional,<br />aka I can still work out"}

  Q1 -->|Yes| Beginner["Beginner Scorch Protocol<br />Phases 1, 2, 3: prepare, fast, refeed<br />Then judge the refeed: running hot, holding your weight,<br />feeling great = no T3 this cycle<br />Metabolic slowdown after the fast = add Phase 4"]
  Q1 -->|No| Q2{"I have been sick for over 6 months<br />and it is affecting my daily life
  significantly<br />but I can still manage it with tons of supplements or medication.<br />I get PEM after exercise."}

  Q2 -->|Yes| Intermediate["Intermediate Scorch Protocol<br />Phases 1, 2, 3, then 4<br />Fast first; the 30-day T3 course follows<br />at least a month after the fast, if the slowdown shows"]
  Q2 -->|No| Q3{"I have been sick for well over a year,<br />I have tried tons of therapies and only kept
  getting worse.<br />I am not functional."}

  Q3 -->|Yes| Advanced["Advanced Scorch Protocol<br />Phases 1 to 4 as the standing cycle:<br />fast, then T3, at least once to test the water<br />Keep cycling while each cycle helps<br />Regeneration once the urgent problems are fixed<br />or the cycles stop helping,<br />with Phase 5 (hGH) as its optional accelerator"]
  Q3 -->|No| Consult["Further Assessment Needed<br />Run your numbers past me"]

  style Beginner fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#86efac
  style Intermediate fill:#713f12,stroke:#eab308,stroke-width:2px,color:#fde047
  style Advanced fill:#7f1d1d,stroke:#ef4444,stroke-width:2px,color:#fca5a5`;

const chartTemp = `graph TD
  Start["Log your waking temperature<br />(before getting out of bed, basal thermometer)<br />It is the dial T3 is dosed to after the fast"] --> History{"Has fasting already failed you?<br />Pushed through fasts, kept getting worse,<br />with signs of metabolic trouble<br />(cold, weight that will not move, worse after each attempt)<br />Or waking below 96.0°F?<br />Or a woman whose period has stopped<br />through illness or under-eating,<br />or who reads consistently below 97°F?"}

  History -->|No| FastFirst["Fast First<br />The standard order: prepare, fast, refeed,<br />then judge whether this cycle needs T3"]
  History -->|Yes| T3First["T3 First, as a Jump Start<br />Rebuild the metabolism on a T3 course,<br />then come back to the fast<br />Run your numbers past me before you start"]

  FastFirst --> Refeed{"How did the fast leave you?"}
  Refeed -->|"Running hot, holding weight, feeling great"| NoT3["No T3 this cycle"]
  Refeed -->|"Cold, weight stuck, old symptoms back"| T3["30-day T3 course, at least a month after the fast<br />Next fast opens 2 weeks after it ends"]

  style FastFirst fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#86efac
  style NoT3 fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#86efac
  style T3 fill:#713f12,stroke:#eab308,stroke-width:2px,color:#fde047
  style T3First fill:#7c2d12,stroke:#f97316,stroke-width:2px,color:#fdba74`;

const chartStop = `graph TD
  Start["Monitor Vital Signs & Status"] --> Hemo{"1. Hemodynamic Signals<br />(BP / HR / Orthostasis)"}

  Hemo -->|Abnormal| STOP["STOP FAST<br />IMMEDIATELY"]

  Hemo -->|Normal| Fluid{"2. Fluid & Renal Status<br />(Urine)"}
  Fluid -->|Abnormal| STOP

  Fluid -->|Normal| Neuro{"3. Symptoms<br />(Fainting / Confusion / Pain / Swelling)"}
  Neuro -->|Abnormal| STOP

  Neuro -->|Normal| Cont["Continue Fast &<br />Monitor Regularly"]

  Hemo --- H_Note["BP: <80 or >180<br />Resting HR: >120 sustained, or <40<br />Syncope or a drop of more than 30 on standing"]
  Fluid --- F_Note["No urine for 24 hours<br />None at all on waking: stop and assess"]
  Cont --- T_Note["Weight and temperature: tracked,<br />not stop rules<br />A mild viral flare: not a reason to stop<br />37.5°C is the normal acidotic fire"]
  Neuro --- N_Note["Fainting or severe dizziness<br />Confusion / Delirium<br />Blurred vision<br />Inability to obey commands<br />Severe chest pain<br />New swelling of the legs or face<br />Strong kidney pain that walking<br />and massage do not ease"]

  style STOP fill:#7f1d1d,stroke:#ef4444,stroke-width:4px,color:#fca5a5
  style Cont fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#86efac
  style H_Note fill:#0f172a,stroke:#334155,stroke-dasharray: 5 5,color:#94a3b8
  style F_Note fill:#0f172a,stroke:#334155,stroke-dasharray: 5 5,color:#94a3b8
  style T_Note fill:#0f172a,stroke:#334155,stroke-dasharray: 5 5,color:#94a3b8
  style N_Note fill:#0f172a,stroke:#334155,stroke-dasharray: 5 5,color:#94a3b8`;

const chart1 = `graph TD
  Start["Start: Chronic Symptoms + Extreme Diet History"] --> Assess{"Assess Current Diet Background"}

  Assess -->|Path A: Carnivore / Low-Carb| PathA["Path A: Carnivore/Low-Carb Background<br />• Belly fat and High LDL<br />• Cold Extremities<br />• Low Energy Availability"]
  Assess -->|Path B: High-Carb| PathB["Path B: High-Carb Background<br />• Lean or Skinny-Fat<br />• Wired/Hot and High FGF21<br />• Difficulty Gaining Mass"]

  PathA --> Bloodwork["Symptom Check<br />+ Bloodwork if you have access (optional)"]
  PathB --> Bloodwork

  Bloodwork --> Urgent{"Any Urgent Issues?<br />Gallstones, Tumors, Active Cancer,<br />Organ Dysfunction"}
  Urgent -->|Yes| Medical["Address Medically First<br />STOP HERE<br />Active cancer: no multi-day dry fast<br />Any cancer history: talk to me first"]
  Urgent -->|No| Proceed["Proceed on Your Path"]

  Proceed -->|Path A| Phase1A["Phase 1A: Gradual Carb Reintroduction<br />The goal here is to carefully reintroduce carbs<br />and bridge the metabolic gap with the scorch protocol"]
  Proceed -->|Path B| Phase1B["Phase 1B: Figure out weight loss issue:<br />• Is it high metabolism?<br />• Is it insulin resistance (diabetes)?<br />• Is it high FGF21?<br />• Try and fix to put on weight."]

  Phase1A --> Converge["Prep, continued: Bioenergetics<br />(liver therapy only if needed)<br />• Restore energy production<br />• Target 98.6F / 80-85 bpm"]
  Phase1B --> Converge

  Converge --> Failed{"Has fasting already failed you?<br />Pushed through, kept getting worse,<br />signs of metabolic trouble"}

  Failed -->|No| Scorch["The Dry Fast<br />• Fast first, always<br />• Build: 36h -> 72h -> 5-day<br />• T3 judged after the refeed"]
  Failed -->|Yes| T3["T3 First, as a Jump Start<br />• Wilson's-style course to the temperature target<br />• Then return to the fast"]

  T3 --> Scorch

  Scorch --> Maintain["Ongoing: Cycle & Maintain<br />A cycle = fast, refeed and at least a month to recalibrate,<br />30-day T3 course if needed<br />Next fast opens 2 weeks after the T3 course ends"]

  style PathA fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1
  style PathB fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#cbd5e1
  style Urgent fill:#7f1d1d,stroke:#ef4444,stroke-width:2px,color:#fca5a5
  style Scorch fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#86efac`;

export default function DecisionTreePage() {
  return (
    <>
      <JsonLd data={medicalWebPageLd({ name: "Decision Logic Tree", description: "Use this decision logic tree to determine which phase of The Scorch Protocol applies to your current health status and symptoms.", path: "/decision-tree", breadcrumbName: "Decision Tree" })} />
      <h1>Protocol Decision Logic Tree</h1>

      <KeyTakeaways points={[
        "Use Part 0 to find your starting level: Beginner, Intermediate, or Advanced, based on how long you have been sick and how much your daily life is affected. Almost everyone fasts first. Whether you run T3 is decided by how the fast leaves you.",
        "Fast first, always. T3 first is the exception, and it is for the person who has struggled with fasting, pushed through, kept getting worse with signs of metabolic trouble, and needs a jump start. A waking temperature below 96.0°F (35.6°C) also means no fast yet: that comes to me, and usually T3 comes first. So does a woman whose period has stopped through illness or under-eating, or who reads consistently below 97°F: T3 and high calories first, carbohydrates prioritised. Log your waking temperature from day one because it is the dial T3 is dosed to later.",
        "T3 is for the post-fast metabolic slowdown, not for everyone. Run hot, hold your weight and feel great after the fast, and you skip it. The long-term sufferer who has tried everything runs fast then T3 at least once to test the water, and weans off if it does little. Keep cycling while each cycle helps, even slightly. When the urgent problems are fixed, or the cycles have stopped helping, the next stage is regeneration, not more fasting.",
        "Stop the fast immediately if your resting heart rate stays above 120 bpm or falls under 40, your top blood pressure number goes under 80 or over 180 or drops more than 30 on standing, you have had no urine for 24 hours, you faint or nearly faint, you become confused or delirious, your vision blurs, or you have severe chest pain, new swelling of the legs or face, or strong kidney pain that walking and massage do not ease. Weight and temperature are tracked but are not stop rules, and a mild viral flare is not a reason to stop. Short of that, feeling worse is a reason to walk, massage and move the system, and to break the fast if it feels really bad or the pain is excruciating.",
        "Active cancer rules out any multi-day dry fast, and any cancer history is a conversation with me before you start. The full rules are on the contraindications page.",
        "Your diet history (carnivore vs. high-carb) has its own decision branch: follow the path that matches your situation.",
      ]} />

      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.12)",
          padding: "15px",
          borderRadius: "5px",
          marginBottom: "30px",
        }}
      >
        <strong
          style={{ display: "block", marginBottom: "10px", color: "var(--text-color)" }}
        >
          Table of Contents
        </strong>
        <ul style={{ margin: 0, paddingLeft: "20px" }}>
          <li>
            <a href="#part0">Part 0: Protocol Category Selection</a>
          </li>
          <li>
            <a href="#baselinetemp">
              Fast First or T3 First? (And What Your Temperature Is For)
            </a>
          </li>
          <li>
            <a href="#stopsignals">
              Critical Thresholds: Stop Signals
            </a>
          </li>
          <li>
            <a href="#part1">Part 1: Diet History &amp; Carb Approach</a>
          </li>
        </ul>
      </div>

      <h2 id="part0">Part 0: Protocol Category Selection</h2>
      <p>
        Determine which Scorch Protocol category is path-appropriate for your
        current health status.
      </p>
      <HealthyFasterNote source="decision-tree" />
      <MermaidCharts charts={[chart0]} />

      <hr style={{ margin: "3rem 0", border: 0, borderTop: "1px solid rgba(255,255,255,0.1)" }} />

      <h2 id="baselinetemp">Fast First or T3 First? (And What Your Temperature Is For)</h2>
      <p>
        The order is fast first. Always. T3 first is the exception, and for
        most people the trigger is not a number on the thermometer, it is
        history: you have
        struggled with fasting, pushed through it, kept getting worse, fasting
        is plainly not working for you, there are signs of metabolic trouble,
        and you need a jump start before the fast can do its job. That is the
        person I put on a T3 course before the fast. In{" "}
        <a href="/healing-cycle">healing-cycle</a> terms, that is the person
        whose body is too far down to get through the fast: the T3 course comes
        first as a jump start, set with me case by case, and a milder mix of T4
        and T3 is sometimes the gentler start. It is a test of whether there
        is any benefit: if your symptoms worsen during the slow ramp-up, taper
        off promptly and start the regeneration protocol instead, and come
        back to fasting plus T3 later. Two more cases wait before any fast. A
        waking temperature below 96.0&deg;F (35.6&deg;C) is no fast yet,
        whatever your fasting history: it comes to me, and usually T3 comes
        first. A woman whose period has stopped through illness or
        under-eating, or who reads consistently below 97&deg;F, waits too:
        T3 and high calories come first, and the calories prioritise
        carbohydrates. If you have not been eating many carbohydrates you
        cannot jump straight into them; you build the tolerance back
        gradually, and in my experience the T3 helps a lot here. (A woman
        with a period fasts in days 1 to 14 of her cycle and stops at
        ovulation. After menopause the stopped-period rule does not apply:
        the temperature bands below decide, as for anyone else.) Everyone else
        fasts first.
      </p>
      <p>
        <em>
          What the evidence says: that trigger, and the judgement of who needs
          T3 after the fast, are my clinical rules. The literature has no
          published criterion for who needs T3 after a fast; the nearest
          objective candidate is the low free T3 and high reverse T3 pattern
          measured in chronic fatigue patients (Ruiz-Nunez 2018), which is a
          blood test, not the history-and-temperature screen I use.
        </em>
      </p>
      <p>
        Your waking temperature still matters, for a different reason. Long
        Covid and ME/CFS patients commonly run cold (96 to 97&deg;F), in my
        working theory because viral persistence has suppressed the thyroid
        axis, and that reading is
        the dial the T3 course is dosed to after the fast. A low reading is also
        the main sign you will come out of the fast needing that course. Measure
        it every morning (on waking, before getting out of bed) <em>and</em> 30
        minutes after your biggest meal, starting now, so the trend is in hand
        when the decision arrives. Seven mornings is the minimum; fourteen is
        ideal.
      </p>
      <MermaidCharts charts={[chartTemp]} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(40,167,69,0.12)",
            borderLeft: "5px solid #48bb78",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#68d391" }}>
            97.8&deg;F (36.6&deg;C) and above
          </h4>
          <p style={{ marginBottom: 0 }}>
            <strong>Ideal.</strong> Fast first, standard protocol. If you
            also run warm, hold your weight and feel great coming out of the
            fast, you are the person who does not need the T3 cycle at all.
          </p>
        </div>
        <div
          style={{
            backgroundColor: "rgba(234,179,8,0.12)",
            borderLeft: "5px solid #eab308",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#fde047" }}>
            97.0 to 97.7&deg;F (36.1 to 36.5&deg;C)
          </h4>
          <p style={{ marginBottom: 0 }}>
            <strong>Usually clear to fast.</strong> Fast first, and track temperature
            daily through the fast and refeed. If the slowdown shows up after
            the fast (cold, weight stuck, old symptoms back), the 30-day T3
            course starts at least a month after the fast.
          </p>
        </div>
        <div
          style={{
            backgroundColor: "rgba(249,115,22,0.12)",
            borderLeft: "5px solid #f97316",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#fdba74" }}>
            96.0 to 96.9&deg;F (35.6 to 36.0&deg;C)
          </h4>
          <p style={{ marginBottom: 0 }}>
            <strong>Low: plan it with me.</strong> You are usually able to
            fast. This is the main sign of a slow metabolism, and the
            picture that most often needs the T3 course after the fast. The
            order is still fast first unless the failed-fasting history above
            applies to you. Expect to dose T3 against this number once the
            refeed is done.
          </p>
        </div>
        <div
          style={{
            backgroundColor: "rgba(220,53,69,0.12)",
            borderLeft: "5px solid #ff4d4d",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#ff6b6b" }}>
            Below 96.0&deg;F (35.6&deg;C)
          </h4>
          <p style={{ marginBottom: 0 }}>
            <strong>Severe metabolic suppression: no fast yet.</strong> A
            reading this low comes to me, whatever your fasting history, and
            usually T3 comes first. A cortisol-inversion
            pattern (temperature <em>drops</em> after eating) means cortisol is
            the only thing holding metabolism up, a major red flag. Run this
            picture past me with your numbers before you plan anything.
          </p>
        </div>
      </div>
      <p>
        Low means a waking temperature below 97.8&deg;F (36.6&deg;C). The bands
        above say what each reading means for the fast.
      </p>

      <hr style={{ margin: "3rem 0", border: 0, borderTop: "1px solid rgba(255,255,255,0.1)" }} />

      <h2 id="stopsignals" style={{ color: "#dc3545" }}>
        Critical Thresholds (&ldquo;Stop Signals&rdquo;)
      </h2>
      <p>
        Strict criteria for potentially dangerous complications that end the
        fast or stop it for assessment. Short of these, feeling worse mid-fast is the normal
        texture of the work: go on walks, do massages, move the whole system.
        If it starts to feel really bad, or the pain is excruciating, break the
        fast. While heart rate, blood pressure and urination look fine, you
        can continue. Weight and temperature are tracked every day but are not
        stop rules: a large drop on the scale can be water weight, and a
        temperature reading alone is not a reason to stop while you feel fine.
        A mild viral flare during the fast is not a reason to stop either:
        stopping breaks the whole cycle of healing, and viral reactivation is
        dealt with in the refeed. The full triage is on the{" "}
        <a href="/symptom-management">Symptom Management</a> page, under
        Herxheimer vs Warning Sign.
      </p>
      <MermaidCharts charts={[chartStop]} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(220,53,69,0.12)",
            borderLeft: "5px solid #ff4d4d",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#ff6b6b" }}>
            1. Hemodynamic Instability
          </h4>
          <ul style={{ marginBottom: 0, paddingLeft: "20px" }}>
            <li>
              <strong>Systolic BP:</strong> &lt; 80 or &gt; 180 mmHg
            </li>
            <li>
              <strong>Resting Heart Rate:</strong> &gt; 120 bpm sustained, or
              &lt; 40 bpm
            </li>
            <li>
              <strong>Orthostasis:</strong> Syncope or &gt;30 mmHg systolic drop
            </li>
          </ul>
        </div>
        <div
          style={{
            backgroundColor: "rgba(40,167,69,0.12)",
            borderLeft: "5px solid #48bb78",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#68d391" }}>
            2. Fluid &amp; Renal Status
          </h4>
          <ul style={{ marginBottom: 0, paddingLeft: "20px" }}>
            <li>
              <strong>Urine:</strong> no urine for 24 hours
            </li>
            <li>
              <strong>No urine on waking:</strong> a red flag, stop and assess
            </li>
            <li style={{ fontSize: "0.85em", listStyleType: "none" }}>
              <em>Note: 200-300ml is normal low output.</em>
            </li>
          </ul>
        </div>
        <div
          style={{
            backgroundColor: "rgba(66,153,225,0.12)",
            borderLeft: "5px solid #4299e1",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#63b3ed" }}>3. Symptoms</h4>
          <ul style={{ marginBottom: 0, paddingLeft: "20px" }}>
            <li>Fainting or severe dizziness</li>
            <li>Severe confusion</li>
            <li>Delirium</li>
            <li>Blurred vision</li>
            <li>Inability to obey commands</li>
            <li>Severe chest pain</li>
            <li>New swelling of the legs or face</li>
            <li>Strong kidney pain that walking and massage do not ease</li>
          </ul>
        </div>
        <div
          style={{
            backgroundColor: "rgba(237,137,54,0.12)",
            borderLeft: "5px solid #ed8936",
            padding: "15px",
            borderRadius: "4px",
          }}
        >
          <h4 style={{ marginTop: 0, color: "#f6ad55" }}>
            Tracked, Not Stop Rules
          </h4>
          <ul style={{ marginBottom: 0, paddingLeft: "20px" }}>
            <li>
              <strong>Weight:</strong> tracked daily; a large drop can be
              water weight
            </li>
            <li>
              <strong>Temperature:</strong> tracked daily; a reading alone is
              not a reason to stop while you feel fine
            </li>
            <li>
              <strong>A mild viral flare:</strong> not a reason to stop; the
              focus goes to the refeed
            </li>
            <li style={{ fontSize: "0.85em", listStyleType: "none" }}>
              <em>Note: 37.5&deg;C is normal &ldquo;acidotic fire.&rdquo;</em>
            </li>
          </ul>
        </div>
      </div>

      <hr style={{ margin: "3rem 0", border: 0, borderTop: "1px solid rgba(255,255,255,0.1)" }} />

      <h2 id="part1">Part 1: Diet History &amp; Carb Approach</h2>
      <p>
        Determine your starting point based on previous diet history (Carnivore
        vs. High Carb).
      </p>
      <MermaidCharts charts={[chart1]} />
      <p>
        One stop on that chart needs words. Active cancer rules out any
        multi-day dry fast; short dry fasts, or water fasts alongside
        treatment where your oncology team allows them, are case by case with
        me. Any cancer history, however old, is a conversation with me before
        you start, and the full rules are on the{" "}
        <a href="/contraindications">contraindications page</a>.
      </p>

      <hr style={{ margin: "3rem 0", border: 0, borderTop: "1px solid rgba(255,255,255,0.1)" }} />

      <p>
        Not everyone needs T3, and a thyroid panel alone does not decide who
        does. It is for the person who comes out of the fast and the refeed
        still cold, with whole-body and brain fatigue that does not lift; who
        needs it, and when it starts, is set out on the{" "}
        <a href="/t3-therapy">T3 Therapy</a> page.
      </p>
      <p>
        Ivermectin sits in this protocol as an optional add-on, set per case:
        a supportive antiviral beside valacyclovir and the antiparasitic; how
        it fits is on the{" "}
        <a href="/viral-reactivation">Viral Reactivation</a> page.
      </p>

      <RefeedPlanPromo source="decision-tree" />
      <GuidanceBox />
      <PaidContentBlock sectionSlug="decision-tree" sectionTitle="Decision Logic Tree" />

      <ReferencesSection
        refs={[
          {
            citation:
              "Ruiz-Nunez B, Tarasse R, Vogelaar EF, Janneke Dijck-Brouwer DA, Muskiet FAJ. Higher Prevalence of \"Low T3 Syndrome\" in Patients With Chronic Fatigue Syndrome: A Case-Control Study. Front Endocrinol (Lausanne), 2018;9:97. PMID 29615976. DOI 10.3389/fendo.2018.00097.",
            href: "https://doi.org/10.3389/fendo.2018.00097",
            note: "the nearest thing to a published criterion for who might need T3 after a fast: chronic fatigue patients carried lower free T3 and total T3 and more reverse T3 than matched controls at a similar TSH; a blood pattern, not the history-and-temperature screen used here",
          },
        ]}
      />
    </>
  );
}
