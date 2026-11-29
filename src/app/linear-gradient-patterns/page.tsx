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
  title: "Gradient Patterns — Anna Pawl",
};

/** How each pattern works. Sections render in SECTION_ORDER. */
const PATTERN_COPY: Record<string, ReactNode> = {
  "graph-paper": (
    <>
      <p>
        Graph paper is four layers of lines. Two of them draw a fine grid, one
        thin line across and one down. The other two draw bolder lines on top.
      </p>
      <p>
        Each pair gets its own spacing, because <code>background-size</code>{" "}
        takes a comma-separated list, one size per layer, in the same order as
        the gradients. Here the thin lines repeat every 16px and the bold lines
        every 80px, so two grids at different scales share one element.
      </p>
      <p>
        Change the spacing however you like. Just keep the bold spacing a
        multiple of the fine spacing (80 is five times 16), so every bold line
        lands right on top of a thin one.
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
        Each brick starts as two slanted wedges. Two gradient layers draw them
        near the edges of a 90px tile, positioned so they meet along a
        diagonal, and the ivory background shows through the gaps as mortar.
        I’ve colored the wedges two greens in the steps below so you can see
        where they meet. In the finished pattern they’re the same green, so
        each brick looks solid.
      </p>
      <p>
        Fair warning, this one doesn’t have a neat formula. I picked a tile
        size for my bricks, then fine-tuned the first row by hand. The first
        layer sits at <code>0 3px</code> and the second at{" "}
        <code>6px 54px</code>. The small numbers leave gaps for the mortar, and
        the 54px lines the wedges up along the diagonal. I nudged them until
        they met.
      </p>
      <p>
        The second row is where the math is exact. Copy both layers and move
        them half a tile, 45px right and 45px down. That turns{" "}
        <code>0 3px</code> into <code>45px 48px</code>, and{" "}
        <code>6px 54px</code> into <code>51px 99px</code>.
      </p>
      <p>
        Because the tile repeats every 90px, 99px lands in the same place as
        9px, so we can write that last position as <code>51px 9px</code>. The
        joins now fall halfway along the bricks above, giving us that familiar
        brickwork pattern.
      </p>
      <PatternSteps
        steps={[
          { key: "bricks-one", label: "One wedge" },
          { key: "bricks-two", label: "Two wedges, one brick" },
          { key: "bricks-four", label: "All four layers" },
        ]}
      />
      <p>Tiny nudges, surprisingly convincing brickwork.</p>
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
        stacked over a base color. Two of them draw wide, see-through blue
        bands, one vertical and one horizontal, just like gingham. The other
        two draw thin lemon lines on top.
      </p>
      <p>
        Where the translucent blue bands cross, they come out darker, which
        gives it that woven look. It looks complicated, but it’s really just
        two stripes, each written twice, once across and once down. The trick
        is giving every layer the same repeat size, 60px here, so everything
        lines up. Any size works, as long as every layer matches.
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
      <Callout eyebrow="Why not just rotate a checkerboard?" tone="iris-bold" className="my-6 max-w-none">
        <p>
          If your first thought was “can’t I just rotate a checkerboard?”, same.
          But CSS can’t rotate a background on its own, only the whole element,
          so you end up with a tilted box instead of a box full of diamonds.
          Drawing the triangles directly keeps it to one element and a few
          gradients.
        </p>
        <div className="gp-shelf-sample">
          <div className="gp-rotate-sample-box" aria-hidden="true" />
          <span className="gp-shelf-label">A checkerboard with transform: rotate(45deg)</span>
        </div>
      </Callout>
    </>
  ),
  checkerboard: (
    <>
      <p>
        Okay, this is where things start to get a little tricky. The secret to
        a checkerboard is starting with triangles. It’s a bit fiddly, so the
        steps below show how they come together. I’ve colored the two layers
        pink and blue so you can tell them apart. In the finished pattern both
        are teal, so the seams disappear and each pair of triangles becomes one
        little square.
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
        Two layers of triangles, one checkerboard.
      </p>
    </>
  ),
  zigzag: (
    <>
      <p>
        Zigzag uses the same four corner triangles as the diamonds, just
        rearranged. When tiles sit side by side, the bottom corner triangles of
        two neighboring tiles meet at the edge and form one pointy tooth, facing up.
        That’s why each tooth is two colors, one half from each tile. The top
        corners do the same thing, making a row of teeth pointing down.
      </p>
      <p>
        Without a shift, the teeth meet tip to tip, and you’re right back to
        diamonds. Shift the top pair half a tile to the left with{" "}
        <code>background-position: -30px 0</code>, half of our 60px tile. Now
        each tooth pointing down drops into the gap between two pointing up,
        and their slanted edges line up into one continuous zigzag.
      </p>
      <PatternSteps
        steps={[
          { key: "zigzag-bottom", label: "Bottom pair" },
          { key: "zigzag-both", label: "Both pairs, no shift" },
          { key: "zigzag-shifted", label: "Top pair shifted 30px left" },
        ]}
      />
      <p>Same triangles, a little rearranging.</p>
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
        Cubes are the most challenging pattern in this collection because
        nothing about them is square... They bring in new angles, a tall tile,
        and six layers that only look like cubes once they overlap. The idea
        is still familiar, though. Gradients draw flat shapes, and a little
        shading makes them look 3D.
      </p>
      <p>
        Two <code>60deg</code> gradients use hard stops at 25% and 75% to draw
        light blocks. Four more gradients at <code>30deg</code> and{" "}
        <code>150deg</code> draw dark diamonds on top, and those become the
        tops of the cubes. Because the diamonds sit on top, they cover parts
        of the light blocks, and what’s left of the light shows up as
        the right side of each cube. The teal background shows through
        everywhere else to make the left side.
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
        So where do the odd numbers come from? The angles come from the way
        cubes are drawn in flat illustrations. Their edges sit 30 degrees off
        horizontal, which is where <code>30deg</code> and <code>150deg</code>{" "}
        come in. That slanted grid also needs a tile about 1.73 times as tall
        as it is wide. A perfect fit for 40px would be 69.3px, so 70px is close
        enough.
      </p>
      <p>
        The stops at 12% and 87.5% are a different story. Like the first row of
        bricks, they come from a classic recipe that was tuned by eye, not
        calculated. The tiny half-percent gaps between stops, like 12% to
        12.5%, soften the slanted edges a touch.
      </p>
      <p>
        So yeah, this one’s tricky. My advice? Copy the code
        below and fine-tune from there :)
      </p>
    </>
  ),
};

