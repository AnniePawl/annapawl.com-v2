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
import ClipBoxDemo from "./_components/ClipBoxDemo";
import FixedSample from "./_components/FixedSample";
import { EFFECT_STYLES, effect } from "./_data/effects";
import "./_components/clip-text.css";

export const metadata: Metadata = {
  title: "Background Clip — Anna Pawl",
};

const RECIPE = `.clip-text {
  background: linear-gradient(90deg, var(--marigold-bold), var(--coral-bold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`;

const FALLBACK = `.clip-text {
  color: var(--coral-bold);
}

@supports (background-clip: text) or (-webkit-background-clip: text) {
  .clip-text {
    background: linear-gradient(90deg, var(--coral-bold), var(--marigold-bold));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}`;

const FIXED = `.clip-text {
  background-color: var(--coral-bold);
  background-image: url("flower-field.jpg");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`;

const FIXED_JS = `const word = document.querySelector(".clip-text");

function pinBackground() {
  const box = word.getBoundingClientRect();
  // Size the photo to the screen, then shift it back by the
  // word's position, so it lines up with the screen, not the word.
  word.style.backgroundSize = \`\${innerWidth}px auto\`;
  word.style.backgroundPosition = \`\${-box.left}px \${-box.top}px\`;
}

pinBackground();
addEventListener("scroll", pinBackground, { passive: true });
addEventListener("resize", pinBackground);`;

