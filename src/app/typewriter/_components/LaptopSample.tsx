import { Laptop } from "../../(landing)/_components/css-items/laptop/Laptop";
import "./typewriter.css";

/** The laptop from the shelf on the home page, typing on a loop. */
export default function LaptopSample() {
  return (
    <div className="tw-stage">
      <Laptop cn="tw-laptop-container" />
    </div>
  );
}
