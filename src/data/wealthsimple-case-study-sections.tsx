import type { ReactNode } from "react";
import {
  Compass,
  Gauge,
  Layers,
  Lightbulb,
  Star,
  Telescope,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { CaseStudySection } from "@/data/projects";
import CascadeItem from "@/components/case-study/CascadeItem";
import CaseStudyCallout from "@/components/case-study/CaseStudyCallout";

const screens = {
  notification: "Lock screen alert: Duolingo down 14% today, read report and impact on your portfolio",
  report: "Report opening with Duolingo drops 14%, impacting your portfolio by 2.1%",
  "what-happened": "Report section explaining what happened, with each point expanded",
  why: "Report section showing why it happened and the portfolio's 15% Duolingo exposure",
  "bottom-line": "Report section with the bottom line and buttons to re-balance or close the report",
  trade: "Trade Duolingo sheet with options to buy, sell or swap",
  rebalance: "Re-balance portfolio screen for entering a number of shares",
} as const;

/** Phone screens, evenly spaced in one grey block. */
function PhoneScreens({ names }: { names: (keyof typeof screens)[] }) {
  return (
    <div className="flex w-full justify-evenly bg-[#F5F5F5] py-8 md:py-14">
      {names.map((name) => (
        <img
          key={name}
          src={`/case-study/wealthsimple-screen-${name}.webp`}
          width={438}
          height={904}
          alt={screens[name]}
          className={`block h-auto ${
            names.length === 1
              ? "w-[230px]"
              : names.length === 2
                ? "w-[42%] max-w-[230px]"
                : "w-[29%] max-w-[230px]"
          }`}
        />
      ))}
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
    icon: Layers,
    title: "Aggregate information",
    body: "Specifically relevant to the stocks investors are monitoring or invested in.",
  },
  {
    icon: Lightbulb,
    title: "Present insights",
    body: "In a way that reduces reliance on short-form content and hype-driven sources.",
  },
  {
    icon: Compass,
    title: "Guide investors",
    body: "With actionable steps to respond effectively to market news.",
  },
];

const reportFindings = [
  {
    title: "What happened to Duolingo",
    body: "The stock fell because Duolingo issued weaker-than-expected 2026 bookings and revenue guidance, disappointing investors even after strong recent results.",
  },
  {
    title: "Why this is concerning",
    body: "The company is shifting its strategy from near-term monetization to prioritizing user growth, which slows expected revenue and bookings compared with its prior high-growth mode. Analysts reacted by downgrading ratings and cutting price targets due to concerns about slower growth and reduced profitability.",
  },
  {
    title: "What this means for his portfolio",
    body: "Duolingo makes up 15% of his holdings, so the drop impacts his portfolio by about 2.1%.",
  },
];

const keyMetrics = [
  {
    icon: TrendingUp,
    title: "Revenue and bookings growth",
    body: "How much money Duolingo is bringing in, and if it's still growing.",
  },
  {
    icon: Telescope,
    title: "Forward guidance",
    body: "What Duolingo expects next, which is often what moves the stock.",
  },
  {
    icon: Star,
    title: "Analyst ratings",
    body: "What the experts think of the stock, and if their view has changed.",
  },
  {
    icon: Gauge,
    title: "Key operating metrics",
    body: "How many people use and pay for Duolingo, beyond the dollar signs.",
  },
];

/** Line icon at the top left of a card, as in the Scotia case study. */
function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <Icon
      className="scotia-tint-icon-slate mb-5 h-6 w-6"
      strokeWidth={1.75}
      aria-hidden
    />
  );
}

const alertPoints = [
  {
    title: "Right when it matters",
    body: "He doesn't have to go looking for the news, it comes to him.",
  },
  {
    title: "Relevant to him",
    body: "It's about a stock he's actually invested in, not whatever is trending that day.",
  },
  {
    title: "One tap to the why",
    body: "No scrolling through 30-second videos to find out what happened.",
  },
];

const decisionPoints = [
  {
    title: "Everything in one place",
    body: "If he wants to rebalance, he can buy, sell, or swap right from the report.",
  },
  {
    title: "No pressure to act",
    body: "Closing the report is just as easy, because not every drop needs a reaction.",
  },
];

/** Short headlines, each with a line or two under it. */
function Points({ items }: { items: { title: string; body: string }[] }) {
  return (
    <>
      {items.map(({ title, body }) => (
        <div key={title}>
          <h5 className="text-[18px] font-semibold leading-snug text-ink">
            {title}
          </h5>
          <p className="mt-2 text-[17px] leading-[1.7]">
            {body}
          </p>
        </div>
      ))}
    </>
  );
}

/** One moment in the use case: the screen on the left, the story beside it. */
function UseCaseStep({
  title,
  names,
  children,
}: {
  title: string;
  names: (keyof typeof screens)[];
  children: ReactNode;
}) {
  return (
    <CascadeItem className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-10">
      <PhoneScreens names={names} />
      <div className="min-w-0 pt-1">
        <h4 className="text-[21px] font-semibold leading-snug text-ink">
          {title}
        </h4>
        <div className="mt-4 space-y-6 text-[17px] leading-[1.7]">
          {children}
        </div>
      </div>
    </CascadeItem>
  );
}

