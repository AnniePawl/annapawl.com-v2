import type { Metadata } from "next";
import PostLayout, { PostSection, PostSubsection } from "../../components/layout/PostLayout/PostLayout";
import Callout from "../../components/ui/Callout";
import CodeBlock from "../../components/ui/CodeBlock";
import HomeLogo from "../../components/ui/HomeLogo";
import TextLink from "../../components/ui/TextLink";
import ClipBeforeAfter from "./_components/ClipBeforeAfter";
import ClipTitle, { LedeShimmer } from "./_components/ClipTitle";
import TextSample from "./_components/TextSample";
import PhotoSample from "./_components/PhotoSample";
import PauseMotion from "./_components/PauseMotion";
import ClipBoxDemo from "./_components/ClipBoxDemo";
import { EFFECT_STYLES, effect } from "./_data/effects";
import "./_components/clip-text.css";

export const metadata: Metadata = {
  title: "Background Clip — Anna Pawl",
};

const RECIPE = `.clip-text {
  background: linear-gradient(90deg, var(--sky-bold), var(--pink-bold));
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

const GRADIENT_BORDER = `.gradient-border {
  border: 6px solid transparent;
  border-radius: 16px;
  background:
    linear-gradient(white, white) padding-box,
    linear-gradient(
      90deg,
      lightcoral,
      sandybrown,
      khaki,
      mediumaquamarine,
      cornflowerblue,
      mediumpurple
    ) border-box;
}`;

const BORDER_SPIN = `@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

.border-spin {
  border: 6px solid transparent;
  border-radius: 16px;
  background:
    linear-gradient(white, white) padding-box,
    conic-gradient(
      from var(--angle),
      lightcoral,
      sandybrown,
      khaki,
      mediumaquamarine,
      cornflowerblue,
      mediumpurple,
      lightcoral
    ) border-box;
  animation: border-spin 4s linear infinite;
}

@keyframes border-spin {
  to { --angle: 360deg; }
}

@media (prefers-reduced-motion: reduce) {
  .border-spin { animation: none; }
}`;

const FILL_MARKUP = `<button type="button" class="clip-text" aria-pressed="false">
  Fill me
</button>

<script>
  const button = document.querySelector(".clip-text");
  button.addEventListener("click", () => {
    const pressed = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!pressed));
  });
