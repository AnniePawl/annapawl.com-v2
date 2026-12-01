import type { Metadata } from "next";
import PostLayout, { PostSection, PostSubsection } from "../../components/layout/PostLayout/PostLayout";
import CodeBlock from "../../components/ui/CodeBlock";
import HomeLogo from "../../components/ui/HomeLogo";
import GlideCompare from "./_components/GlideCompare";
import SpansSample from "./_components/SpansSample";
import MonoCompare from "./_components/MonoCompare";
import StepsSample from "./_components/StepsSample";
import BackspaceSample from "./_components/BackspaceSample";
import LaptopSample from "./_components/LaptopSample";
import TypeLede from "./_components/TypeLede";
import TypewriterJS from "./_components/TypewriterJS";

export const metadata: Metadata = {
  title: "Typewriter Effect — Anna Pawl",
};

const SPANS_HTML = `<p class="typing">
  <span style="--i: 0">H</span>
  <span style="--i: 1">e</span>
  <span style="--i: 2">l</span>
  <span style="--i: 3">l</span>
  <span style="--i: 4">o</span>
</p>`;

const SPANS_CSS = `.typing span {
  opacity: 0;
  animation: show 1ms calc(var(--i) * 50ms) forwards;
}

@keyframes show {
  to { opacity: 1; }
}`;

const JS_CODE = `const typing = document.querySelector(".typing");
const messages = ["You look great", "Nice shoes", "Drink some water"];

let message = 0;
let length = 0;
let deleting = false;

function tick() {
  const text = messages[message];
  length += deleting ? -1 : 1;
  typing.textContent = text.slice(0, length);

  let wait = deleting ? 45 : 90; // backspace faster than typing

  if (!deleting && length === text.length) {
    deleting = true;
    wait = 1400; // hold the finished message
  } else if (deleting && length === 0) {
    deleting = false;
    message = (message + 1) % messages.length; // on to the next one
  }

  setTimeout(tick, wait);
}

tick();`;

const STEPS_CURSOR = `.typing {
  border-right: 2px solid;
  animation:
    type 4s steps(14) infinite,
    blink 1s step-end infinite;
}

@keyframes blink {
  50% { border-color: transparent; }
}`;

const SPANS_CURSOR = `.typing span {
  opacity: 0;
  animation:
    show 1ms calc(var(--i) * 50ms) forwards,
    cursor 50ms steps(1) calc(var(--i) * 50ms);
}

/* Each letter wears the cursor for one step, then hands it off. */
@keyframes cursor {
  from { box-shadow: 2px 0 0 currentColor; }
}`;

const JS_CURSOR = `<p>
  <span class="typing"></span><span class="cursor"></span>
</p>

.cursor {
  display: inline-block;
  width: 0.55ch;
  height: 1.1em;
  background: currentColor;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}`;