export const wealthsimpleCaseStudySections: CaseStudySection[] = [
  {
    id: "challenge",
    title: "Challenge",
    content: (
      <p>
        At the start of the year, Wealthsimple called for builders to take on
        the following challenge: &ldquo;Design and prototype an AI system that
        reimagines a legacy workflow or business process from scratch, enabling
        humans to do more, faster, and at higher quality than before, while
        clearly defining where human judgment is essential.&rdquo; To answer
        this challenge, I wanted to tackle a space I care very deeply about:
        investing education.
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
    hasPlaceholder: false,
    content: (
      <>
        <p>
          To address this issue, Wealthsimple should look to build an AI system
          focused on replacing the legacy research flow for rebalancing
          portfolios. It should:
        </p>
        <div className="flex flex-col gap-5 py-5 md:flex-row">
          {solutionSteps.map(({ icon, title, body }) => (
            <div key={title} className="flex-1 bg-[#f5f5f5] px-6 py-6">
              <CardIcon icon={icon} />
              <h3 className="text-[17px] font-semibold text-ink">{title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-[#9A9A9A]">
                {body}
              </p>
            </div>
          ))}
        </div>

        <div className="!mt-20 md:!mt-28">
          <CascadeItem>
            <h3 className="text-[23px] md:text-[26px] font-semibold leading-tight text-ink">
              Meet Keenan
            </h3>
            <p className="mt-6">
              Let&apos;s look at Duolingo&apos;s recent performance after
              earnings as an example of this solution. Keenan is an avid Duolingo
              user and even has premium to learn Korean. He works as a software
              developer and keeps up with daily tech news in his spare time.
            </p>
            <CaseStudyCallout className="mt-6">
              He is a new investor with no financial knowledge, but because of
              his exposure to tech, he decided to invest in MAG7 companies and
              Duolingo.
            </CaseStudyCallout>
          </CascadeItem>
        </div>

        <div className="!mt-16 space-y-16 md:!mt-20 md:space-y-20">
          <UseCaseStep
            title="Duolingo drops after earnings"
            names={["notification"]}
          >
            <p>
              After Duolingo&apos;s stock drops 14% following earnings, Keenan
              receives a notification of significant market movement in his
              Duolingo position:
            </p>
            <CaseStudyCallout>
              &ldquo;Duolingo down 14% today. Read report &amp; impact on your
              portfolio.&rdquo;
            </CaseStudyCallout>
            <Points items={alertPoints} />
          </UseCaseStep>

          <UseCaseStep title="He opens the report" names={["report"]}>
            <p>
              AI pulls and aggregates all available information into a brief
              report, breaking down:
            </p>
            <Points items={reportFindings} />
          </UseCaseStep>

          <CascadeItem>
            <PhoneScreens names={["what-happened", "why", "bottom-line"]} />
            <CaseStudyCallout className="mt-6">
              Each section is short and digestible, and he can expand the parts
              he wants to know more about. He&apos;s also given a summary of
              changes in Duolingo&apos;s key metrics:
            </CaseStudyCallout>
            <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {keyMetrics.map(({ icon, title, body }) => (
                <li
                  key={title}
                  className="bg-[#f5f5f5] px-5 py-6"
                >
                  <CardIcon icon={icon} />
                  <h5 className="text-[17px] font-semibold leading-snug text-ink">
                    {title}
                  </h5>
                  <p className="mt-3 text-[17px] leading-relaxed text-[#9A9A9A]">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </CascadeItem>

          <UseCaseStep
            title="He decides what to do"
            names={["trade", "rebalance"]}
          >
            <p>
              AI sets the scale for actions depending on his investor risk, and
              he has the option to either:
            </p>
            <ol className="list-decimal space-y-2 pl-6 font-semibold text-ink">
              <li>Rebalance his portfolio</li>
              <li>Close the report</li>
            </ol>
            <Points items={decisionPoints} />
            <CaseStudyCallout>
              Humans will always be the final decision-makers, deciding when a
              rebalance is necessary after digesting the information.
            </CaseStudyCallout>
          </UseCaseStep>
        </div>
      </>
    ),
  },
  {
    id: "takeaways",
    title: "Takeaways",
    content: (
      <>
        <p>
          Wealthsimple&apos;s mission of making investing more accessible has
          changed the fintech industry, which now focuses on usability and
          simple processes. Today, investing is something everyone can start, no
          matter their age, occupation, or nationality, and it&apos;s time to
          see how we can take this goal to the next stage.
        </p>
        <p>
          Live Reports is my take on what that next stage could look like.
          Research doesn&apos;t have to be a long read or a 30-second video, it
          just has to be clear, trustworthy, and there when the news hits. AI
          can do the heavy lifting of pulling everything together, but what
          happens with your money should always be your call.
        </p>
      </>
    ),
    customMedia: (
      <div className="w-full bg-[#F5F5F5] px-5 py-8 md:px-[60px] md:py-[64px]">
        <img
          src="/case-study/wealthsimple-figma-canvas.webp"
          width={1682}
          height={1100}
          alt="The project's Figma canvas, with colours, icons, notes, explorations and the final screens"
          className="block h-auto w-full rounded-[12px]"
        />
      </div>
    ),
  },
];