</script>`;

export default function ClipText() {
  return (
    <main>
      <style>{EFFECT_STYLES}</style>
      <PostLayout
        descriptionTitle="CSS backgrounds"
        description="background-clip controls where a background shows. Fill letters with a photo, dress them in gingham, or give a border a gradient of its own."
        shortDescription="Patterns in your letters, rainbows on your borders."
        eyebrow="Creative Coding"
        title={<ClipTitle />}
        lede={
          <>
            A background can do a lot from behind the scenes.
            <br />
            <span className="post-header-lede-muted">
              Fill a letter, peek through a border, or{" "}
              <LedeShimmer>shimmer across a word</LedeShimmer>.
            </span>
          </>
        }
        publishedDate="Updated Nov 2026"
        readingTime="4 min read"
        postTags="CSS, Gradients, Text effects, Borders"
        utilityStart={
          <HomeLogo
            colors={{
              northeast: "var(--emerald-bold)",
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
          { id: "values", label: "Clipping values", tone: "lilac-bold" },
          { id: "text", label: "Clip to text", tone: "sky-bold" },
          { id: "photo", label: "Photo-filled text", tone: "green-bold" },
          { id: "animated-text", label: "Animated text fill", tone: "iris-bold" },
          { id: "borders", label: "Gradient borders", tone: "plum-bold" },
          { id: "accessible", label: "Keep it accessible", tone: "marigold-bold" },
          { id: "keep-going", label: "Keep going", tone: "red-soft" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            Normally, a background fills an element’s whole box, all the way
            out to the edge of its border. With <code>background-clip</code>,
            we get to decide where it stops. It takes four values:
          </p>
          <ul className="my-4 grid list-disc gap-2 pl-5 text-[length:var(--text-md)] leading-[var(--leading-relaxed)]">
            <li>
              <code>border-box</code> is the default. The background runs all
              the way under the border.
            </li>
            <li>
              <code>padding-box</code> stops it at the inside edge of the
              border.
            </li>
            <li>
              <code>content-box</code> keeps it behind the content, so the
              padding stays empty.
            </li>
            <li>
              <code>text</code> shows it only inside the letters.
            </li>
          </ul>
          <p>
            There are so many fun ways to use these, but{" "}
            <code>background-clip: text</code> is my favorite. It’s my go-to
            for dressing up special headings and making them extra fancy pants.
            It’s how I filled this post’s title with flowers and made “shimmer across a word” do exactly that. We’ll start with the basics, pour backgrounds into
            letters, explore a few fun animations, and finish with some fancy
            borders.
          </p>
        </PostSection>

        <PostSection id="values" title="Clipping values">
          <p>
            Let’s try each of the four values on the same box. Start with{" "}
            <code>border-box</code>, the default, and look through the gaps in
            the dashed border. As you switch to <code>padding-box</code> and
            then <code>content-box</code>, watch the background pull in from
            under the border, then out of the padding.
          </p>
          <p>
            Last, <code>text</code> clips the background to the shape of the
            letters. This is where the real fun starts. If stripes can show
            through the letters, so can a gradient, a pattern, or even a
            photo.
          </p>
          <ClipBoxDemo />
        </PostSection>

        <PostSection id="text" title="Clip to text">
          <PostSubsection title="How it works">
            <p>
              With <code>background-clip: text</code>, the background gets cut
              to the shape of the letters, so the text itself becomes a little
              window into whatever you have behind it. Every effect in this section starts with the same three
              ingredients:
            </p>
            <ul className="my-4 grid list-disc gap-2 pl-5 text-[length:var(--text-md)] leading-[var(--leading-relaxed)]">
              <li>A background to show through the letters.</li>
              <li>
                <code>background-clip: text</code> to give the background the
                shape of the letters.
              </li>
              <li>
                <code>color: transparent</code> to let that background show. If
                you skip this step, the solid text color covers it up.
              </li>
            </ul>
            <ClipBeforeAfter />
            <CodeBlock code={RECIPE} />
            <p>
              I include the <code>-webkit-</code> version of the property too, so
              browsers that only know the prefixed name still get the effect.
            </p>
            <Callout eyebrow="Good to know" tone="sky" className="my-6 max-w-none">
              With a tight <code>line-height</code>, I’ve found that the tails of
              letters like g, p and y can hang below the element’s box and get cut off. I add a pinch of padding to the bottom, like{" "}
              <code>padding-bottom: 0.25em</code>, to give the background room.
              A matching negative margin keeps the extra space from shifting your
              layout.
            </Callout>
          </PostSubsection>

          <PostSubsection title="Gradient text">
            <p>
              The classic. A simple left to right blend that runs across the whole
              word.
            </p>
            <TextSample effect={effect("gradient")} />
            <p>
              For candy stripes, I swap in a repeating gradient with hard
              stops, which work here just like they do on a box element. If you
              want a refresher on angles and color stops, I cover both in{" "}
              <TextLink href="/linear-gradient-101">Linear Gradient 101</TextLink>.
            </p>
            <TextSample effect={effect("stripes")} />
          </PostSubsection>

          <PostSubsection title="Patterned text">
            <p>
              Any pattern from{" "}
              <TextLink href="/linear-gradient-patterns">Gradient of Possibilities</TextLink>{" "}
              can go inside text, using the same clipping recipe as the
              gradient text above. I usually mess around with{" "}
              <code>background-size</code> to see how much of the pattern fits
              inside each letter. If the tiles get too big, a letter can look
              like it’s filled with one solid color.
            </p>
            <p>
              This is where I reach for a chonky font. The thicker strokes give
              you room to see the checker squares and the little overlaps where
              the gingham stripes cross.
            </p>
            <TextSample effect={effect("gingham")} />
            <TextSample effect={effect("checkers")} />
          </PostSubsection>
        </PostSection>

        <PostSection id="photo" title="Photo-filled text">
          <p>
            Anything you can paint as a background can fill the letters,
            including a photo. Same recipe, just swap the gradient for{" "}
            <code>url()</code>. This one is a San Diego flower field by{" "}
            <TextLink href="https://unsplash.com/photos/yellow-flower-field-under-blue-sky-during-daytime-xoeljsx5CD4">
              Levan Badzgaradze on Unsplash
            </TextLink>
            .
          </p>
          <p>
            The letters only show a small slice of the photo, so which slice
            you pick matters. With <code>cover</code>, the whole photo squeezes
            into the word, so the letters show the horizon: blue sky on top,
            yellow flowers on the bottom. Make the photo bigger with{" "}
            <code>background-size</code>, then use{" "}
            <code>background-position</code> to fill the letters with just the
            flowers.
          </p>
          <PhotoSample />
          <p>
            Give it a <code>background-color</code> too. If the photo is slow
            or fails to load, the letters fall back to a solid color instead of
            disappearing.
          </p>
        </PostSection>

        <PostSection id="animated-text" title="Animated text fill">
          <p>
            Since it’s still a background, you can animate it. The letters
            stay put while the color moves through them. Each demo below
            changes something different: where the background sits, its
            angle, or its size.
          </p>
          <div className="ct-motion-controls">
            <PauseMotion />
          </div>

          <PostSubsection title="Shimmer">
            <p>
              A narrow bright band on an otherwise solid color. The background
              is 250% as wide as the text, which leaves room for the band to
              slide from one side to the other with{" "}
              <code>background-position</code>.
            </p>
            <TextSample effect={effect("shimmer")} />
          </PostSubsection>

          <PostSubsection title="Seamless loops">
            <p>
              The shimmer rests between sweeps, so its restart is hidden. For
              motion that never stops, the background has to repeat, and each
              loop has to move it by exactly one repeat. Then the last frame
              looks just like the first, and the loop has no visible jump.
            </p>
            <p>
              <b>Flowing</b> drifts through shades of blue. Its background is
              200% as wide as the text and repeats, so moving it by{" "}
              <code>-200%</code> slides it exactly one copy over. The gradient
              also starts and ends on the same blue, which hides the seam where
              one copy meets the next as it travels through the letters.
            </p>
            <TextSample effect={effect("flow")} />
            <p>
              <b>Marching</b> uses the same idea with stripes. The stripes are
              one 32px tile, repeated, so each loop moves the background by
              exactly 32px. That’s why this one uses pixels while Flowing uses
              a percentage: each moves by the size of its own repeat.
            </p>
            <TextSample effect={effect("march")} />
          </PostSubsection>

          <PostSubsection title="Spinning conic">
            <p>
              A <code>conic-gradient</code> sweeps color around a center point,
              like a color wheel. To spin it, animate its starting angle, stored
              in a custom property called <code>--angle</code>.
            </p>
            <p>
              On its own, a custom property doesn’t animate smoothly. The
              browser doesn’t know it holds an angle, so it jumps straight from
              one value to the next. Here, 0deg and 360deg look identical, so
              that jump just looks like a still gradient. Registering{" "}
              <code>--angle</code> as an <code>&lt;angle&gt;</code> with{" "}
              <code>@property</code> lets the browser fill in every step in
              between. In a browser without <code>@property</code>, the colors
              simply sit still.
            </p>
            <TextSample effect={effect("spin")} />
          </PostSubsection>

          <PostSubsection title="Fill on click">
            <p>
              The last one fills on demand. The text starts as an outline, and
              the background grows from 0% to 100% wide. It’s a toggle button,
              so a click, a tap, Enter or Space fills it, and doing it again
              empties it.
            </p>
            <TextSample effect={effect("fill")} />
            <p>
              <code>aria-pressed</code> is the only thing that decides whether
              it’s filled. That way, what you see always matches what a screen
              reader announces. Keyboard focus gets its own outline instead of
              filling the word. Here’s the markup and the bit of JavaScript
              that flips it.
            </p>
            <CodeBlock code={FILL_MARKUP} />
          </PostSubsection>

        </PostSection>

        <PostSection id="borders" title="Gradient borders">
          <p>
            Back to the box values for a trick I use all the time: a gradient
            border that still follows <code>border-radius</code>.
          </p>

          <PostSubsection title="Rainbow border">
            <p>
              The element gets two backgrounds. On top, a solid color clipped
              to the <code>padding-box</code>. Under it, a gradient that fills
              the whole <code>border-box</code>. The border itself is
              transparent, so the gradient shows through it around the edge.
            </p>
            <div className="ct-stage">
              <div className="ct-gradient-border">A softly rainbow border</div>
            </div>
            <CodeBlock code={GRADIENT_BORDER} highlight={["padding-box", "border-box"]} />
            <p>
              The box names go right inside the <code>background</code>{" "}
              shorthand, one per layer. There, a single box value sets both{" "}
              <code>background-origin</code> and <code>background-clip</code>,
              so each layer starts and stops at the same edge.
            </p>
            <Callout eyebrow="Good to know" tone="plum" className="my-6 max-w-none">
              <code>border-image</code> can paint a gradient border too, but
              it ignores <code>border-radius</code>, so the corners stay
              square. This trick keeps them round.
            </Callout>
          </PostSubsection>

          <PostSubsection title="Animated border">
            <p>
              Swap the linear gradient for a <code>conic-gradient</code> and
              spin it, just like the{" "}
              <TextLink href="#animated-text">spinning conic text</TextLink>. The
              same registered <code>--angle</code> property does the work, so
              the colors chase each other around the edge.
            </p>
            <div className="ct-stage">
              <div className="ct-border-spin">Round and round</div>
            </div>
            <CodeBlock code={BORDER_SPIN} highlight={["from var(--angle)", "--angle: 360deg"]} />
            <p>
              The gradient ends on the same color it starts with, so there’s no
              seam where the circle meets itself. The Pause animations button
              up in Animated text fill stops this one too.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="accessible" title="Keep it accessible">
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
            Every demo on this page does the same, so in a browser that can’t
            clip, you’d see plain charcoal letters instead of blank space.
          </p>
          <CodeBlock code={FALLBACK} />
          <p>
            Motion needs care too. Looping animations can make the text around
            them harder to read, so the button at the top of Animated text fill
            pauses everything on the page, the spinning border included. With
            reduced motion turned on, every animation here stops on its own,
            and the fill happens instantly.
          </p>
        </PostSection>

        <PostSection id="keep-going" title="Keep going">
          <p>
            Swap in your own patterns, colors and photos. If you can paint it
            as a background, it can go inside your text, or around the edge of
            your next card.
          </p>
        </PostSection>
      </PostLayout>
    </main>
  );
}
