import type { Metadata } from "next";
import PostLayout, { PostSection } from "../../components/layout/PostLayout/PostLayout";
import HomeLogo from "../../components/ui/HomeLogo";
import BackspaceSample from "./_components/BackspaceSample";
import LaptopSample from "./_components/LaptopSample";
import TypeLede from "./_components/TypeLede";
import TypewriterJS from "./_components/TypewriterJS";

export const metadata: Metadata = {
  title: "Typewriter Effect — Anna Pawl",
};

export default function Typewriter() {
  return (
    <main>
      <PostLayout
        descriptionTitle="Typewriter effect"
        description="Text that types itself out, one letter at a time. The trick behind the little laptop on my shelf."
        shortDescription="Text that types itself, one letter at a time."
        eyebrow="Creative Coding"
        title="Typewriter Effect"
        lede={
          <TypeLede
            lines={[
              { text: "Letters that show up one keystroke at a time." },
              { text: "The trick behind the little laptop on my shelf.", muted: true },
            ]}
          />
        }
        publishedDate="Draft"
        readingTime="TODO min read"
        postTags="CSS, Animation, Typography"
        utilityStart={
          <HomeLogo
            colors={{
              northeast: "var(--coral-bold)",
              southeast: "var(--coral-bold)",
              southwest: "var(--coral-bold)",
              northwest: "var(--coral-bold)",
              hoverAccent: "var(--coral-bold)",
            }}
            size="1.75rem"
          />
        }
        accent="var(--coral-bold)"
        contents={[
          { id: "intro", label: "Intro", tone: "coral-bold" },
          { id: "how-it-works", label: "How it works", tone: "sky-bold" },
          { id: "monospace", label: "Why monospace?", tone: "pink-bold" },
          { id: "cursor", label: "Blinking cursor", tone: "teal-bold" },
          { id: "backspace", label: "Type, pause, backspace", tone: "red-soft" },
          { id: "multiple-lines", label: "Multiple lines", tone: "iris-bold" },
          { id: "css-or-js", label: "CSS or JavaScript?", tone: "green-bold" },
          { id: "readable", label: "Keep it readable", tone: "marigold-bold" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            This little laptop sits on a shelf on my home page. Hover it and it
            types a message to you, one letter at a time, no JavaScript.
          </p>
          <LaptopSample />
          <p>
            TODO: what this post covers, and the one idea behind every version
            of the effect.
          </p>
        </PostSection>

        <PostSection id="how-it-works" title="How it works">
          <p>
            TODO: hide the overflow, animate <code>width</code> from 0 to the
            length of the text, and use <code>steps()</code> so it jumps one
            letter at a time instead of sliding.
          </p>
          <p>TODO: live demo + code block.</p>
        </PostSection>

        <PostSection id="monospace" title="Why monospace?">
          <p>
            TODO: one <code>ch</code> is one character wide in a monospace font,
            so the steps line up with the letters. Show the same effect in a
            regular font, with letters cut off halfway.
          </p>
        </PostSection>

        <PostSection id="cursor" title="Blinking cursor">
          <p>
            TODO: a blinking cursor from <code>border-right</code> and{" "}
            <code>step-end</code>, timed with the typing.
          </p>
        </PostSection>

        <PostSection id="backspace" title="Type, pause, backspace">
          <p>
            TODO: nothing actually gets deleted. The box just gets narrower
            again, so the same width animation can run backward.
          </p>
          <BackspaceSample />
          <p>
            TODO: walk the keyframes. Type to 40%, hold until 70%, then erase
            by 85%, faster than typing, like a real backspace. Then rest.
          </p>
          <p>
            TODO: <code>steps()</code> applies to each stretch between
            keyframes, so typing and erasing both go one letter at a time, and
            the hold stays still.
          </p>
          <p>
            TODO: where it breaks. Typing a different message after erasing
            means stacking every message and sliding them into view in sync.
            That’s where JavaScript comes in.
          </p>
        </PostSection>

        <PostSection id="multiple-lines" title="Multiple lines">
          <p>
            TODO: the width trick only works on one line. For several lines,
            type each one after the other with a delay.
          </p>
          <p>
            TODO: letter by letter for real sentences, like the lede at the top
            of this page. Any font, and it wraps.
          </p>
        </PostSection>

        <PostSection id="css-or-js" title="CSS or JavaScript?">
          <p>
            TODO: the same effect in a few lines of JavaScript. It types a
            message, holds it, backspaces, then moves on to the next one.
          </p>
          <TypewriterJS
            phrases={["You look great", "Nice shoes", "Drink some water"]}
          />
          <p>
            TODO: when CSS is enough. Short, fixed text that types once or
            loops. No JavaScript to load, and it works even if scripts don’t.
          </p>
          <p>
            TODO: when to reach for JavaScript. Text that changes, multiple
            messages, backspacing, typing in sync with something else, or
            pausing and speeding up like a real person.
          </p>
          <p>
            TODO: tradeoffs. JavaScript means code to ship and timers to clean
            up, and the text isn’t typed until the script runs. Both need the
            same care for screen readers and reduced motion.
          </p>
        </PostSection>

        <PostSection id="readable" title="Keep it readable">
          <p>
            TODO: screen readers get the full text right away. With reduced
            motion on, show the text fully typed.
          </p>
        </PostSection>

      </PostLayout>
    </main>
  );
}
