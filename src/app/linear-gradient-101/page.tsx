import type { Metadata } from "next";
import PostLayout, { PostSection } from "../../components/layout/PostLayout/PostLayout";
import HomeLogo from "../../components/ui/HomeLogo";
import BasicsCover from "./_components/BasicsCover";
import Demo from "./_components/Demo";
import { BASICS, basic } from "./_data/basics";

export const metadata: Metadata = {
  title: "Linear Gradient 101 — Anna Pawl",
};

export default function LinearGradient101() {
  return (
    <main>
      <PostLayout
        descriptionTitle="Creative coding"
        description="TODO description."
        shortDescription="TODO short description."
        eyebrow="Creative Coding"
        title="Linear Gradient 101"
        lede={
          <>
            TODO lede.
            <br />
            <span className="post-header-lede-muted">TODO muted line.</span>
          </>
        }
        publishedDate="Updated Nov 2026"
        readingTime="TODO min read"
        postTags="CSS, Gradients, Basics"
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
        next={{ href: "/linear-gradient-patterns", label: "Gradient of Possibilities" }}
        cover={<BasicsCover basics={BASICS.filter((b) => b.cover)} />}
        contents={[
          { id: "intro", label: "Intro", tone: "pink-bold" },
          { id: "blend", label: "Two colors", tone: "iris-bold" },
          { id: "direction", label: "Direction and angles", tone: "pink-bold" },
          { id: "stops", label: "Color stops", tone: "iris-bold" },
          { id: "hard-stops", label: "Hard stops", tone: "pink-bold" },
          { id: "repeating", label: "Repeating gradients", tone: "iris-bold" },
          { id: "size", label: "Tiling with background-size", tone: "pink-bold" },
          { id: "up-next", label: "Up next", tone: "iris-bold" },
        ]}
      >
        <PostSection id="intro" title="Intro">
          <p>Welcome to the world of <code>linear-gradient</code></p>
        </PostSection>

        <PostSection id="blend" title="Two colors">
          <p>TODO: the simplest gradient, top to bottom by default.</p>
          <Demo basic={basic("blend")} />
        </PostSection>

        <PostSection id="direction" title="Direction and angles">
          <p>TODO: keywords like to right, then angles like 45deg.</p>
          <Demo basic={basic("direction")} />
          <Demo basic={basic("angle")} />
        </PostSection>

        <PostSection id="stops" title="Color stops">
          <p>TODO: more colors, and choosing where each one sits.</p>
          <Demo basic={basic("stops")} />
        </PostSection>

        <PostSection id="hard-stops" title="Hard stops">
          <p>TODO: two stops at the same spot turn a blend into a sharp line.</p>
          <Demo basic={basic("hard-stop")} />
        </PostSection>

        <PostSection id="repeating" title="Repeating gradients">
          <p>TODO: repeating-linear-gradient for easy stripes.</p>
          <Demo basic={basic("repeating")} />
        </PostSection>

        <PostSection id="size" title="Tiling with background-size">
          <p>TODO: a small gradient becomes a repeating tile.</p>
          <Demo basic={basic("size")} />
        </PostSection>

        <PostSection id="up-next" title="Up next">
          <p>TODO: link to Gradient of Possibilities, where it all turns into patterns.</p>
        </PostSection>
      </PostLayout>
    </main>
  );
}