const GRADIENT_BORDER = `.gradient-border {
  border: 6px solid transparent;
  border-radius: 16px;
  background:
    linear-gradient(var(--charcoal), var(--charcoal)) padding-box,
    linear-gradient(
      90deg,
      var(--coral-bold),
      var(--marigold-bold),
      var(--emerald-bold)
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
    linear-gradient(var(--charcoal), var(--charcoal)) padding-box,
    conic-gradient(
      from var(--angle),
      var(--coral-bold),
      var(--marigold-bold),
      var(--emerald-bold),
      var(--coral-bold)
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
  Fill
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
        shortDescription="Patterns in your letters, gradients on your borders."
        eyebrow="Creative Coding"
        title={<ClipTitle />}
        lede={
          <>
            A background can do a lot from behind the scenes.{" "}
            <br className="ct-lede-break" />
            <span className="post-header-lede-muted">
              Fill a letter, peek through a border, or{" "}
              <LedeShimmer>shimmer across a word</LedeShimmer>.
            </span>
          </>
        }
        publishedDate="Updated Nov 2026"
        readingTime="10 min read"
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
          { id: "intro", label: "Intro", tone: "emerald-bold" },
          { id: "values", label: "Clipping values", tone: "marigold-bold" },
          { id: "text", label: "Clip to text", tone: "coral-bold" },
          { id: "photo", label: "Photo-filled text", tone: "emerald-bold" },
          { id: "animated-text", label: "Animated text fill", tone: "marigold-bold" },
          { id: "borders", label: "Gradient borders", tone: "coral-bold" },
          { id: "accessible", label: "Keep it accessible", tone: "emerald-bold" },
          { id: "keep-going", label: "Keep going", tone: "marigold-bold" },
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
            <Callout eyebrow="Good to know" tone="coral" className="my-6 max-w-none">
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
            A background doesn’t have to be a gradient. Photos work too! Same
            recipe, just swap the gradient for{" "}
            <code>url()</code>. For this one, I used a photo of a San Diego
            flower field (
            <TextLink href="https://unsplash.com/photos/yellow-flower-field-under-blue-sky-during-daytime-xoeljsx5CD4">
              photo by Levan Badzgaradze on Unsplash
            </TextLink>
            ).
          </p>

          <PostSubsection title="Positioning">
            <p>
              The letters only show a small slice of the photo, so which slice
              you pick might matter. Two properties decide it:{" "}
              <code>background-size</code> sets how big the photo is, and{" "}
              <code>background-position</code> sets which part of it lines up
              with the letters.
            </p>
            <p>
              With <code>background-size: cover</code> and the photo centered,
              the whole photo squeezes into the word, sky and all. To zoom in,
              make it bigger, like <code>background-size: 200% auto</code>,
              twice the width of the text. Then{" "}
              <code>background-position: 50% 85%</code> keeps it centered side
              to side and slides it 85% of the way down, so the flowers land in
              the letters.
            </p>
            <PhotoSample />
            <p>
              I set a <code>background-color</code> too, just in case. While
              the photo loads, or if it fails to load, the letters show up in
              solid coral.
            </p>
          </PostSubsection>

          <PostSubsection title="A fixed photo">
            <p>
              What if the photo stayed put while the word moved? Then the
              letters slide over it like little windows. Scroll this word up
              and down the page: near the bottom of your screen it fills with
              flowers, and as it moves up, the sky takes over.
            </p>
            <div className="ct-stage">
              <FixedSample word="Scroll me" />
            </div>
            <p>
              In CSS, that’s one line: <code>background-attachment: fixed</code>{" "}
              pins a background to the screen instead of the element.
            </p>
            <CodeBlock code={FIXED} highlight={["background-attachment: fixed"]} />
            <p>
              In practice, browsers don’t agree on fixed backgrounds inside
              clipped text. Firefox can lose the letters as soon as you scroll,
              and Safari on iPhone ignores <code>fixed</code> altogether. So
              this demo fakes it. On every scroll, a little JavaScript moves the
              background back by however far the word has moved, which keeps
              the photo still on screen.
            </p>
            <CodeBlock code={FIXED_JS} highlight={["-box.left", "-box.top"]} />
          </PostSubsection>
        </PostSection>

        <PostSection id="animated-text" title="Animated text fill">
          <p>
            Since it’s still a background, you can animate it! The letters
            stay put while the background changes inside them. Each demo below
            changes something different: <b>where the background sits</b>,{" "}
            <b>its angle</b>, or <b>its size</b>.
          </p>

          <PostSubsection title="Shimmer">
            <p>
              I keep coming back to this one. Love a little glint across a
              heading, like the one on “shimmer across a word” at the top of
              this post. The trick is a narrow bright band on an otherwise
              solid color. I made the gradient 250% as wide as the text, which
              gives the highlight room to sweep in from the left and disappear
              off the right before it starts over. Then I animate{" "}
              <code>background-position</code> from <code>100%</code> to{" "}
              <code>0%</code>.
            </p>
            <TextSample effect={effect("shimmer")} />
          </PostSubsection>

          <PostSubsection title="Seamless loops">
            <p>
              The shimmer resets while its highlight is out of view. In this
              demo, the gradient is always visible, so the colors need
              to be in the same spots when the animation starts over.
            </p>
            <p>
              For this to work, repeat a gradient that starts and ends with the
              same color. That keeps the color continuous where two copies meet.
              Then slide the background by exactly one copy, so the next copy
              lands where the first one started.
            </p>
            <p>
              Here, <code>background-size: 200% 100%</code> makes each copy
              twice as wide as the text box. Animating{" "}
              <code>background-position</code> from <code>0%</code> to{" "}
              <code>-200%</code> slides it by one full copy, so the letters look
              the same on either side of the reset.
            </p>
            <TextSample effect={effect("flow")} />
            <p>
              <b>Candy Stripes</b> uses the same trick with a smaller repeat
              and hard stops. Hard stops give the stripes crisp edges instead of
              a blend, and the stripes come from one small tile that repeats
              across the word. The key is to slide the background by exactly the size
              of that tile. Then each tile takes the place of its neighbor, the
              stripes line up right where they started, and the animation loops
              without a visible jump.
            </p>
            <p>
              In the code below, you can see the two match: the tile is{" "}
              <code>32px</code> wide in <code>background-size</code>, and the
              keyframe moves <code>background-position</code> by the same{" "}
              <code>32px</code>.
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
              You might wonder why not use <code>transform: rotate()</code> or{" "}
              <code>filter: hue-rotate()</code> instead. Neither works here.{" "}
              <code>rotate()</code> turns the whole element, so the letters spin
              along with the colors. <code>hue-rotate()</code> shifts every
              color around the color wheel, so the colors change, but nothing
              actually moves.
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

          <PostSubsection title="Fill on hover">
            <p>
              This is a cool one, and I can see it being useful beyond text,
              like a bar in a bar chart filling up to its value, or a progress
              indicator. The word starts as an outline, and a solid layer rises
              from the bottom as its height grows from 0% to 100%. Hover over it
              on desktop, or tap it on your phone.
            </p>
            <TextSample effect={effect("fill")} />
            <p>
              Under the hood, it’s a toggle button. A click, a tap, Enter or
              Space flips <code>aria-pressed</code>, which decides whether it
              stays filled, so what you see matches what a screen reader
              announces. Hover is just a preview, wrapped in{" "}
              <code>@media (hover: hover)</code> so it only applies to devices
              with a real pointer. Without it, a tap on a phone can leave the
              hover style stuck on. Keyboard focus gets its own outline instead
              of filling the word. Here’s the markup and the bit of JavaScript
              that flips it.
            </p>
            <CodeBlock code={FILL_MARKUP} />
          </PostSubsection>

        </PostSection>

        <PostSection id="borders" title="Gradient borders">
          <p>
            Back to the box values for a trick I use all the time: a gradient
            border that still follows <code>border-radius</code>. It’s a nice
            way to dress up a card, and a fun way to level up a button.
          </p>

          <PostSubsection title="Static border">
            <p>
              The element gets two backgrounds. On top, a solid color clipped
              to the <code>padding-box</code>. Under it, a gradient that fills
              the whole <code>border-box</code>. The border itself is
              transparent, so the gradient shows through it around the edge.
            </p>
            <div className="ct-stage">
              <div className="ct-gradient-border type-label">Gradient border</div>
            </div>
            <CodeBlock code={GRADIENT_BORDER} highlight={["padding-box", "border-box"]} />
            <p>
              Notice the <code>padding-box</code> and <code>border-box</code>{" "}
              at the end of each layer. Instead of writing a separate{" "}
              <code>background-clip</code> line, you can put the box right
              after the layer it belongs to. The solid color stops at the
              padding, and the gradient reaches all the way under the border.
            </p>
            <Callout eyebrow="Good to know" tone="coral" className="my-6 max-w-none">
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
              <div className="ct-border-spin type-label">Round and round</div>
            </div>
            <CodeBlock code={BORDER_SPIN} highlight={["from var(--angle)", "--angle: 360deg"]} />
            <p>
              The gradient ends on the same color it starts with, so there’s no
              seam where the circle meets itself.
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
            them harder to read. With reduced motion turned on, every animation
            here stops on its own, the spinning border included, and the fill
            happens instantly.
          </p>
        </PostSection>

        <PostSection id="keep-going" title="Keep going">
          <p>
            Swap in your own patterns, colors and photos. If it works as a
            background, it can go inside your text, or around the edge of your
            next card. A few things to try:
          </p>
          <ul className="my-4 grid list-disc gap-2 pl-5 text-[length:var(--text-md)] leading-[var(--leading-relaxed)]">
            <li>
              Use the fill effect for a bar in a bar chart or a progress bar.
            </li>
            <li>
              Put a gradient border on a button, then try spinning it on hover.
            </li>
          </ul>
          <p>
            The text demos borrow from my gradient posts. If you want to go
            deeper on those, start with{" "}
            <TextLink href="/linear-gradient-101">Linear Gradient 101</TextLink>
            , then try the patterns in{" "}
            <TextLink href="/linear-gradient-patterns">Gradient of Possibilities</TextLink>
            .
          </p>
          <p>These are the references I lean on most:</p>
          <ul className="my-4 grid list-disc gap-2 pl-5 text-[length:var(--text-md)] leading-[var(--leading-relaxed)]">
            <li>
              <TextLink href="https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip">
                background-clip on MDN
              </TextLink>
              , with every value and browser support.
            </li>
            <li>
              <TextLink href="https://developer.mozilla.org/en-US/docs/Web/CSS/@property">
                @property on MDN
              </TextLink>
              , for animating custom properties like <code>--angle</code>.
            </li>
          </ul>
        </PostSection>
      </PostLayout>
    </main>
  );
}
