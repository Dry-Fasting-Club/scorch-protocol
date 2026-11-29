import type { Metadata } from "next";
import Link from "next/link";
import GuidanceBox from "@/components/GuidanceBox";
import KeyTakeaways from "@/components/KeyTakeaways";
import ReferencesSection from "@/components/ReferencesSection";
import JsonLd from "@/components/JsonLd";
import { medicalWebPageLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Who Should Not Do This: Dry Fasting Contraindications",
  description:
    "The Scorch Protocol is not for everyone. The conditions that are genuine hard stops, and the ones that are just a get-the-prep-right-first situation.",
  alternates: { canonical: "https://scorchprotocol.com/contraindications" },
};

export default function ContraindicationsPage() {
  return (
    <>
      <JsonLd data={medicalWebPageLd({ name: "Who Should Not Do This: Dry Fasting Contraindications", description: "The Scorch Protocol is not for everyone. The conditions that are genuine hard stops, and the ones that are just a get-the-prep-right-first situation.", path: "/contraindications", breadcrumbName: "Who Should Not Do This" })} />
      <h1>Who Should Not Do This</h1>

      <KeyTakeaways
        points={[
          "Deep dry fasting and T3 therapy are powerful and not safe for everyone. Some conditions are hard stops.",
          "Do not attempt the fasting protocol if you are pregnant or breastfeeding, type 1 diabetic, underweight (BMI under 18.5) or have an eating disorder, have active heart or kidney disease, an active infection, or are under 18. Active cancer rules out any multi-day dry fast.",
          "Other situations (certain medications, type 2 diabetes, POTS, arrhythmia or osteoporosis history) are not automatic no's. They are plan-it-with-me-first situations, doable when you build in properly. POTS in particular is, in my experience, a reason to fast, not a reason to hold back.",
          "Every cancer history is a conversation with me first. For fasting I publish no tiers by cancer type or years in remission; hGH is the exception: no hGH within five years of remission, and for breast, prostate and colon cancer that may be lifetime. With any cancer history, no growth-promoting add-on starts before refeed day 14 and the calorie ramp runs a week slower.",
          "A large number of people who came to me were assessed and advised not to attempt this. Careful screening is part of why the reported outcomes look the way they do.",
          "If you are unsure where you fall, do not guess. Run your numbers past me before you start.",
        ]}
      />

      <p>
        The Scorch Protocol works because it pushes the body hard: a deep dry
        fast, a staged refeed, and thyroid hormone (T3) to restart a suppressed
        metabolism. That same intensity makes it dangerous for some people. This
        page is the honest version of who should not attempt it, and who can
        pull it off if they prepare right first.
      </p>

      <p>
        There are two lists below. The first is genuine hard stops: cases where
        the physiology says no and no amount of preparation changes that. The
        second is the cautious list: conditions that scare people off but are
        usually doable once you build the prep in. If you are anywhere in that
        second group, this is exactly the kind of case worth running past me with
        your own numbers in front of you before you start.
      </p>

      <div className="guiding-questions box-danger">
        <h3>Do not attempt the fasting protocol if any of these apply</h3>
        <div className="question-item">
          <span className="question-label">Pregnant or breastfeeding</span>
          Fasting at this depth deprives a developing baby and an infant of
          nutrients. This is an absolute no.
        </div>
        <div className="question-item">
          <span className="question-label">Type 1 diabetes</span>
          The risk of life-threatening blood sugar and ketone swings is too high.
          People with type 1 diabetes were turned away.
        </div>
        <div className="question-item">
          <span className="question-label">Active or advanced heart disease, heart damage, or significant arrhythmia</span>
          Deep fasting and T3 both stress the heart. With existing cardiac
          disease that stress can be dangerous.
        </div>
        <div className="question-item">
          <span className="question-label">Active kidney disease or kidney failure</span>
          A waterless fast concentrates everything the kidneys must process.
          Compromised kidneys cannot safely handle it.
        </div>
        <div className="question-item">
          <span className="question-label">Underweight (BMI under 18.5), or an eating disorder, current or past</span>
          There is no fat reserve to fast on, and the protocol can be a serious
          trigger for disordered eating. This is not the tool for you. If you
          are underweight, come to me, not into a fast.
        </div>
        <div className="question-item">
          <span className="question-label">An active acute infection or illness</span>
          Your body needs fuel to fight an active infection. Wait until you have
          recovered before considering a fast.
        </div>
        <div className="question-item">
          <span className="question-label">Active cancer</span>
          No multi-day dry fast while a cancer is active. A dry fast of several
          days stacks dehydration on top of everything the cancer and its
          treatment already ask of the body, and that is not a load I will add.
          Short dry fasts, or longer water fasts alongside treatment where your
          oncology team allows them, are case by case with me. hGH is out
          entirely while a cancer is active (see the{" "}
          <Link href="/hgh-therapy">hGH page</Link>).
        </div>
        <div className="question-item">
          <span className="question-label">Under 18</span>
          Disrupting metabolism during developmental years carries risks that are
          not worth taking.
        </div>
      </div>

      <div className="guiding-questions box-warning">
        <h3>Get the prep right first if any of these apply</h3>
        <p>
          These are not disqualifiers. They change the risk enough that you do
          not want to wing it, and they are exactly what the membership is for:
          getting my eyes on your numbers before you build in.
        </p>
        <div className="question-item">
          <span className="question-label">On diuretics, anticoagulants, insulin, or any medication that needs close titration</span>
          Fasting and refeeding shift fluid, electrolytes, and blood sugar fast.
          These drugs will likely need adjusting as you go, so do not touch the
          doses blind. Diuretics are weaned off with your prescriber before any
          extended fast. This is a case to plan out first, not improvise.
        </div>
        <div className="question-item">
          <span className="question-label">Type 2 diabetes on medication</span>
          Doable for many people, once you have a plan to manage medication and
          blood sugar through the fast and refeed. It is a get-the-prep-right
          situation, not a no.
        </div>
        <div className="question-item">
          <span className="question-label">POTS or dysautonomia</span>
          Not a reason to avoid fasting; in my experience it is a reason to
          fast, because fasting helps rebalance aldosterone and the other
          hormones that control water. Fluid shifts and T3 can provoke
          unpredictable responses, so done carelessly it is genuinely risky.
          Done with electrolytes in your kit (with POTS they belong there,
          and the sodium is found by trial and error) and the same build-up
          ladder everyone climbs, it is doable. Get your baseline orthostatic
          vitals before you begin.
        </div>
        <div className="question-item">
          <span className="question-label">A history of arrhythmia, or known osteoporosis</span>
          T3 therapy in particular calls for extra caution and closer tracking
          in these cases. Worth running past me before you start T3.
        </div>
        <div className="question-item">
          <span className="question-label">On an SSRI, SNRI, MAOI, or other serotonergic medication, or you have G6PD deficiency</span>
          The early refeed can include methylene blue (and, in selected cases, ethyl pyruvate alongside it) as case-by-case metabolic
          support. Methylene blue is a monoamine oxidase inhibitor, so combined
          with serotonergic drugs it can trigger serotonin syndrome, and in
          G6PD deficiency it can cause red-cell breakdown. Neither is a reason
          you cannot fast. It just means that particular support is left out or
          handled with extra care, which is exactly the kind of thing to flag
          before you build in.
        </div>
        <div className="question-item">
          <span className="question-label">Any history of cancer</span>
          Every cancer history, whatever the type and however long ago, is a
          conversation with me before anything is planned. For fasting I do
          not publish tiers by cancer type or by years in remission; your
          history is read case by case. hGH is the exception: no hGH within
          five years of remission, and for breast, prostate and colon cancer
          that may be lifetime (see the{" "}
          <Link href="/hgh-therapy">hGH page</Link>). Two rules hold for everyone with a cancer history: no
          growth-promoting add-on (BPC-157, retatrutide or hGH) before
          refeed day 14, and the calorie ramp runs
          a week slower. The reason is the refeed itself: in mice, the first
          day of eating after a fast is a burst of growth signalling, and
          blocking that signal is what took away the extra tumours a mutation
          caused in that window (Imada 2024). Nobody has measured this in
          people. The{" "}
          <Link href="/refeeding#mutagen-holiday">consolidation window&rsquo;s mutagen rules</Link>{" "}
          on the refeed page apply to everyone, and they matter most here.
        </div>
        <div className="question-item">
          <span className="question-label">A heavy medication load, or you are not in the right headspace</span>
          A complex medication picture, or a mindset that is not ready, can make
          deep fasting too risky to rush. Sort this out first.
        </div>
      </div>

      <p>
        If you are in the clear and ready, the{" "}
        <Link href="/decision-tree">Decision Logic Tree</Link> will help you find
        the right starting point, and{" "}
        <Link href="/preparation">Phase 1: Preparation</Link> covers the baseline
        tests and steps that make the fast safer.
      </p>

      <GuidanceBox />

      <ReferencesSection
        refs={[
          {
            citation:
              "Imada S, Khawaled S, Shin H, et al. Short-term post-fast refeeding enhances intestinal stemness via polyamines. Nature, 2024;633(8031):895-904. PMID 39169180. DOI 10.1038/s41586-024-07840-z.",
            href: "https://doi.org/10.1038/s41586-024-07840-z",
            note: "in mice, the first day of refeeding after a 24-hour fast was a burst of intestinal stem-cell growth, a tumour-suppressor deletion in that window produced more tumours, and blocking the growth signal removed the excess; no human data; the basis for holding growth-promoting add-ons to refeed day 14 after any cancer",
          },
        ]}
      />
    </>
  );
}
