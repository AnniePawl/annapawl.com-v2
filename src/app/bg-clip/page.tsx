import type { Metadata } from "next";
import PostLayout, { PostSection, PostSubsection } from "../../components/layout/PostLayout/PostLayout";
import Callout from "../../components/ui/Callout";
import CodeBlock from "../../components/ui/CodeBlock";
import HomeLogo from "../../components/ui/HomeLogo";
import TextLink from "../../components/ui/TextLink";
import ClipBeforeAfter from "./_components/ClipBeforeAfter";
import ClipTitle from "./_components/ClipTitle";
import TextSample from "./_components/TextSample";
import PhotoSample from "./_components/PhotoSample";
import PauseMotion from "./_components/PauseMotion";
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
          { id: "photo", label: "A photo inside the letters", tone: "green-bold" },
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
          <Callout eyebrow="Good to know" tone="sky" className="my-6 max-w-none">
            <code>background-clip: text</code> only paints inside the
            element’s box. With a tight <code>line-height</code>, the tails of
            letters like g, p and y can hang below that box and come out
            blank. Add a pinch of padding to the bottom, like{" "}
            <code>padding-bottom: 0.25em</code>, to give the background room.
            A matching negative margin keeps the extra space from shifting your
            layout.
          </Callout>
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

        <PostSection id="photo" title="A photo inside the letters">
          <p>
            Anything you can paint as a background can fill the letters,
            including a photo. Same recipe, just swap the gradient for{" "}
            <code>url()</code>. This is the poppy from my{" "}
            <TextLink href="/fiber-arts">Fiber Arts</TextLink> page.
          </p>
          <p>
            The letters only show a small slice of the photo, so which slice
            you pick matters. With <code>cover</code>, the whole hoop squeezes
            into the word, and the letters mostly fill with plain white felt.
            Make the photo bigger with <code>background-size</code>, then use{" "}
            <code>background-position</code> to slide the stitched petals into
            place.
          </p>
          <PhotoSample />
          <p>
            Give it a <code>background-color</code> too. If the photo is slow
            or fails to load, the letters fall back to a solid color instead of
            disappearing.
          </p>
        </PostSection>

        <PostSection id="motion" title="A little motion">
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

          <p>
            Looping motion can make the text around it harder to read, so the
            button at the top of this section pauses everything on the page.
            With reduced motion turned on, every animation here stops on its
            own, and the fill happens instantly.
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
            Every demo on this page does the same, so in a browser that can’t
            clip, you’d see plain charcoal letters instead of blank space.
          </p>
          <CodeBlock code={FALLBACK} />
        </PostSection>

        <PostSection id="keep-going" title="Keep going">
          <p>
            Swap in your own patterns, colors and photos. If you can paint it as a background, it can go
            inside your text.
          </p>
        </PostSection>
      </PostLayout>
    </main>
  );
}
