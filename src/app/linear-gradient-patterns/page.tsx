import type { Metadata } from "next";
import PostLayout, { PostSection } from "../../components/layout/PostLayout/PostLayout";
import CodeBlock from "../../components/ui/CodeBlock";
import Disclosure from "../../components/ui/Disclosure";
import HomeLogo from "../../components/ui/HomeLogo";
import PatternCover from "./_components/PatternCover";
import Swatch from "./_components/Swatch";
import { PATTERNS } from "./_data/patterns";

export const metadata: Metadata = {
  title: "Linear Gradients — Anna Pawl",
};

export default function LinearGradient() {
  return (
    <main>
      <PostLayout
        descriptionTitle="Creative coding"
        description="Things are about to get delightfully plaid. Making patterns with CSS linear gradients, one layer at a time."
        shortDescription="Stripes and checks and plaid, oh my! All from CSS gradients."
        eyebrow="Creative Coding"
        title="Gradient Patterns"
        lede={
          <>
            One CSS function, endless possibilities.
            <br />
            <span className="post-header-lede-muted">
              Stack enough gradients and you’ll end up with grandma’s gingham.
            </span>
          </>
        }
        publishedDate="Updated Nov 2026"
        readingTime="TODO min read"
        postTags="CSS, Gradients, Patterns"
        utilityStart={
          <HomeLogo
            colors={{
              northeast: "var(--iris-bold)",
              southeast: "var(--pink-bold)",
              southwest: "var(--pink-bold)",
              northwest: "var(--pink-bold)",
              hoverAccent: "var(--pink-bold)",
            }}
            size="1.75rem"
          />
        }
        accent="var(--lime-bold)"
        next={{ href: "/rejected-vanity-plates", label: "Rejected Plates" }}
        cover={<PatternCover patterns={PATTERNS.filter((p) => p.cover)} />}
        contents={[
          { id: "intro", label: "Intro", tone: "pink-bold" },
          { id: "hard-stops", label: "Hard stops", tone: "iris-bold" },
          { id: "repeating", label: "Repeat it", tone: "pink-bold" },
          { id: "layering", label: "Stack it", tone: "iris-bold" },
          ...PATTERNS.map((p) => ({ id: p.key, label: p.title, tone: p.tone })),
          { id: "clip-to-text", label: "Clip it to text", tone: "pink-bold" },
          { id: "keep-going", label: "Keep going", tone: "iris-bold" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>Welcome to the world of <code>linear-gradient</code>. The little CSS function goes a LONG way. It's a go-to in my CSS art becuase of it's myriad of possibilties. </p>
        </PostSection>

        <PostSection id="hard-stops" title="Hard stops">
          <p>TODO: two color stops at the same spot turn a blend into a sharp line.</p>
        </PostSection>

        <PostSection id="repeating" title="Repeat it">
          <p>TODO: repeating-linear-gradient and background-size.</p>
        </PostSection>

        <PostSection id="layering" title="Stack it">
          <p>TODO: layering gradients and offsetting them with background-position.</p>
        </PostSection>

        {PATTERNS.map((p) => (
          <PostSection key={p.key} id={p.key} title={p.title} tone={p.tone} className="gp-section">
            <Swatch pattern={p} />
            <p>TODO: how the {p.title.toLowerCase()} works.</p>
            <Disclosure label="Show the CSS" openLabel="Hide the CSS">
              <CodeBlock code={p.css} />
            </Disclosure>
          </PostSection>
        ))}

        <PostSection id="clip-to-text" title="Clip it to text">
          <p>TODO: background-clip: text and the DOBBY letters.</p>
        </PostSection>

        <PostSection id="keep-going" title="Keep going">
          <p>TODO: ideas and links.</p>
        </PostSection>
      </PostLayout>
    </main>
  );
}
