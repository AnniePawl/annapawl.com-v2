import type { Metadata } from "next";
import type { ReactNode } from "react";
import PostLayout, { PostSection, PostSubsection } from "../../components/layout/PostLayout/PostLayout";
import Callout from "../../components/ui/Callout";
import CodeBlock from "../../components/ui/CodeBlock";
import HomeLogo from "../../components/ui/HomeLogo";
import TextLink from "../../components/ui/TextLink";
import PatternSteps from "./_components/PatternSteps";
import PatternCover from "./_components/PatternCover";
import ShelfSample from "./_components/ShelfSample";
import Swatch from "./_components/Swatch";
import { PATTERNS, PATTERN_SECTIONS, type Pattern } from "./_data/patterns";

export const metadata: Metadata = {
  title: "Linear Gradients — Anna Pawl",
};

/** How each pattern works. Sections render in SECTION_ORDER. */
const PATTERN_COPY: Record<string, ReactNode> = {
  "graph-paper": (
    <>
      <p>
        Graph paper is four layers of lines. Two of them draw a fine grid, one
        thin line across and one down, every 16px. The other two draw bolder
        lines every 80px on top.
      </p>
      <p>
        The trick is that <code>background-size</code> takes a list, one size
        per layer, in the same order as the gradients. So the fine grid and the
        bold grid tile at different scales, all on the same element.
      </p>
    </>
  ),
  argyle: (
    <>
      <p>
        Argyle builds on the diamonds we just made, adding thin blue lines that
        crisscross the pattern. The same four gradients form the diamonds, with
        two extra layers on top for the lines.
      </p>
      <p>
        Each line is a narrow band of blue between transparent areas, made with
        hard stops around <code>50%</code>. One gradient runs at{" "}
        <code>45deg</code>, the other at <code>-45deg</code>, so the lines cross
        through the center of each diamond.
      </p>
    </>
  ),
  bricks: (
    <>
      <p>
        This one takes a little sleight of hand. Each gradient draws a slanted
        wedge near the edge of its tile. Two wedges fit together along a
        diagonal to make one brick, and the ivory background shows through the
        gaps as mortar.
      </p>
      <p>
        Two more layers repeat the trick in a different position. Their
        offsets, <code>43.5px 46.5px</code> and <code>51px 9px</code>, line up
        the next row of bricks so the joins are staggered between rows.
      </p>
      <PatternSteps
        steps={[
          { key: "bricks-one", label: "One wedge" },
          { key: "bricks-two", label: "Two wedges, one brick" },
          { key: "bricks-four", label: "All four layers" },
        ]}
      />
      <p>
        In the steps the wedges are two greens so you can see where they meet.
        In the real pattern they’re the same green, so each brick looks solid.
        Tiny nudges, surprisingly convincing brickwork.
      </p>
    </>
  ),
  gingham: (
    <>
      <p>
        Two layers, one for the vertical stripes and one for the horizontal.
        Each is half pink and half <code>transparent</code>, and the pink itself
        is see-through too, thanks to <code>color-mix</code> at 50%.
      </p>
      <p>
        Where the stripes cross, the pink doubles up and gets darker. Where only
        one passes, you get a lighter pink, and where neither does, the cream
        base peeks through. Three shades out of one color, and that’s the
        whole gingham look. <code>background-size</code> turns it into a
        33px tile so it repeats.
      </p>
    </>
  ),
  plaid: (
    <>
      <p>
        Plaid is gingham’s fancier cousin. It’s four repeating gradients
        stacked over a soft pink base. Two of them draw wide, see-through blue bands
        (one vertical, one horizontal), and the other two draw thin lemon lines
        on top.
      </p>
      <p>
        Just like gingham, the spots where the translucent bands cross come out
        darker, which gives it that woven look. It looks complicated, but it’s
        really the same stripe written four times. The trick is giving every
        layer the same 60px repeat so everything lines up.
      </p>
    </>
  ),
  diamonds: (
    <>
      <p>
        More triangles, arranged a little differently. For the checkerboard, we
        shifted two matching layers so their triangles met to make squares.
        Here, we use four gradients to put a triangle in every corner of the
        tile.
      </p>
      <p>
        Each gradient is iris up to a hard stop at 25%, with the rest left{" "}
        <code>transparent</code>. The angles <code>45deg</code>,{" "}
        <code>135deg</code>, <code>225deg</code> and <code>315deg</code> start
        each one from a different corner, so our 50px tile gets one triangle
        in every corner.
      </p>
      <PatternSteps
        steps={[
          { key: "diamond-one", label: "One gradient" },
          { key: "diamond-four", label: "All four in one tile" },
          { key: "diamond-tiled", label: "Four tiles together" },
        ]}
      />
      <p>
        The pattern makes more sense once it repeats. Where four tiles meet,
        their corner triangles join into a diamond. The mint left in the middle
        of each tile makes another diamond. Two colors taking turns, with the
        tile edges quietly disappearing.
      </p>
    </>
  ),
  checkerboard: (
    <>
      <p>
        Okay, this is where things start to get a little tricky. The secret to
        a checkerboard is starting with triangles. It’s a bit fiddly, so the
        steps below show how they come together.
      </p>
      <p>
        First, we make a <code>45deg</code> gradient. Pink fills the first 25%,
        the middle stays <code>transparent</code>, and pink comes back at 75%.
        Inside each tile, that gives us two pink triangles in opposite corners.
      </p>
      <p>
        Next, we add the same gradient in blue and shift it{" "}
        <code>20px 20px</code>, so it moves 20px right and 20px down. That’s
        half of our 40px tile in each direction. The triangles from the two
        layers meet to form squares, and the transparent areas let the lime
        base show through.
      </p>
      <p>
        <b>
          The shift is always half of the <code>background-size</code>.
        </b>{" "}
        If you bump the tile up to 60px, the shift becomes{" "}
        <code>30px 30px</code>. If the numbers don’t match, the triangles miss
        each other and the squares never close.
      </p>
      <PatternSteps
        steps={[
          { key: "one", label: "Layer one" },
          { key: "two", label: "Layer two, shifted half a tile" },
          { key: "both", label: "Both together" },
        ]}
      />
      <p>
        In the real pattern both layers are teal, so the seams disappear. Two
        layers of triangles, one checkerboard.
      </p>
    </>
  ),
  zigzag: (
    <>
      <p>
        We’re using the same four corner triangles as the diamonds, but moving
        them around. The bottom two form a row of triangles pointing up. The
        top two form a row pointing down.
      </p>
      <p>
        At first, their tips line up, and it’s actually the diamonds pattern
        again. Shift the top pair <code>30px</code> to
        the left with <code>background-position: -30px 0</code>, and each tip
        sits between two tips in the other row. That’s half the width of our
        60px tile.
      </p>
      <PatternSteps
        steps={[
          { key: "zigzag-bottom", label: "Bottom pair" },
          { key: "zigzag-both", label: "Both pairs, no shift" },
          { key: "zigzag-shifted", label: "Top pair shifted 30px" },
        ]}
      />
      <p>
        The edges now join into a continuous zigzag. Same triangles, a little
        rearranging.
      </p>
    </>
  ),
  pyramids: (
    <>
      <p>
        Each tile holds four triangles in different shades of orange. Together,
        they look like the faces of a little pyramid.
      </p>
      <p>
        We build the shading from the bottom up. First, a <code>45deg</code>{" "}
        gradient with a hard stop at 50% splits the tile diagonally into two
        dark shades. A <code>135deg</code> gradient sits above it, covering half
        the tile in a brighter orange.
      </p>
      <p>
        The top face takes a little more arranging. Two gradients draw corner
        triangles at <code>45deg</code> and <code>315deg</code>. Shifting both{" "}
        <code>15px</code> left with <code>background-position: -15px 0</code>{" "}
        brings those triangles together into one lighter face.
      </p>
    </>
  ),
  cubes: (
    <>
      <p>
        This one takes a few more layers, but the idea is familiar. Gradients
        draw flat shapes, and a little shading makes them look
        three-dimensional.
      </p>
      <p>
        Two <code>60deg</code> gradients use hard stops at 25% and 75% to draw
        light blocks. Four more gradients at <code>30deg</code> and{" "}
        <code>150deg</code> sit on top and draw dark diamonds, which become the
        tops of the cubes and trim the blocks into light sides. The teal
        background shows through the gaps to make the third face.
      </p>
      <PatternSteps
        steps={[
          { key: "cubes-tops", label: "Light blocks" },
          { key: "cubes-sides", label: "Dark tops" },
          { key: "cubes-both", label: "Both together" },
        ]}
      />
      <p>
        To line everything up, half the layers shift <code>20px</code> right
        and <code>35px</code> down. That’s half our 40px by 70px tile in each
        direction, placing each cube between the two above it.
      </p>
      <p>
        The darker shade is made with <code>color-mix()</code> and saved in{" "}
        <code>--top</code>, so we can reuse it across all four dark layers.
        Three shades of teal, and your eyes do the rest.
      </p>
    </>
  ),
};

