import type { Metadata } from "next";
import Link from "next/link";
import GuidanceBox from "@/components/GuidanceBox";
import PaidContentBlock from "@/components/PaidContentBlock";
import FaithBlock from "@/components/FaithBlock";
import HghAccessNote from "@/components/HghAccessNote";
import JsonLd from "@/components/JsonLd";
import { faqPageLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "General Questions FAQ",
  description:
    "General FAQ: What is The Scorch Protocol, who is it for, how long does it take, and is it safe?",
};

const faqItems = [
  {
    question: "Is dry fasting safe?",
    answer: "Dry fasting is a powerful tool but must be done carefully. For most healthy people, short supervised fasts are safe. However, if you have severe kidney disease, severe heart problems, or are pregnant, you should not dry fast, and active cancer rules out any multi-day dry fast. Always follow the preparation and refeeding rules to stay safe.",
  },
  {
    question: "Why do I need T3 therapy?",
    answer: "Not everyone does. T3 is for the person who comes out of the fast with a metabolic slowdown: cold, weight that will not come off, the old symptoms still there. Many people with chronic illness have that low-power, hibernation-mode metabolism, and T3 restarts the heater so cells have the energy to heal. If you run hot, hold your weight and feel great after the fast, you skip it. The long-term sufferer who has done many fasts and seen many doctors runs fast then T3 at least once to test the water, and weans off if it does little.",
  },
  {
    question: "What is \"Tissue-Level Resistance\"?",
    answer: "Tissue-Level Resistance is when blood tests look normal but T3 hormone is not actually getting into your cells. It is like having a key that will not fit the lock. For the person who comes out of the fast and the refeed still cold, with whole-body and brain fatigue that does not lift, a T3 course is a reboot: it brings the metabolism up to speed and then hands the job back to your own thyroid. Who needs it, and how it runs, is on the T3 Therapy page.",
  },
  {
    question: "Can I skip the preparation phase?",
    answer: "No. Preparation is where your road into the fast is set, person to person: a plant-based taper that heals deeper is the default, and a ketogenic path is the exception for gut cases (SIBO, heavy bloating, carbs not yet tolerated). Skipping it can make the fast much harder and even dangerous. Either path gets your body ready to burn fat and clears out your system gently through food so you do not feel as sick during the fast. The one exception is someone already on a near-carnivore diet, so adapted to ketosis that the fast forgives a weak cleanse, and even then it is not ideal. Anyone on many medications never skips it.",
  },
  {
    question: "Why is the refeeding phase so dangerous?",
    answer: "When you have not eaten for days, your body is very sensitive. Eating the wrong foods (heavy fats, meat, too many carbs at once, or nuts) too early can cause swelling, kidney stress, or refeeding syndrome. Following the refeed protocol, which lasts at least as long as the fast and treats days 1 to 14 as the consolidation window, helps your body heal correctly. Long-term carnivore dieters may have particular trouble with the refeed phase because they have lost the ability to utilize carbohydrates.",
  },
  {
    question: "What if I lose too much weight?",
    answer: "Weight loss is normal during a fast, but much of it is water. Most people gain some weight back during the refeed. The 9-Month BMR Reconstruction plan shows that people regained weight after a prolonged period of reduced intake, indicating the metabolism slows after a fast. If you do not have a pancreatic insulin problem, you will regain weight after a fast when eating enough calories.",
  },
  {
    question: "Why do I need hGH therapy?",
    answer: "Growth Hormone (hGH) is the signal that tells your body to rebuild. It helps build new, healthy cells and improves the immune system. hGH therapy is not necessary for everyone. It is the optional accelerator in regeneration, the three to six months of steady reverse dieting with no fasts that follow once the urgent problems are fixed or two full cycles were not enough. It is for the body that cannot enter regeneration on its own (food still not tolerated, extreme muscle loss, very bad sleep), and if used it runs three to six months. It is hard to obtain, so it is not a required step, but in my experience it almost always helps when used correctly; hGH beside a T3 course is per case. Many chronic illnesses are associated with low hGH pituitary secretion. When it is used, hGH is the base (it is the actual hormone, so it needs nothing from your body, puts the least strain on the system, and gives the most benefit). CJC-1295 with Ipamorelin is no longer part of the protocol.",
  },
  {
    question: "Can I drink water during a dry fast?",
    answer: "In a true dry fast you do not drink any water or eat any food. This forces your body to create internal water by burning fat, which is much more powerful for healing than a water fast alone. In the Scorch Protocol, the dry fast is followed immediately by a 5-day water fast, making a 10-day fasting block in total. The order is always dry first, then water. Reversing this is dangerous and ineffective.",
  },
  {
    question: "What should I do if my heart races?",
    answer: "The rule depends on what you are doing. On T3, a resting heart rate sustained above 100 bpm means stop increasing the dose, then hold or lower it. During a fast, a resting heart rate sustained above 120 bpm breaks the fast. Both are read at rest. Always prioritize safety and listen to your body's warning signs.",
  },
  {
    question: "How long does the whole protocol take?",
    answer: "The fast may only last a few days, but full recovery including refeeding, metabolic reconstruction, and hormone therapy can take 6 to 12 months. Healing deep, chronic issues is a marathon, not a sprint. The unit is the cycle: a fast, the refeed and at least a month to recalibrate, a 30-day T3 course with its taper, and two weeks off after the last dose before the next fast. Sometimes symptoms may indicate that additional cycles are necessary. Regeneration, three to six months with no fasts, follows once the urgent problems are fixed or two full cycles were not enough.",
  },
  {
    question: "Where do I get slow-release T3, peptides, or hGH?",
    answer: "This is the single most common question, and it is the hardest part of the whole protocol. Most doctors will not prescribe slow-release T3, so if yours will, take that route first. When the prescription route is closed, chronic-illness.st is my source for slow-release T3, and IdeaLabs Tyronene or Tyromix is the third option. The peptide and hGH markets are full of fakes. The public list of pharmacies on this site carries that order plus standard liothyronine and the basics. The verified, current supplier contacts for slow-release T3, peptides, hGH, and cyproheptadine, plus exactly what to order and how to dose it, are shared when we work together directly. They are kept private on purpose, because good sources stop working the moment they are posted publicly.",
  },
];

