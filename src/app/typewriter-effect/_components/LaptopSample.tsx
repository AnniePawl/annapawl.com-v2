import { Laptop } from "../../(landing)/_components/css-items/laptop/Laptop";
import "./typewriter.css";

/** The laptop from the shelf on the home page, typing on a loop. */
export default function LaptopSample() {
  return (
    <figure className="tw-laptop-figure">
      <Laptop cn="tw-laptop-container" />
      <figcaption>
        The laptop from my home page shelf, typing in pure CSS.
      </figcaption>
    </figure>
  );
}
