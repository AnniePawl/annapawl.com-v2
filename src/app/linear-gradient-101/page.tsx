import type { Metadata } from "next";
import PostLayout, { PostSection, PostSubsection } from "../../components/layout/PostLayout/PostLayout";
import HomeLogo from "../../components/ui/HomeLogo";
import Callout from "../../components/ui/Callout";
import TextLink from "../../components/ui/TextLink";
import BasicsCover from "./_components/BasicsCover";
import BookSample from "./_components/BookSample";
import Demo from "./_components/Demo";
import DemoPair from "./_components/DemoPair";
import DomeSample from "./_components/DomeSample";
import GradientAnatomy from "./_components/GradientAnatomy";
import StopSlider from "./_components/StopSlider";
import TeacupSample from "./_components/TeacupSample";
import { BASICS, basic } from "./_data/basics";

export const metadata: Metadata = {
  title: "Linear Gradient 101 — Anna Pawl",
};

export default function LinearGradient101() {
  return (
    <main>
      <PostLayout
        descriptionTitle="Creative coding"
        description="A closer look at my hardest-working CSS function. Getting comfortable with color stops, direction, and turning smooth blends into crisp stripes."
        shortDescription="Getting comfy with directions, color stops, and turning smooth blends into crisp stripes."
        eyebrow="Creative Coding"
        title="Linear Gradient 101"
        lede={
          <>
            A beginner’s guide to linear-gradient,{" "}
            <br className="lg1-desktop-break" />
            <span className="post-header-lede-muted">
              the CSS function that does a lot more than fade.
            </span>
          </>
        }
        publishedDate="Updated Nov 2026"
        readingTime="6 min read"
        postTags="CSS, Gradients, Basics"
        utilityStart={
          <HomeLogo
            colors={{
              northeast: "var(--sky-bold)",
              southeast: "var(--blue-bold)",
              southwest: "var(--blue-bold)",
              northwest: "var(--blue-bold)",
              hoverAccent: "var(--periwinkle-bold)",
            }}
            size="1.75rem"
          />
        }
        accent="var(--sky-bold)"
        next={{ href: "/linear-gradient-patterns", label: "Gradient of Possibilities" }}
        cover={<BasicsCover basics={BASICS.filter((b) => b.cover)} />}
        contents={[
          { id: "intro", label: "Intro", tone: "blue-bold" },
          { id: "anatomy", label: "The anatomy", tone: "sky-bold" },
          { id: "blend", label: "Two colors", tone: "periwinkle-bold" },
          { id: "direction", label: "Direction and angles", tone: "slate-bold" },
          { id: "stops", label: "Color stops", tone: "blue-bold" },
          { id: "hard-stops", label: "Hard stops", tone: "sky-bold" },
          { id: "repeating", label: "Repeating gradients", tone: "periwinkle-bold" },
          { id: "size", label: "Tiling with background-size", tone: "slate-bold" },
          { id: "keep-going", label: "Keep going", tone: "blue-bold" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            The hardest-working function in my CSS toolbox is{" "}
            <code>linear-gradient()</code>. If you’ve explored the
            knick-knacks on my <TextLink href="/">landing page</TextLink>,
            you’ve already seen it at work. It draws the mesh on the radio speakers, sandwiches jam between the cake layers, and lines the pages of the books. Throughout this post, I’ll pull in little examples from my CSS art so you can see each technique in practice.
          </p>
          <p>
            A gradient blends colors, but you get to decide where those blends happen. Bring two different color stops together, and the soft transition becomes a crisp edge. Repeat those edges, and suddenly you’re drawing stripes.
          </p>
          <figure className="lg1-spool">
            <div className="lg1-spool-thread" aria-hidden="true" />
            <figcaption>The spool from my sewing machine, drawn with gradients.</figcaption>
          </figure>
          <p>
            Here, we’ll cover the building blocks: directions, color stops, hard
            stops, and a couple of ways to repeat a gradient. Once you’ve got those down, head over to{" "}
            <TextLink href="/linear-gradient-patterns">Gradient of Possibilities</TextLink>{" "}
            to see how far you can push it. Gingham, diamonds, checkerboards and
            more!
          </p>
        </PostSection>

        <PostSection id="anatomy" title="The anatomy">
          <p>
            Picture a straight line running across your element. That’s the
            <b> gradient line</b>. <code>linear-gradient()</code> places colors along
            it, and the browser blends between them. Each color along the line stretches out perpendicular to it, filling the background.
          </p>
          <p>
            One detail worth knowing early on is that a gradient isn’t a
            color, it’s an <b>image</b>. That’s why it goes on{" "}
            <code>background</code> or <code>background-image</code>. If you put it on{" "}
            <code>background-color</code>, nothing happens. Here’s a gradient running from blue to sky, left to right, with the result underneath.
          </p>
          <GradientAnatomy />
          <PostSubsection title="Try it out">
            <p>
              Each color stop says where its color sits at full strength, and the
              browser blends across the gap between them. Drag the two stops
              toward each other and watch the blend shrink. What happens when
              they meet?
            </p>
            <StopSlider />
            <p>
              Once the first stop meets or passes the second, poof! The fade is
              gone. There’s no room left to blend, so you get a sharp edge
              instead. This is called a <b>hard stop</b>.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="blend" title="Two colors">
          <p>
            The simplest gradient needs just two colors. Pass them to{" "}
            <code>linear-gradient</code> and the browser blends from one to the
            other. It runs <b>top to bottom by default</b>, so there’s no need to specify a direction. We’ll try other directions next.
          </p>
          <Demo basic={basic("blend")} />
        </PostSection>

        <PostSection id="direction" title="Direction and angles">
          <p>
            To send the blend in another direction, put that direction before the colors. Keywords read like plain English, including <code>to right</code>, <code>to top</code>,
            even corners like <code>to bottom left</code>.
          </p>
          <Demo basic={basic("direction")} />
          <p>
            For more control, use an angle. <code>0deg</code> points up,
            and angles turn clockwise from there. That makes <code>90deg</code> the
            same as <code>to right</code> and <code>180deg</code> the default
            top to bottom.
          </p>
          <p>
            One small surprise: <code>45deg</code> and <code>to top right</code>{" "}
            aren’t always the same. They actaully only match on a square. An angle keeps its exact tilt whatever the
            shape of the box. A corner keyword adjusts its angle to fit, so the
            blend always runs from one corner to the opposite one. So on a square
            they match, but on a wide box they don’t.
          </p>
          <DemoPair left={basic("angle")} right={basic("corner")} />
          <Callout eyebrow="Spotted on my shelf" className="my-6 max-w-none">
            <p>
              The glass dome over the cake uses a{" "}
              <code>45deg</code> gradient that fades from <code>transparent</code>{" "}
              into a pale glass color, which gives it a little shine.
            </p>
            <DomeSample />
          </Callout>
        </PostSection>

        <PostSection id="stops" title="Color stops">
          <p>
            You’re not limited to two colors! Add as many as you like and the browser spaces
            them evenly unless you specify positions. Each color, together with
            its optional position, is a <b>color stop</b>. The browser blends
            between them. Here, blue stays solid through 20%, blends into sky at
            50%, then into slate at 80%.
          </p>
          <Demo basic={basic("stops")} />
        </PostSection>

        <PostSection id="hard-stops" title="Hard stops">
          <p>
            This is where things start to get interesting! Put two different
            color stops at the same position and there’s no room to blend. One
            color ends exactly where the next begins, leaving a crisp edge.
            That’s a <b>hard stop</b>. I use these <i>a lot</i> in my CSS art to
            draw separate bands of color inside a single element. It saves me
            from stacking up extra divs.
          </p>
          <p>
            In the example below, blue ends at 50% and sky starts at 50%, so
            they meet with nothing in between. This gives us two solid halves. A
            handy shortcut is to write <code>0</code> for sky’s position. A stop
            can’t come before the one ahead of it, so <code>0</code> really
            means “start right where the last color ended.”
          </p>
          <p>
            The split can happen anywhere. On my landing page, the shelves use{" "}
            <code>0 70%</code> for the wood, followed by a contrasting color at{" "}
            <code>0</code>. The browser bumps that stop to 70%, leaving the last
            30% for the shelf’s edge. You’ll spot this shortcut all over my CSS.
          </p>
          <Demo basic={basic("hard-stop")} />
          <Callout eyebrow="Spotted on my shelf" className="my-6 max-w-none">
            <p>
              The teacup I made uses a hard stop at 50% <code>to right</code>. A
              darker left half and a lighter right half gives it a little depth.
              Cheap and cheerful lighting!
            </p>
            <TeacupSample />
          </Callout>
        </PostSection>

        <PostSection id="repeating" title="Repeating gradients">
          <p>
            Line up a few hard stops and you’ve got stripes. To keep them going
            across the whole element, swap in{" "}
            <code>repeating-linear-gradient</code>. It draws your stops once,
            then repeats them until it runs out of room.
          </p>
          <p>
            Sky fills 0 to 12px, blue fills 12px to 24px, and then the
            whole thing starts over. The last stop (24px here) sets how long
            each repeat is.
          </p>
          <Demo basic={basic("repeating")} />
          <Callout eyebrow="Spotted on my shelf" className="my-6 max-w-none">
            <p>
              The page lines on my books are a repeating gradient with just two
              stops, page color then a thin line. Much less work than drawing
              every page!
            </p>
            <BookSample />
          </Callout>
        </PostSection>

        <PostSection id="size" title="Tiling with background-size">
          <p>
           There’s another way to repeat a gradient. Use <code>background-size</code> to make it smaller than the element, and it becomes a little tile. Backgrounds repeat by default, so the browser fills the remaining space with copies.
          </p>
          <p>
            This one is a single hard stop, half slate and half sky. At 40px
            wide it repeats into stripes.
          </p>
          <Demo basic={basic("size")} />
        </PostSection>

        <PostSection id="keep-going" title="Keep going">
          <p>
            That’s the whole toolkit: two colors, a direction, color stops, hard
            stops and a couple of ways to repeat. It doesn’t sound like much,
            but stack a few gradients on top of each other and things get
            delightfully out of hand.
          </p>
          <p>A few places to go from here:</p>
          <ul className="my-4 grid list-disc gap-2 pl-5 text-[length:var(--text-md)] leading-[var(--leading-relaxed)]">
            <li>
              <b>Make some patterns.</b> Head over to{" "}
              <TextLink href="/linear-gradient-patterns">Gradient of Possibilities</TextLink>{" "}
              to turn these basics into gingham, checkerboards, diamonds and
              plaid.
            </li>
            <li>
              <b>Meet the rest of the family.</b> <code>linear-gradient</code>{" "}
              has siblings! <code>radial-gradient</code> spreads color out from
              a point in circles or ovals, and <code>conic-gradient</code>{" "}
              sweeps color around a center like a pie chart. They use the same
              color stops and hard stops you just learned, and each has a{" "}
              <code>repeating-</code> version too.
            </li>
            <li>
              <b>Go gradient spotting.</b> Poke around the knick-knacks on my{" "}
              <TextLink href="/">landing page</TextLink> and see how many
              gradients you can spot. Fair warning, I’m a little heavy-handed
              with them.
            </li>
          </ul>
        </PostSection>
      </PostLayout>
    </main>
  );
}