/** "Spotted on my shelf" asides for the patterns that show up on my landing page. */
const SHELF_SPOTS: Record<string, (tone: Pattern["tone"]) => ReactNode> = {
  plaid: (tone) => (
    <Callout eyebrow="Spotted on my shelf" tone={tone} className="my-6 max-w-none">
      <p>
        The fabric under my sewing machine needle is a wee plaid. See-through
        blue and lemon stripes run across on the top layer, and red stripes
        with transparent gaps run down underneath. Where they cross, the
        colors mix.
      </p>
      <ShelfSample item="fabric" label="The sewing machine fabric" />
    </Callout>
  ),
  checkerboard: (tone) => (
    <Callout eyebrow="Spotted on my shelf" tone={tone} className="my-6 max-w-none">
      <p>
        The checkered layers on my cake use this exact trick. Two{" "}
        <code>45deg</code> triangle gradients, the second shifted half a tile,
        with a tile size picked so exactly three tiles fit across the cake.
      </p>
      <ShelfSample item="cake" label="A cake layer" />
    </Callout>
  ),
};

export default function LinearGradient() {
  return (
    <main>
      <PostLayout
        descriptionTitle="Linear gradients"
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
        accent="var(--pink-bold)"
        next={{ href: "/rejected-vanity-plates", label: "Rejected Plates" }}
        cover={<PatternCover patterns={PATTERNS.filter((p) => p.cover)} />}
        contents={[
          { id: "intro", label: "Intro", tone: "green-bold" },
          { id: "layering", label: "Stack it", tone: "sky-bold" },
          ...PATTERN_SECTIONS.map((p) => ({ id: p.key, label: p.title, tone: p.tone })),
          { id: "keep-going", label: "Keep going", tone: "red-soft" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            Welcome to the fun part. This is where we start messing around with
            angles and layers to turn simple gradients into cool patterns. Every
            pattern in the grid above is a single div with a few gradients
            stacked in its background. No images, no SVGs, no extra divs.
          </p>
          <p>
            Each section below has the code plus a closer look at how the pieces
            fit together. They go from least to most challenging, so start at the
            top and work your way down. A few of them are a bit tricky, and I
            still come back here as a reference myself.
          </p>
          <p>
            And these are only a starting point. Half the fun is nudging an angle
            or a color stop just to see what happens. Sometimes you end up with
            something totally unexpected and weird, and that’s usually the good
            stuff.
          </p>
          <PostSubsection title="Quick refresher">
            <p>
              Three ideas do most of the heavy lifting. Every pattern here uses
              a <b>hard stop</b>, which puts two colors at the same position, so
              instead of a blend you get a crisp edge. Every pattern also{" "}
              <b>repeats</b>, either with <code>repeating-linear-gradient</code>{" "}
              or by shrinking it with <code>background-size</code> so it becomes
              its own little tile. And most of them lean on <b>angles</b>. Point a
              hard stop at <code>45deg</code> and you get a triangle, which is
              where the diamonds, zigzags and checkerboards come from. If any of
              these feel fuzzy, head back to{" "}
              <TextLink href="/linear-gradient-101">Linear Gradient 101</TextLink>{" "}
              where I covered the building blocks.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="layering" title="Stack it">
          <p>
            Layering gradients is the key to unlocking patterns. To stack
            gradients, separate each one with a comma. The first one listed sits
            on top, and the last one sits on the bottom. For patterns like
            gingham, part of the trick is leaving parts of a layer{" "}
            <code>transparent</code> so the layers underneath show through.
          </p>
          <p>
            A plain color at the end of the list works as the base. It sits
            underneath all the gradients and fills in any gaps they leave.
          </p>
          <p>
            Each layer can also get its own settings. Give{" "}
            <code>background-size</code> or <code>background-position</code> a
            list, and each value matches up with the layer in the same spot.
            That’s how you nudge one layer half a tile over without moving the
            others. Keep that one in your back pocket. The trickier patterns
            below lean on it.
          </p>
          <Callout eyebrow="Spotted on my shelf" tone="sky-bold" className="my-6 max-w-none">
            <p>
              The mesh on my radio speakers is made from two repeating
              gradients, one at <code>45deg</code> and the other at{" "}
              <code>-45deg</code>. Transparent gaps between the stripes let both
              layers show, so the lines cross to create that woven look.
            </p>
            <ShelfSample item="radio" label="The radio speakers" />
          </Callout>
        </PostSection>

        {PATTERN_SECTIONS.map((p) => (
          <PostSection key={p.key} id={p.key} title={p.title} tone={p.tone} className="gp-section">
            {PATTERN_COPY[p.key]}
            <Swatch pattern={p} />
            <CodeBlock code={p.css} />
            {SHELF_SPOTS[p.key]?.(p.tone)}
          </PostSection>
        ))}

        <PostSection id="keep-going" title="Keep going" tone="red-soft">
          <p>A few ways to keep playing:</p>
          <ul className="my-4 grid list-disc gap-2 pl-5 text-[length:var(--text-md)] leading-[var(--leading-relaxed)]">
            <li>
              <b>Remix the colors.</b> Every pattern here works in any palette.
              Swap the variables and see how different gingham feels in mint.
            </li>
            <li>
              <b>Mix and match.</b> Patterns are just layers, so you can stack
              stripes on top of plaid, or diamonds over a checkerboard.
            </li>
            <li>
              <b>Try the other gradients.</b> <code>radial-gradient</code> makes
              polka dots, and <code>conic-gradient</code> makes pinwheels and a
              much shorter checkerboard.
            </li>
          </ul>
        </PostSection>
      </PostLayout>
    </main>
  );
}