const SPANS_BACKSPACE = `.typing span {
  opacity: 0;
  animation:
    show 1ms calc(var(--i) * 50ms) forwards,
    hide 1ms calc(3s + (var(--count) - var(--i)) * 30ms) forwards;
}

@keyframes hide {
  to { opacity: 0; }
}`;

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
              northeast: "var(--lime-bold)",
              southeast: "var(--lime-bold)",
              southwest: "var(--lime-bold)",
              northwest: "var(--lime-bold)",
              hoverAccent: "var(--lime-bold)",
            }}
            size="1.75rem"
          />
        }
        accent="var(--lime-bold)"
        contents={[
          { id: "intro", label: "Intro", tone: "coral-bold" },
          { id: "steps", label: "Using steps() and monospace", tone: "sky-bold" },
          { id: "spans", label: "Using spans and delays", tone: "pink-bold" },
          { id: "javascript", label: "Using JavaScript", tone: "green-bold" },
          { id: "cursor", label: "Blinking cursor", tone: "teal-bold" },
          { id: "backspace", label: "Type, pause, backspace", tone: "red-soft" },
          { id: "which", label: "Which one should you use?", tone: "iris-bold" },
          { id: "readable", label: "Keep it readable", tone: "marigold-bold" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            I love this little effect. It has that old typewriter feel, and
            reminds me of crime shows where a hacker types furiously into a
            terminal and says “I’m in.” I keep finding fun places to use it.
          </p>
          <p>
            In this post we’ll build it three ways: with <code>steps()</code>{" "}
            and a monospace font, with spans and delays for any font, and with
            JavaScript to cycle through different messages. Then we’ll add a
            blinking cursor and a backspace effect, and figure out which
            approach fits what you’re making.
          </p>
          <LaptopSample />
        </PostSection>

        <PostSection id="steps" title="Using steps() and monospace">
          <p>
            This is the approach my laptop uses, and the simplest of the three.
            It’s pure CSS on a single element, with no extra markup. The catch
            is that it only works on one line of monospace text, and once you
            see how it works, you’ll see why.
          </p>
          <PostSubsection title="How it works">
            <p>
              The trick is to put the whole message in a box that’s too narrow
              to show it, then widen the box a little at a time.
            </p>
            <p>
              Start the box at <code>width: 0</code>.{" "}
              <code>overflow: hidden</code> hides anything that doesn’t fit,
              and <code>white-space: nowrap</code> keeps the text on one line.
              So instead of wrapping, the letters wait just out of sight.
            </p>
            <p>
              Then animate the <code>width</code> out to the length of the text.
              “Access granted” is 14 characters, spaces included, so the box
              grows to <code>14ch</code>.
            </p>
            <StepsSample />
            <p>
              The cursor is one <code>border-right</code> line, so it’s already
              in there. We’ll dig into cursors later on.
            </p>
          </PostSubsection>

          <PostSubsection title="Why steps()?">
            <p>
              On its own, a width animation glides, uncovering a sliver of a
              letter at a time. <code>steps(14)</code> breaks it into 14 equal
              jumps instead, one per character. That’s what makes it look typed
              instead of wiped.
            </p>
              <p>
              The number in <code>steps()</code> should match the number of
              characters. Too few and letters show up in pairs. Too many and
              some steps stop halfway through a letter.
            </p>
            <GlideCompare />
          </PostSubsection>

          <PostSubsection title="Why monospace?">
            <p>
              Monospace has that classic typewriter feel, and it’s the font we see
              when we type in a terminal, which made it perfect for my CSS laptop animation.
              But the real reason I reach for it here is simpler. In a monospace
              font, a skinny <code>i</code> takes up exactly as much space as a
              wide <code>W</code>.
            </p>
            <p>
              In CSS, <code>1ch</code> is the width of the digit <code>0</code>.
              In a monospace font, every character is that same width, spaces
              included. So if we reveal a five-letter word over <code>5ch</code>{" "}
              in five steps, each step uncovers exactly one letter.
            </p>
            <p>
              Swap in a regular font and the steps are still equal, but the
              letters aren’t. One step might cut a <code>W</code> in half, while
              the next shows an <code>i</code> and a sliver of the letter after
              it. So monospace is what makes <code>steps()</code> line up with the
              letters.
            </p>
            <MonoCompare />
            <p>
              But if you want to use another font, there <em>is</em>{" "}
              another way. Wrap each letter in its own span and reveal them one by
              one on a delay. That’s how the lede at the top of this page types
              itself out, and we’ll cover that method in the next section.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="spans" title="Using spans and delays">
          <PostSubsection title="How it works">
            <p>
              Instead of uncovering a box, this approach gives every letter its
              own span. They all start hidden, and each one appears a little
              later than the one before it.
            </p>
            <SpansSample text="Any font, any length, and it wraps onto a new line when it runs out of room." />
            <p>
              Each span gets a number, <code>--i</code>, for its place in the
              line. The delay is that number times 50ms, so the first letter
              shows up right away, the second at 50ms, the third at 100ms, and
              so on.
            </p>
            <CodeBlock code={SPANS_HTML} />
            <CodeBlock code={SPANS_CSS} />
            <p>
              The animation itself barely lasts a millisecond. All the timing
              lives in the delay, and <code>forwards</code> keeps each letter
              visible once it appears.
            </p>
            <p>
              Writing out every span by hand gets old fast. In practice, a few
              lines of code can split the text for you. The lede at the top of
              this page is split up in React.
            </p>
          </PostSubsection>

          <PostSubsection title="Any font, any length">
            <p>
              Nothing gets measured here, so none of the monospace math
              applies. Every letter shows up whole, whatever its width, and
              the text wraps like any other paragraph.
            </p>
            <p>
              Multiple lines come free, too. Keep counting up the delay from
              one line to the next, and the second line starts right where the
              first one finished.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="javascript" title="Using JavaScript">
          <p>
            Both CSS versions need to know the text ahead of time. JavaScript
            doesn’t. It adds one letter at a time on a timer, so it can type
            anything, even text that changes while the page is open.
          </p>
          <TypewriterJS
            phrases={["You look great", "Nice shoes", "Drink some water"]}
          />
          <p>
            Every tick, it adds or removes one letter and waits a moment
            before the next one. When a message is finished, it holds it, then
            starts deleting. When it’s empty, it moves on to the next message.
          </p>
          <CodeBlock code={JS_CODE} />
          <p>
            Since the timing is all code, you can play with it. Backspace
            faster than you type, hold longer on some messages, or add a little
            randomness to each wait so it feels more like a person typing.
          </p>
        </PostSection>

        <PostSection id="cursor" title="Blinking cursor">
          <p>
            A blinking cursor is what really sells the effect. Every version can
            have one, but each builds it a little differently.
          </p>
          <PostSubsection title="With steps()">
            <p>
              The box already grows as the text types, so its right border is
              always sitting right after the newest letter. Give it a{" "}
              <code>border-right</code> and make it blink.
            </p>
            <CodeBlock code={STEPS_CURSOR} />
            <p>
              <code>step-end</code> makes the blink snap on and off instead of
              fading, like a real cursor.
            </p>
          </PostSubsection>
          <PostSubsection title="With spans">
            <p>
              There’s no growing box here, so there’s nothing to put a border
              on. Instead, each letter wears the cursor for a moment, then hands
              it to the next one.
            </p>
            <CodeBlock code={SPANS_CURSOR} />
            <p>
              I use a <code>box-shadow</code> instead of a border, because a
              shadow doesn’t take up space. A border would nudge the letters
              over every time it moved. The last letter keeps the cursor and
              blinks once typing is done.
            </p>
          </PostSubsection>
          <PostSubsection title="With JavaScript">
            <p>
              The easiest of the three. The cursor is its own element, right
              after the text. As the text grows and shrinks, the cursor just
              follows along.
            </p>
            <CodeBlock code={JS_CURSOR} />
          </PostSubsection>
        </PostSection>

        <PostSection id="backspace" title="Type, pause, backspace">
          <p>
            Nothing actually gets deleted in any of these. The text just gets
            hidden again. How easy that is depends on the method.
          </p>
          <PostSubsection title="With steps()">
            <p>
              The box can get narrower just as easily as it got wider, so the
              same width animation runs backward.
            </p>
            <BackspaceSample />
            <p>
              The keyframes are the timeline. The text types until 40%, holds
              until 70%, then erases by 85%, a little faster than it typed, like
              a real backspace. Then it rests before starting over.
            </p>
            <p>
              <code>steps()</code> applies to each stretch between keyframes, so
              typing and erasing both move one letter at a time, and the hold
              stays perfectly still.
            </p>
          </PostSubsection>
          <PostSubsection title="With spans">
            <p>
              It’s possible, by hiding the letters again in reverse order. Each
              letter gets a second animation that hides it, and the last letter
              goes first. <code>--count</code> is the total number of letters.
            </p>
            <CodeBlock code={SPANS_BACKSPACE} />
            <p>
              It works, but it only plays once, and looping it or typing a new
              message afterward gets complicated fast.
            </p>
          </PostSubsection>
          <PostSubsection title="With JavaScript">
            <p>
              This is where JavaScript shines. Backspacing is just removing a
              letter from the end, and typing a different message next is just
              the next item in a list, like the demo above.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="which" title="Which one should you use?">
          <p>
            Reach for <code>steps()</code> when the text is short, fits on one
            line, and can be monospace. It’s the least code, like my laptop.
          </p>
          <p>
            Reach for spans when you want your own font, or text long enough to
            wrap. It’s a little more markup, but it’s still all CSS.
          </p>
          <p>
            Reach for JavaScript when the text changes, when you want several
            messages, or when you want it to backspace and type something new.
          </p>
          <p>
            JavaScript is the most flexible, but it means more code to ship and
            a timer to clean up, and nothing types until the script runs. The
            CSS versions still work if scripts don’t.
          </p>
        </PostSection>

        <PostSection id="readable" title="Keep it readable">
          <p>
            It’s fun to watch, but it shouldn’t get in the way of reading.
          </p>
          <p>
            Screen readers should get the whole message at once, not one
            letter at a time. Split letters can be read out one by one, so I
            hide the animated version with <code>aria-hidden</code> and put the
            full text next to it for screen readers only.
          </p>
          <p>
            Respect reduced motion. If someone has it turned on, skip the
            animation and show the text fully typed.
          </p>
          <p>
            And don’t make people wait for anything important. Typing is great
            for a playful line or a short message. For instructions or longer
            text, just show it.
          </p>
        </PostSection>

      </PostLayout>
    </main>
  );
}
