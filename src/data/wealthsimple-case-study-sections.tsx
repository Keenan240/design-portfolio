import type { CaseStudySection } from "@/data/projects";

/** Empty grey block. Swap in media later. */
function Placeholder({ label }: { label: string }) {
  return (
    <div className="relative h-[320px] w-full bg-[#F5F5F5] md:h-[380px]">
      <span className="absolute inset-x-4 bottom-4 text-center text-[14px] font-semibold text-[#ACACAC]">
        {label}
      </span>
    </div>
  );
}

const hypeImages = [
  {
    src: "/case-study/wealthsimple-five-stocks.jpg",
    alt: "Short-form video captioned 5 Stocks to Get Rich!",
  },
  {
    src: "/case-study/wealthsimple-reddit-post.png",
    alt: "Reddit post on r/wallstreetbets listing the community's top 10 stocks for 2026",
  },
  {
    src: "/case-study/wealthsimple-three-stocks.jpg",
    alt: "Short-form video of a stock chart captioned 3 stocks to watch right now!",
  },
];

const solutionSteps = [
  {
    title: "Aggregate information",
    body: "Specifically relevant to the stocks investors are monitoring or invested in.",
  },
  {
    title: "Present insights",
    body: "In a way that reduces reliance on short-form content and hype-driven sources.",
  },
  {
    title: "Guide investors",
    body: "With actionable steps to respond effectively to market news.",
  },
];

const listClass = "list-disc space-y-2 pl-6";

export const wealthsimpleCaseStudySections: CaseStudySection[] = [
  {
    id: "challenge",
    title: "Challenge",
    content: (
      <p>
        Design and prototype an AI system that reimagines a legacy workflow or
        business process from scratch, enabling humans to do more, faster, and
        at higher quality than before, while clearly defining where human
        judgment is essential. Wealthsimple&apos;s mission of making investing
        more accessible has changed the fintech industry, which now focuses on
        usability and simple processes. Today, investing is something everyone
        can start, no matter their age, occupation, or nationality, and
        it&apos;s time to see how we can take this goal to the next stage. Now
        that investing has been made simple, it&apos;s time to dig deeper and
        make other branches of wealth simple as well.
      </p>
    ),
    customMedia: (
      <div className="flex w-full justify-center bg-[#F5F5F5] px-5 py-8 md:px-[60px] md:py-[64px]">
        <img
          src="/case-study/wealthsimple-ai-builders-post.png"
          width={1094}
          height={1098}
          alt="LinkedIn post by Diana McLachlan, Chief People Officer at Wealthsimple, launching AI Builders: a hiring process with no resumes, where applicants build and demo a working AI system."
          className="block h-auto w-full max-w-[560px] rounded-[12px] border border-[#EDEDED]"
        />
      </div>
    ),
  },
  {
    id: "problem-space",
    title: "Problem Space",
    content: (
      <>
        <p>
          With trading more accessible than ever, investors face a growing
          demand for knowledge to understand which investments are likely to
          grow their money. As is common with any question today, they turn to
          research, but research is no longer limited to reading articles.
          TikTok, YouTube Shorts, and Instagram Reels have created a boom in
          bite-sized financial information, where investors learn about stocks
          through quick, snappy 30-second videos.
        </p>
        <p>
          This introduces a serious problem: much of this content is driven by
          hype, memes, or creators looking to profit, turning trading into
          something closer to gambling, and investors can be easily misled.
          Research must become more digestible and trustworthy. Investing is
          ready for a new stage, one where knowledge, not hype, drives action.
        </p>
      </>
    ),
    // Three 26% images leave four 5.5% gaps, so the padding matches them.
    customMedia: (
      <div className="flex w-full justify-evenly bg-[#F5F5F5] py-[5.5%]">
        {hypeImages.map(({ src, alt }) => (
          <img
            key={src}
            src={src}
            alt={alt}
            className="block aspect-[9/16] w-[26%] rounded-[8px] object-cover md:rounded-[16px]"
          />
        ))}
      </div>
    ),
  },
  {
    id: "solution",
    title: "Solution",
    content: (
      <>
        <p>
          To address this issue, Wealthsimple should look to build an AI system
          focused on replacing the legacy research flow for rebalancing
          portfolios. It should:
        </p>
        <div className="flex flex-col gap-5 py-5 md:flex-row">
          {solutionSteps.map(({ title, body }) => (
            <div key={title} className="flex-1 bg-[#f5f5f5] px-6 py-6">
              <h3 className="text-[17px] font-semibold text-ink">{title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[#9A9A9A]">
                {body}
              </p>
            </div>
          ))}
        </div>
        <p>
          AI is required to pull and aggregate all available information, and to
          set the scale for actions depending on investor risk.
        </p>
        <p>
          Humans will always be the final decision-makers, deciding when a
          rebalance is necessary after digesting the information.
        </p>
      </>
    ),
    customMedia: <Placeholder label="Solution" />,
  },
  {
    id: "use-case-1",
    title: "Use Case #1",
    hasPlaceholder: false,
    content: (
      <>
        <p>
          Let&apos;s look at Duolingo&apos;s recent performance after earnings
          as an example of this solution.
        </p>
        <p>
          Meet Keenan. He is an avid Duolingo user and even has premium to learn
          Korean. He works as a software developer and keeps up with daily tech
          news in his spare time. He is a new investor with no financial
          knowledge, but because of his exposure to tech, he decided to invest
          in MAG7 companies and Duolingo.
        </p>
        <p>
          After Duolingo&apos;s stock drops 14% following earnings, Keenan
          receives a notification of significant market movement in his Duolingo
          position:
        </p>
        <ul className={listClass}>
          <li>
            &ldquo;Duolingo has dropped 14% in the last 24 hours. Read the
            report here.&rdquo;
          </li>
        </ul>
        <div className="py-5">
          <Placeholder label="Notification" />
        </div>
        <p>He opens Wealthsimple, where a report appears breaking down:</p>
        <ul className={listClass}>
          <li>What happened to Duolingo</li>
          <li>Why this is concerning</li>
          <li>
            What this means for{" "}
            <strong className="font-semibold text-ink">his portfolio</strong>
          </li>
        </ul>
        <p>He reads the brief report and understands:</p>
        <ul className={listClass}>
          <li>
            The stock fell because Duolingo issued weaker-than-expected 2026
            bookings and revenue guidance, disappointing investors even after
            strong recent results.
          </li>
          <li>
            The company is shifting its strategy from near-term monetization to
            prioritizing user growth, which slows expected revenue and bookings
            compared with its prior high-growth mode.
          </li>
          <li>
            Analysts reacted by downgrading ratings and cutting price targets
            due to concerns about slower growth and reduced profitability.
          </li>
        </ul>
        <p>
          He&apos;s given a summary of changes in Duolingo&apos;s key metrics:
        </p>
        <ul className={listClass}>
          <li>Revenue and bookings growth</li>
          <li>Forward guidance</li>
          <li>Analyst ratings</li>
          <li>Key operating metrics</li>
        </ul>
        <div className="py-5">
          <Placeholder label="Report" />
        </div>
        <p>And finally, he has the option to either:</p>
        <ol className="list-decimal space-y-2 pl-6 font-semibold text-ink">
          <li>Rebalance his portfolio</li>
          <li>Close the report</li>
        </ol>
      </>
    ),
    customMedia: <Placeholder label="Rebalance portfolio" />,
  },
];