export default function GeneralQuestionsPage() {
  return (
    <>
      <JsonLd data={faqPageLd(faqItems)} />
      <h1>Frequently Asked Questions (FAQ)</h1>
      <p>
        Common questions about the Scorch Protocol, simplified for clear
        understanding.
      </p>

      <div className="guiding-questions">
        <h3>1. Is dry fasting safe?</h3>
        <p>
          Dry fasting is a powerful tool, but it must be done carefully. For
          most healthy people, short supervised fasts are safe. However, if you
          have kidney disease (severe), heart problems (severe), or are
          pregnant, you should <strong>not</strong> dry fast, and active
          cancer rules out any multi-day dry fast. Always follow the
          preparation and refeeding rules to stay safe.
        </p>

        <h3>2. Why do I need T3 therapy?</h3>
        <p>
          Not everyone does. T3 is for the person who comes out of the fast
          with a metabolic slowdown: cold, weight that will not come off, the
          old symptoms still there. Many people with chronic illness have that
          &ldquo;low-power,&rdquo; hibernation-mode metabolism, and T3 helps
          &ldquo;restart&rdquo; the body&rsquo;s heater and gives your cells
          the energy they need to heal. If you run hot, hold your weight and
          feel great after the fast, you skip it. If you are the long-term
          sufferer who has done many fasts and seen many doctors, run fast then
          T3 at least once to test the water; if it does little, wean off and
          you bounce back.
        </p>

        <h3>3. What is &ldquo;Tissue-Level Resistance&rdquo;?</h3>
        <p>
          This is when your blood tests look normal, but the T3 hormone
          isn&rsquo;t actually getting into your cells. It&rsquo;s like having
          a key that won&rsquo;t fit the lock. For the person who comes out of
          the fast and the refeed still cold, with whole-body and brain fatigue
          that does not lift, a T3 course is a reboot: it brings the metabolism
          up to speed and then hands the job back to your own thyroid. Who
          needs it, and how it runs, is on the{" "}
          <Link href="/t3-therapy">T3 Therapy</Link> page.
        </p>

        <h3>4. Can I skip the preparation phase?</h3>
        <p>
          <strong>No.</strong> Preparation is where your road into the fast is
          set, person to person: a plant-based taper that heals deeper is the
          default, and a ketogenic path is the exception for gut cases (SIBO,
          heavy bloating, carbs not yet tolerated). Skipping it can make the
          fast much harder and even dangerous. Either path gets your body ready
          to burn fat and clears out your system gently through food, so you
          don&rsquo;t feel as sick during the fast. The one exception is
          someone already on a near-carnivore diet, so adapted to ketosis that
          the fast forgives a weak cleanse, and even then it is not ideal.
          Anyone on many medications never skips it.
        </p>

        <h3>5. Why is the refeeding phase so dangerous?</h3>
        <p>
          When you haven&rsquo;t eaten for days, your body is very sensitive.
          If you eat the wrong foods (like heavy fats meat, too much carbs at
          once, or nuts) too early, you can cause swelling, kidney stress, or
          &ldquo;refeeding syndrome.&rdquo; Following the refeed protocol,
          which lasts at least as long as the fast and treats days 1 to 14 as
          the consolidation window, helps your body heal correctly. Long-term
          carnivore dieters may
          have trouble with the refeed phase because they have lost the ability
          to utilize carbs.
        </p>

        <h3>6. What if I lose too much weight?</h3>
        <p>
          Weight loss is normal during a fast, but much of it is water. Most
          people gain some weight back during the refeed. The 9-Month BMR
          Reconstruction plan is designed to show you that people regained
          much more weight after a long period of starvation,
          indicating that your metabolism slows down significantly after a fast
          (probably not as much compared to a restrictive diet which is more
          indicative of starvation). Point being, if you don&rsquo;t have a
          pancreatic insulin problem then you will regain weight after a fast if
          eating enough calories.
        </p>

        <h3>7. Why do I need hGH therapy?</h3>
        <p>
          Growth Hormone (hGH) is the signal that tells your body to
          &ldquo;rebuild.&rdquo; hGH helps build new, healthy cells and
          improves your immune system. hGH therapy is not necessary for
          everyone. It is the optional accelerator in regeneration, the three
          to six months of steady reverse dieting with no fasts that follow
          once the urgent problems are fixed or two full cycles were not
          enough. It is for the body that cannot enter regeneration on its
          own: food still not tolerated, extreme muscle loss, very bad sleep.
          If used it runs three to six months; hGH beside a T3 course is per
          case. It is hard to obtain, so it is not a required step, but in my
          experience it almost always helps when used correctly, considering
          many chronic illnesses are associated with low hGH pituitary
          secretion.
        </p>
        <HghAccessNote />

        <h3>8. Can I drink water during a dry fast?</h3>
        <p>
          In a <strong>true</strong> dry fast, you do not drink any water or
          eat any food. This forces your body to create &ldquo;internal
          water&rdquo; by burning fat. This process is much more powerful for
          healing than a water fast alone.
        </p>
        <p>
          In the Scorch Protocol, the dry fast is followed immediately by a
          5-day water fast, making a 10-day fasting block in total. The water
          fast is not a step backward; it is a supercharged phase that only
          works this powerfully because the dry fast has already restructured
          your body from the inside. The order is always dry first, then water.
          Reversing this is dangerous and ineffective.
        </p>

        <h3>9. What should I do if my heart races?</h3>
        <p>
          The rule depends on what you are doing. On T3, a resting heart rate
          sustained above 100 bpm means <strong>stop increasing</strong> the
          dose, then hold or lower it. During a fast, a resting heart rate
          sustained above 120 bpm breaks the fast. Both are read at rest.
          Always prioritize safety and listen to your body&rsquo;s warning
          signs; the full stop rules for the fast are on the{" "}
          <Link href="/symptom-management#stop-rules">Symptom Management</Link>{" "}
          page.
        </p>

        <h3>10. How long does the whole protocol take?</h3>
        <p>
          The fast may only last a few days, but the full
          recovery (including refeeding, metabolic reconstruction, and
          hormone therapy) can take <strong>6 to 12 months</strong>. Healing
          deep, chronic issues is a marathon, not a sprint. The unit is the
          cycle: a fast, the refeed and at least a month to recalibrate, a
          30-day T3 course with its taper, and two weeks off after the last
          dose before the next fast. Sometimes your symptoms may indicate extra
          cycles being necessary. Regeneration, three to six months with no
          fasts, follows once the urgent problems are fixed or two full cycles
          were not enough.
        </p>

        <h3>11. Where do I get slow-release T3, peptides, or hGH?</h3>
        <p>
          This is the single most common question, and it is the hardest part of
          the whole protocol. Most doctors will not prescribe slow-release T3,
          so if yours will, take that route first. When the prescription route
          is closed, chronic-illness.st is my source for slow-release T3, and
          IdeaLabs Tyronene or Tyromix is the third option. The peptide and hGH
          markets are full of fakes. The public{" "}
          <Link href="/list-of-pharmacies">list of pharmacies</Link> carries that
          order plus standard liothyronine and the basics. The verified, current supplier
          contacts for slow-release T3, peptides, hGH, and cyproheptadine, plus
          exactly what to order and how to dose it, are shared when we{" "}
          <Link href="/membership">work together directly</Link>. They are kept private on
          purpose, because good sources stop working the moment they are posted
          publicly.
        </p>
      </div>

      {/* FaithBlock hidden for now: to restore, remove the `false && (` wrapper and matching `)` */}
      {false && (
      <FaithBlock
        title="Your Body Is a Temple: The Theology Behind Why This Works"
      >
        <p>
          <strong>1 Corinthians 6:19-20: &ldquo;Do you not know that your bodies are temples of the Holy Spirit? You were bought at a price. Therefore honor God with your bodies.&rdquo;</strong>
        </p>
        <p>
          Underneath every question on this page is a deeper one: <em>does my body deserve to be healed?</em> Some people with chronic illness have been sick so long they have stopped believing it does. Paul answers with a price tag. You were bought at a price. You have infinite value. A temple is not valuable because of what gets done inside it. It is valuable because of who lives there. Honor God with your body. Fight for it. <strong>The healing is real. Your temple is worth restoring.</strong>
        </p>
      </FaithBlock>
      )}

      <GuidanceBox />
      <PaidContentBlock sectionSlug="faq/general-questions" sectionTitle="General Questions" />
    </>
  );
}