/** "Spotted on my shelf" asides for the patterns that show up on my landing page. */
const SHELF_SPOTS: Record<string, (tone: Pattern["tone"]) => ReactNode> = {
  plaid: (tone) => (
    <Callout eyebrow="Spotted on my shelf" tone={tone} className="my-6 max-w-none">
      <p>
        The fabric under my sewing machine needle is a little plaid swatch. See-through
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
        <code>45deg</code> triangle gradients, the second shifted half a tile.
        I adjusted the <code>background-size</code> until the checks fit evenly
        across the cake.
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
        readingTime="13 min read"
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
            stacked in its background. All drawn with CSS backgrounds on one element.
          </p>
          <p>
            Each section below has the code plus a closer look at how the pieces
            fit together. They go from least to most challenging, so start at the
            top and work your way down. A few of them are a bit tricky, and I
            still come back here as a reference myself.
          </p>
          <p>
            The snippets use my site’s color variables. Swap them for your own
            colors, or use values like <code>#008080</code> directly.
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
              its own little tile. And most of them lean on <b>angles</b>, which
              give us diagonal edges. In a square tile, a <code>45deg</code>{" "}
              gradient with the right hard stops can draw corner triangles.
              We’ll use those to build checkerboards, diamonds, and zigzags. If
              any of these feel fuzzy, head back to{" "}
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
            When using the <code>background</code> shorthand, you can add a
            solid color at the end of the list. It sits underneath all the
            gradients and shows through their transparent areas.
          </p>
          <p>
            Each layer can also get its own settings. Give{" "}
            <code>background-size</code> or <code>background-position</code> a
            comma-separated list, and each value matches up with the layer in the same spot.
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
          <p>
            I love inventing weird, random patterns by taking one of these
            classics and changing one thing at a time. Move a stop, shift a
            layer, or stretch the tile and see what happens. It’s also a really
            good way to figure out what’s doing what and how the puzzle pieces
            fit together.
          </p>
          <p>
            Every pattern here is just layers, so you can stack them too. Try
            the graph paper lines over the diamonds. Just drop the base color
            from the top pattern so the one underneath shows through.
          </p>
          <p>
            For another little rabbit hole, try <code>radial-gradient()</code>{" "}
            for polka dots or <code>conic-gradient()</code> for pinwheels. Plot
            twist! A conic gradient can draw the whole checkerboard in one line.
          </p>
          <p>
            And if any of this felt fuzzy, head back to{" "}
            <TextLink href="/linear-gradient-101">Linear Gradient 101</TextLink>{" "}
            for a refresher on the basics.
          </p>
        </PostSection>
      </PostLayout>
    </main>
  );
}
