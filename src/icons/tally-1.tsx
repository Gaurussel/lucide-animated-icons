import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { draw } from "../helpers.ts";

export default createAnimatedIcon({
	name: "tally-1",
	render: (part) => <motion.path {...part(draw(0, 0.48))} d="M4 4v16" />,
});
