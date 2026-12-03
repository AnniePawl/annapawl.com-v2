import type { Metadata } from "next";
import PostLayout, { PostSection } from "../../components/layout/PostLayout/PostLayout";
import CodeBlock from "../../components/ui/CodeBlock";
import HomeLogo from "../../components/ui/HomeLogo";
import TextLink from "../../components/ui/TextLink";
import ClipBeforeAfter from "./_components/ClipBeforeAfter";
import ClipTitle from "./_components/ClipTitle";
import TextSample from "./_components/TextSample";
import { EFFECT_STYLES, effect } from "./_data/effects";
import "./_components/clip-text.css";

export const metadata: Metadata = {
  title: "Text, Dressed Up — Anna Pawl",
};

const RECIPE = `.clip-text {
  background: linear-gradient(90deg, var(--pink-bold), var(--marigold-bold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`;

const FALLBACK = `.clip-text {
  color: var(--pink-bold);
}

@supports (background-clip: text) or (-webkit-background-clip: text) {
  .clip-text {
    background: linear-gradient(90deg, var(--pink-bold), var(--marigold-bold));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}`;

export default function ClipText() {
  return (
    <main>
      <style>{EFFECT_STYLES}</style>
      <PostLayout
        descriptionTitle="Background clip"
        description="Dressing up text with background-clip. Gradients, patterns and a little motion, all inside the letters."
        shortDescription="Gradients and patterns, poured right into your text."
        eyebrow="Creative Coding"
        title={<ClipTitle />}
        lede={
          <>
            One property, a whole wardrobe for your words.
            <br />
            <span className="post-header-lede-muted">
              If you can paint it as a background, you can wear it as text.
            </span>
          </>
        }
        publishedDate="Updated Nov 2026"
        readingTime="3 min read"
        postTags="CSS, Gradients, Typography"
        utilityStart={
          <HomeLogo
            colors={{
              northeast: "var(--pink-bold)",
              southeast: "var(--coral-bold)",
              southwest: "var(--coral-bold)",
              northwest: "var(--coral-bold)",
              hoverAccent: "var(--coral-bold)",
            }}
            size="1.75rem"
          />
        }
        accent="var(--coral-bold)"
        next={{ href: "/rejected-vanity-plates", label: "Rejected Plates" }}
        contents={[
          { id: "intro", label: "Intro", tone: "coral-bold" },
          { id: "how-it-works", label: "How it works", tone: "sky-bold" },
          { id: "gradient-text", label: "Gradient text", tone: "pink-bold" },
          { id: "pattern-text", label: "Pattern text", tone: "teal-bold" },
          { id: "motion", label: "A little motion", tone: "iris-bold" },
          { id: "readable", label: "Keep it readable", tone: "marigold-bold" },
          { id: "keep-going", label: "Keep going", tone: "red-soft" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            Normally a background sits behind your text. With{" "}
            <code>background-clip: text</code>, the background gets cut to the
            shape of the letters instead, so the text itself becomes a little
            window into whatever you paint behind it.
          </p>
          <p>
            That means everything from the gradient posts works here too.
            Blends, stripes, gingham, checkerboards. In this post we’ll pour all
            of it into text, add a little motion, and make sure it all stays
            readable.
          </p>
        </PostSection>

        <PostSection id="how-it-works" title="How it works">
          <p>
            Every effect in this post uses the same three ingredients. A{" "}
            <b>background</b> to show through, <code>background-clip: text</code>{" "}
            to cut that background to the letters, and{" "}
            <code>color: transparent</code> so the text itself gets out of the way.
          </p>
          <p>
            Before clipping, the gradient fills the word’s box. The outline
            shows where the letters are. After clipping, the gradient shows
            only inside those letters.
          </p>
          <ClipBeforeAfter />
          <p>
            Leave out the transparent color and the solid text sits right on
            top of the background, hiding it. You need all three.
          </p>
          <CodeBlock code={RECIPE} />
          <p>
            I include the <code>-webkit-</code> version of the property too, so
            browsers that only know the prefixed name still get the effect.
          </p>
        </PostSection>

        <PostSection id="gradient-text" title="Gradient text">
          <p>
            The classic. A simple left to right blend that runs across the whole
            word, from the first letter to the last.
          </p>
          <TextSample effect={effect("gradient")} />
          <p>
            Hard stops work just like they do on a box. A repeating gradient
            with crisp edges turns into candy stripes inside the letters. If
            either of these feels fuzzy,{" "}
            <TextLink href="/linear-gradient-101">Linear Gradient 101</TextLink>{" "}
            covers the basics.
          </p>
          <TextSample effect={effect("stripes")} />
        </PostSection>

        <PostSection id="pattern-text" title="Pattern text">
          <p>
            Any pattern from{" "}
            <TextLink href="/linear-gradient-patterns">Gradient of Possibilities</TextLink>{" "}
            can go inside text. I shrank the gingham tile to{" "}
            <code>12px × 12px</code> so the pattern repeats inside the thick
            strokes. A larger tile can make a letter look like it’s filled with
            one solid color.
          </p>
          <TextSample effect={effect("gingham")} />
          <p>
            Heavy, chunky fonts work best here. Thin strokes don’t leave enough
            room for the pattern to show.
          </p>
          <TextSample effect={effect("checkers")} />
        </PostSection>

        <PostSection id="motion" title="A little motion">
          <p>
            Since it’s still a background, you can animate it. Make the gradient
            wider than the text with <code>background-size</code>, then slide it
            across with <code>background-position</code> for a shimmer.
          </p>
          <TextSample effect={effect("shimmer")} />
          <p>
            Or fill the letters on demand. The text starts as an outline, and
            the background grows from 0% to 100% wide when you hover over it,
            tab to it or tap it. Making it a button means keyboard and touch
            readers can try it too.
          </p>
          <TextSample effect={effect("fill")} />
          <p>
            With reduced motion turned on, the shimmer stops and the fill
            happens instantly, without the slow grow.
          </p>
        </PostSection>

        <PostSection id="readable" title="Keep it readable">
          <p>
            Fancy text is still text, so it should stay easy to read. Since the
            letters are real text, screen readers and copy and paste work
            without any extra effort.
          </p>
          <p>
            The thing to watch for is contrast. A busy pattern or a pale color
            can make letters hard to read, so check your colors against the
            background. And give the text a solid fallback color, in case a
            browser can’t clip the background. Wrapping the effect in{" "}
            <code>@supports</code> keeps the plain color everywhere else.
          </p>
          <CodeBlock code={FALLBACK} />
        </PostSection>

        <PostSection id="keep-going" title="Keep going">
          <p>
            Try clipping a photo instead of a gradient, or swap in your own
            patterns and colors. If you can paint it as a background, it can go
            inside your text.
          </p>
        </PostSection>
      </PostLayout>
    </main>
  );
}
