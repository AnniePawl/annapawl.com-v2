import type { Metadata } from "next";
import type { ReactNode } from "react";
import PostLayout, { PostSection, PostSubsection } from "../../components/layout/PostLayout/PostLayout";
import Callout from "../../components/ui/Callout";
import CodeBlock from "../../components/ui/CodeBlock";
import HomeLogo from "../../components/ui/HomeLogo";
import TextLink from "../../components/ui/TextLink";
import PatternCover from "./_components/PatternCover";
import ShelfSample from "./_components/ShelfSample";
import Swatch from "./_components/Swatch";
import { PATTERNS } from "./_data/patterns";

export const metadata: Metadata = {
  title: "Linear Gradients — Anna Pawl",
};

/** How each pattern works, in the same order as PATTERNS (least to most challenging). */
const PATTERN_COPY: Record<string, ReactNode> = {
  gingham: (
    <>
      <p>
        Two layers, one for the vertical stripes and one for the horizontal.
        Each is half red and half <code>transparent</code>, and the red itself
        is see-through too, thanks to <code>color-mix</code> at 50%.
      </p>
      <p>
        Where the stripes cross, the red doubles up and gets darker. Where only
        one passes, you get a lighter pink, and where neither does, the cream
        base peeks through. Three shades out of one color, and that’s the
        whole gingham look. <code>background-size</code> turns it into a
        32px tile so it repeats.
      </p>
    </>
  ),
  plaid: (
    <>
      <p>
        Plaid is gingham’s fancier cousin. It’s four repeating gradients
        stacked over a blue base. Two of them draw wide, see-through red bands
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
        This is where things get a little sneaky. A gradient that stops at 25%
        only fills the corner it starts from, which makes a wee right triangle.
        Point four of them in four directions (<code>45deg</code>,{" "}
        <code>135deg</code>, <code>225deg</code> and <code>315deg</code>) and
        every 40px tile gets a triangle tucked into each corner.
      </p>
      <p>
        On its own, one tile just looks like a square with its corners clipped.
        But once the tiles repeat, four corners from four neighboring tiles
        meet and join into a full diamond. The mint left in the middle of each
        tile is a diamond too, so you get two sets for the price of one.
      </p>
    </>
  ),
  checkerboard: (
    <>
      <p>
        A checkerboard is the classic CSS gradient puzzle. Each layer is one{" "}
        <code>45deg</code> gradient with two hard stops, teal up to 25%,
        transparent through 75%, then teal again. That drops a triangle into
        the bottom left and top right corners of every tile.
      </p>
      <p>
        Triangles alone don’t make squares, so we add the exact same gradient a
        second time and shift it half a tile over with{" "}
        <code>20px 20px</code>. Each triangle in the shifted copy lands right
        next to one from the first copy, and together the pairs close up into
        squares. Two layers of triangles, one board of checkers.
      </p>
    </>
  ),
  zigzag: (
    <>
      <p>
        The final boss! Zigzag uses the same four corner triangles as the
        diamonds, split into two pairs. The two along the bottom of each tile
        meet their neighbors and make a row of upward teeth. The two along the
        top make downward teeth.
      </p>
      <p>
        Left alone, the teeth would line up point to point. So the top pair gets
        shifted half a tile to the left with <code>-20px 0</code>, and now each
        tooth tucks into the gap between two others. That’s what turns two rows
        of triangles into one continuous zigzag.
      </p>
    </>
  ),
};

/** "Spotted on my shelf" asides for the patterns that show up on my landing page. */
const SHELF_SPOTS: Record<string, ReactNode> = {
  plaid: (
    <Callout eyebrow="Spotted on my shelf" className="my-6 max-w-none">
      <p>
        The fabric under my sewing machine needle is a wee plaid. Blue and
        lemon stripes run across on the bottom layer, and see-through pink
        stripes with transparent gaps run down on top. Where they cross, the
        colors mix.
      </p>
      <ShelfSample item="fabric" label="The sewing machine fabric" />
    </Callout>
  ),
  checkerboard: (
    <Callout eyebrow="Spotted on my shelf" className="my-6 max-w-none">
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
        accent="var(--lime-bold)"
        next={{ href: "/rejected-vanity-plates", label: "Rejected Plates" }}
        cover={<PatternCover patterns={PATTERNS.filter((p) => p.cover)} />}
        contents={[
          { id: "intro", label: "Intro", tone: "lime-bold" },
          { id: "layering", label: "Stack it", tone: "sky-bold" },
          ...PATTERNS.map((p) => ({ id: p.key, label: p.title, tone: p.tone })),
          { id: "clip-to-text", label: "Clip it to text", tone: "plum-bold" },
          { id: "keep-going", label: "Keep going", tone: "emerald-bold" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>
            Welcome to the fun part. This is where we stack gradients and turn
            them into real patterns. Believe it or not, every pattern in the grid above is a
            single div with a few linear gradients in its background. No images,
            no SVGs, no extra divs.
          </p>
          <p>
            Each section below has the code for your reference and a closer look
            at how the pieces fit together. They go from least to most
            challenging, so start at the top and work your way down.
          </p>
          <PostSubsection title="Quick refresher">
            <p>
              Two ideas do most of the heavy lifting. A <b>hard stop</b> puts two
              colors at the same position, so instead of a blend you get a crisp
              edge. And a gradient can <b>repeat</b>, either with{" "}
              <code>repeating-linear-gradient</code> or by shrinking it with{" "}
              <code>background-size</code> so it tiles. If either of these feels
              fuzzy, head back to{" "}
              <TextLink href="/linear-gradient-101">Linear Gradient 101</TextLink>{" "}
              where I covered the building blocks.
            </p>
          </PostSubsection>
        </PostSection>

        <PostSection id="layering" title="Stack it">
          <p>
            Here’s the part that unlocks patterns. We’ll layer gradients,
            stacking backgrounds with commas between them. The first one listed
            sits on top. Leave parts <code>transparent</code>, and the layers
            underneath show through.
          </p>
          <p>
            A plain color at the end of the list works as the base.{" "}
            <code>background-size</code> sets the tile for every layer, and{" "}
            <code>background-position</code> lets you nudge one layer without
            moving the others. Keep that last one in your back pocket. The
            trickier patterns below lean on it.
          </p>
          <Callout eyebrow="Spotted on my shelf" className="my-6 max-w-none">
            <p>
              The speaker mesh on my radio is two repeating gradients stacked
              at <code>45deg</code> and <code>-45deg</code>. The top one is
              mostly transparent, so the bottom layer shows through and the two
              sets of lines cross into a little woven grille.
            </p>
            <ShelfSample item="radio" label="The radio speaker" />
          </Callout>
        </PostSection>

        {PATTERNS.map((p) => (
          <PostSection key={p.key} id={p.key} title={p.title} tone={p.tone} className="gp-section">
            <Swatch pattern={p} />
            {PATTERN_COPY[p.key]}
            <CodeBlock code={p.css} />
            {SHELF_SPOTS[p.key]}
          </PostSection>
        ))}

        <PostSection id="clip-to-text" title="Clip it to text">
          <p>
            Patterns don’t have to stay in the background. Give some text{" "}
            <code>background-clip: text</code> and a transparent color, and the
            pattern only shows through the letters. Suddenly your headline is
            wearing gingham.
          </p>
        </PostSection>

        <PostSection id="keep-going" title="Keep going">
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
