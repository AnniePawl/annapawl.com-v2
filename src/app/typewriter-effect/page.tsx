import type { Metadata } from "next";
import PostLayout, { PostSection, PostSubsection } from "../../components/layout/PostLayout/PostLayout";
import Callout from "../../components/ui/Callout";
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

const JS_BACKSPACE = `const typing = document.querySelector(".typing");
const messages = ["You look great", "Nice shoes", "Drink some water"];

let message = 0;
let length = 0;
let deleting = false;
let timer;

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

  timer = setTimeout(tick, wait);
}

function stop() {
  clearTimeout(timer);
}

tick();`;

const JS_CODE = `const typing = document.querySelector(".typing");
const text = "Access granted";

let length = 0;
let timer;

function tick() {
  length += 1;
  typing.textContent = text.slice(0, length);

  if (length < text.length) {
    timer = setTimeout(tick, 90); // next letter
  } else {
    length = 0;
    timer = setTimeout(tick, 1600); // hold, then start over
  }
}

function stop() {
  clearTimeout(timer);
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
        className="tw-page"
        descriptionTitle="Text animation"
        description="Three ways to make text type itself, one letter at a time: with steps() and a monospace font, with spans and delays, and with a little JavaScript."
        shortDescription="Three ways to make text type itself."
        eyebrow="Creative Coding"
        title="Typewriter Effect"
        lede={
          <TypeLede
            lines={[
              { text: "Hold on, I’m typing…" },
              { text: "Text that shows up one letter at a time.", muted: true, newLine: false },
            ]}
          />
        }
        publishedDate="Updated Nov 2026"
        readingTime="8 min read"
        postTags="CSS, JavaScript, Animation"
        utilityStart={
          <HomeLogo
            colors={{
              northeast: "var(--coral-bold)",
              southeast: "var(--lime-bold)",
              southwest: "var(--lime-bold)",
              northwest: "var(--lime-bold)",
              hoverAccent: "var(--lime-bold)",
            }}
            size="1.75rem"
          />
        }
        accent="var(--lime-bold)"
        next={{ href: "/linear-gradient-101", label: "Linear Gradient 101" }}
        contents={[
          { id: "intro", label: "Intro", tone: "coral-bold" },
          { id: "steps", label: "Using steps() and monospace", tone: "green-bold" },
          { id: "spans", label: "Using spans and delays", tone: "pink-bold" },
          { id: "javascript", label: "Using JavaScript", tone: "sky-bold" },
          { id: "cursor", label: "Blinking cursor", tone: "teal-bold" },
          { id: "backspace", label: "Type, pause, backspace", tone: "marigold-bold" },
          { id: "which", label: "Which one should you use?", tone: "iris-bold" },
          { id: "readable", label: "Keep it readable", tone: "red-bold" },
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
              to show it, then widen the box a little at a time. Start the box
              at <code>width: 0</code>. <code>overflow: hidden</code> hides
              anything that doesn’t fit, and <code>white-space: nowrap</code>{" "}
              keeps the text on one line, so instead of wrapping, the letters
              wait just out of sight. Then animate the <code>width</code> out to
              the length of the text. “Access granted” is 14 characters, spaces
              included, so the box grows to <code>14ch</code>.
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
              instead of wiped. The number in <code>steps()</code> should match
              the number of characters. Too few and letters show up in pairs.
              Too many and some steps stop halfway through a letter.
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
              later than the one before it. Nothing gets measured here, so none
              of the monospace math applies. Every letter shows up whole,
              whatever its width, which makes it perfect for any font. And since
              it’s still regular text, it wraps onto the next line like any
              other paragraph.
            </p>
            <SpansSample text="Any font works, and it wraps onto a new line when it runs out of room." />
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
          </PostSubsection>

          <PostSubsection title="The catch">
            <p>
              The catch is all those spans. Every letter needs its own, with its
              own number, so even one sentence turns into a long pile of markup,
              and longer text gets tedious fast. A few lines of code can split
              the text for you, and the lede at the top of this page is split up
              in React. But once the text gets longer, or needs to change, it’s
              just easier to let JavaScript handle the typing too. That’s the
              next approach.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="javascript" title="Using JavaScript">
          <p>
            Both CSS versions need to know the text ahead of time, and the
            spans version needs markup for every single letter. JavaScript
            needs neither. It takes whatever text is in a variable and adds it
            one letter at a time on a timer, so it can type anything: a single
            word, a full paragraph, or text you don’t know until the page loads,
            like a random quote or a reader’s name.
          </p>
          <p>
            Here’s the same “Access granted” from the <code>steps()</code>{" "}
            section, typed with JavaScript instead.
          </p>
          <TypewriterJS phrases={["Access granted"]} />
          <CodeBlock code={JS_CODE} />
          <Callout eyebrow="Good to know" tone="sky" className="my-6 max-w-none">
            The timer keeps going until you stop it. If the typing text ever
            gets removed, like when someone clicks over to another page, call{" "}
            <code>clearTimeout</code> so it doesn’t keep running in the
            background. That’s what <code>stop()</code> is for.
          </Callout>
          <p>
            No <code>ch</code> math, no step count, no spans. Change the text
            and it just works. And since the timing is all code, you can play
            with it. Hold longer, type faster, or add a little randomness to
            each wait so it feels more like a person typing.
          </p>
        </PostSection>

        <PostSection id="cursor" title="Blinking cursor">
          <p>
            A blinking cursor is what really sells the effect. It follows the
            last letter as the text types, then keeps blinking when the typing
            pauses, like it’s waiting for the next keystroke. Under the hood,
            the typing and the blinking are two separate animations, each with
            its own timing. Each version uses a slightly different trick to keep
            the cursor in the right spot.
          </p>
          <PostSubsection title="With steps()">
            <p>
              The box already grows as the text types, so its right border is
              always sitting right after the newest letter. Give it a{" "}
              <code>border-right</code> and make it blink. <code>step-end</code> makes the blink snap on and off instead of
              fading, like a real cursor.
            </p>
            <CodeBlock code={STEPS_CURSOR} />
          </PostSubsection>
          <PostSubsection title="With spans">
            <p>
              There’s no growing box here, so there’s nothing to put a border
              on. Instead, each letter wears the cursor for a moment, then hands
              it to the next one. I use a <code>box-shadow</code> instead of a border, because a
              shadow doesn’t take up space. A border would nudge the letters
              over every time it moved. The last letter keeps the cursor and
              blinks once typing is done.
            </p>
            <CodeBlock code={SPANS_CURSOR} />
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
            This is a fun way to level up the effect. Type the message, let it
            sit for a beat, then backspace it one letter at a time. That little
            pause makes it feel like a real person is typing, rereading what
            they wrote, and changing their mind.
          </p>
          <p>
            In the CSS versions, nothing actually gets deleted. The full text
            stays on the page, and we just hide the letters again from right to
            left. How we do that depends on how we revealed them in the first
            place. JavaScript is the exception. It really does remove each
            letter.
          </p>
          <PostSubsection title="With steps()">
            <p>
              The box can get narrower just as easily as it got wider, so the
              same width animation runs backward. The keyframes are the
              timeline. The text types until 40%, holds until 70%, then erases
              by 85%, a little faster than it typed, like a real backspace. Then
              it rests before starting over. <code>steps()</code> applies to
              each stretch between keyframes, so typing and erasing both move
              one letter at a time, and the hold stays perfectly still.
            </p>
            <BackspaceSample />
          </PostSubsection>
          <PostSubsection title="With spans">
            <p>
              It’s possible, but it takes more work. Each letter gets two
              animations. The first reveals it, and the second hides it again
              after a pause. <code>--count</code>, the total number of letters,
              staggers the hide delays in reverse, so the last letter to appear
              is the first to disappear. This version plays once. To loop it,
              every letter has to finish its reveal, pause, and backspace in time
              to start the next round together, and typing a new message adds
              another whole sequence to line up. It gets complicated fast.
            </p>
            <CodeBlock code={SPANS_BACKSPACE} />
          </PostSubsection>
          <PostSubsection title="With JavaScript">
            <p>
              This is where JavaScript shines. Backspacing is just removing a
              letter from the end, and typing a different message next is just
              the next item in a list. Every tick, it adds or removes one
              letter. When a message is finished, it holds it, then starts
              deleting, a little faster than it typed. When it’s empty, it moves
              on to the next message.
            </p>
            <TypewriterJS
              phrases={["You look great", "Nice shoes", "Drink some water"]}
              backspace
            />
            <CodeBlock code={JS_BACKSPACE} />
          </PostSubsection>
        </PostSection>

        <PostSection id="which" title="Which one should you use?">
          <ul className="tw-list">
            <li>
              <strong>
                <code>steps()</code>
              </strong>{" "}
              when you have a short, fixed line of monospace text. It’s the
              simplest version, and it’s what I used for the little laptop on my
              homepage.
            </li>
            <li>
              <strong>Spans</strong> when you want to use a regular font or let
              the text wrap. Each letter gets its own span, so there’s more
              markup, but CSS still handles all the timing.
            </li>
            <li>
              <strong>JavaScript</strong> when you don’t know the text ahead of
              time or want to cycle through a list of messages. Typing,
              pausing, backspacing, and starting the next message is just a few
              lines, with no separate set of delays to line up for each phrase.
            </li>
          </ul>
          <p>
            JavaScript is the most flexible, but it’s more to look after. The
            timer has to be stopped when you’re done with it, or it keeps
            running in the background. And nothing types until the script
            loads. Both CSS versions start the moment the page appears, and
            they still work if JavaScript doesn’t.
          </p>
        </PostSection>

        <PostSection id="readable" title="Keep it readable">
          <p>
            It’s fun to watch, but it shouldn’t get in the way of reading. For instructions, longer passages, or anything someone needs to act on, you should show the full text right away.
          </p>
          <p>
            Screen readers should get the whole message at once, not one
            letter at a time. Split letters can be read out one by one, so I
            hide the animated version with <code>aria-hidden</code> and put the
            full text next to it for screen readers only. Respect reduced motion. If someone has it turned on, skip the animation and show the text fully typed.
          </p>
        </PostSection>

      </PostLayout>
    </main>
  );
}
