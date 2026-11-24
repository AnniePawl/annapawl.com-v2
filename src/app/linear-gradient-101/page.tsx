import type { Metadata } from "next";
import PostLayout, { PostSection } from "../../components/layout/PostLayout/PostLayout";
import HomeLogo from "../../components/ui/HomeLogo";
import TextLink from "../../components/ui/TextLink";
import BasicsCover from "./_components/BasicsCover";
import Demo from "./_components/Demo";
import GradientAnatomy from "./_components/GradientAnatomy";
import StopSlider from "./_components/StopSlider";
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
        readingTime="TODO min read"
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
          { id: "up-next", label: "Up next", tone: "blue-bold" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            The hardest-working function in my CSS toolbox is{" "}
            <code>linear-gradient()</code>. If you’ve checked out the
            knick-knacks on my <TextLink href="/">landing page</TextLink>,
            you’ve already seen it at work. It draws the page lines in my books,
            trims the edges of my shelves, stacks the jam between my cake
            layers, and so much more!
          </p>
          <p>
            At first glance it just blends one color into another. But tell it
            exactly where each color should start and stop, and that soft blend
            can snap into a crisp line. Repeat that line, and suddenly you’re
            drawing stripes.
          </p>
          <figure className="lg1-spool">
            <div className="lg1-spool-thread" aria-hidden="true" />
            <figcaption>The spool from my sewing machine, drawn with gradients.</figcaption>
          </figure>
          <p>
            Here, we’ll cover the building blocks: directions, color stops, hard
            stops, and a couple of ways to repeat them. Once you’ve got them
            down, hop over to{" "}
            <TextLink href="/linear-gradient-patterns">Gradient of Possibilities</TextLink>{" "}
            to see how far you can push it. Gingham, diamonds, checkerboards and
            more!
          </p>
        </PostSection>

        <PostSection id="anatomy" title="The anatomy">
          <p>
            Picture a straight line running across your element. That’s the
            gradient line. <code>linear-gradient()</code> places colors along
            it and blends between them, so every point on the line gets a color
            and the whole element fills in to match.
          </p>
          <p>
            One thing that trips everyone up at first: a gradient isn’t a
            color, it’s an image. That’s why it goes on{" "}
            <code>background</code> or <code>background-image</code>. Put it on{" "}
            <code>background-color</code> and nothing happens.
          </p>
          <GradientAnatomy />
          <p>
            Each color stop says where its color sits at full strength, and the
            browser blends across the gap between them. Try it! Drag the two
            stops toward each other and watch the blend shrink. What happens
            when they meet?
          </p>
          <StopSlider />
        </PostSection>

        <PostSection id="blend" title="Two colors">
          <p>
            The simplest gradient needs just two colors. Hand them to{" "}
            <code>linear-gradient</code> and the browser blends from one to the
            other, top to bottom.
          </p>
          <p>
            Top to bottom is the default, so you don’t need to say it.
          </p>
          <Demo basic={basic("blend")} />
        </PostSection>

        <PostSection id="direction" title="Direction and angles">
          <p>
            To point the blend somewhere else, add a direction first. Keywords
            read just like English: <code>to right</code>, <code>to top</code>,
            even corners like <code>to bottom left</code>.
          </p>
          <Demo basic={basic("direction")} />
          <p>
            For anything in between, use an angle. <code>0deg</code> points up,
            and angles turn clockwise from there, so <code>90deg</code> is the
            same as <code>to right</code> and <code>180deg</code> is the default
            top to bottom.
          </p>
          <p>
            One small surprise: <code>45deg</code> and <code>to top right</code>{" "}
            aren’t always the same. An angle keeps its exact tilt whatever the
            shape of the box. A corner keyword adjusts its angle to fit, so the
            blend always runs from one corner to the opposite one. On a square
            they match, and on a wide box they don’t.
          </p>
          <Demo basic={basic("angle")} />
          <p>
            Spotted on my shelf: the glass dome over the cake uses a{" "}
            <code>45deg</code> gradient that fades from <code>transparent</code>{" "}
            into a pale glass color, which gives it a little shine.
          </p>
        </PostSection>

        <PostSection id="stops" title="Color stops">
          <p>
            You’re not limited to two colors. Add as many as you like, and the
            browser spaces them out evenly.
          </p>
          <p>
            Each color can also take a position, called a color stop, that says
            exactly where it should be at full strength. Between stops, the
            colors blend. Here blue is solid until 25%, blends into sky at 50%,
            then into periwinkle at 75%.
          </p>
          <Demo basic={basic("stops")} />
        </PostSection>

        <PostSection id="hard-stops" title="Hard stops">
          <p>
            Here’s the trick that makes everything else in this post possible.
            If two color stops sit at the same spot, there’s no room left to
            blend, so you get a crisp line instead. That’s a hard stop.
          </p>
          <p>
            Blue runs up to 50% and sky starts at 50%, so they meet with nothing
            in between. Hard stops don’t have to sit in the middle, either. My
            shelves use <code>0 70%</code> for the wood and the last 30% for a
            thin colored edge.
          </p>
          <p>
            Spotted on my shelf: the teacup (and the plant pot) use a hard stop
            at 50% <code>to right</code>, with a darker left half and a lighter
            right half. It’s a cheap and cheerful way to fake light coming from
            one side.
          </p>
          <p>
            A handy shortcut: a stop position smaller than the one before it
            gets bumped up to match. So writing <code>0</code> really means
            “start right where the last color ended,” and you’ll see it all
            over my CSS.
          </p>
          <Demo basic={basic("hard-stop")} />
        </PostSection>

        <PostSection id="repeating" title="Repeating gradients">
          <p>
            Line up a few hard stops and you’ve got stripes. To keep them going
            across the whole element, swap in{" "}
            <code>repeating-linear-gradient</code>. It draws your stops once,
            then repeats them until it runs out of room.
          </p>
          <p>
            Periwinkle fills 0 to 12px, sky fills 12px to 24px, and then the
            whole thing starts over. The last stop (24px here) sets how long
            each repeat is.
          </p>
          <Demo basic={basic("repeating")} />
          <p>
            Spotted on my shelf: the page lines on my books are a repeating
            gradient with just two stops, page color then a thin line.
          </p>
        </PostSection>

        <PostSection id="size" title="Tiling with background-size">
          <p>
            There’s another way to repeat a gradient. Backgrounds tile by
            default, so if you shrink the gradient with{" "}
            <code>background-size</code>, the browser stamps copies of it across
            the element.
          </p>
          <p>
            This one is a single hard stop, half iris and half mint. At 40px
            wide it repeats into stripes.
          </p>
          <Demo basic={basic("size")} />
          <p>
            Spotted on my shelf: the thread on my spool is a tiny diagonal tile
            repeated with <code>background-size</code>. This is also the move
            that unlocks checkerboards, but that’s a story for the next post.
          </p>
        </PostSection>

        <PostSection id="up-next" title="Up next">
          <p>
            That’s the whole toolkit: two colors, a direction, color stops, hard
            stops and a couple of ways to repeat. It doesn’t sound like much,
            but stack a few gradients on top of each other and things get
            delightfully out of hand.
          </p>
          <p>
            Head over to{" "}
            <TextLink href="/linear-gradient-patterns">Gradient of Possibilities</TextLink>{" "}
            to turn these basics into gingham, checkerboards, diamonds and
            plaid.
          </p>
        </PostSection>
      </PostLayout>
    </main>
  );
}
