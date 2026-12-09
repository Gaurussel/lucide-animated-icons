import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, ring } from "../helpers.ts";

const swim = pose(
	{ x: [0, -1.5, 1.8, 0], rotate: [0, 3.6, -7.2, 0] },
	{ duration: 0.75, times: [0, 0.15, 0.4, 1], ease: ["easeInOut", "easeIn", ring] },
);

export default createAnimatedIcon({
	name: "fish-symbol",
	render: (part) => <motion.path {...part(swim)} d="M2 16s9-15 20-4C11 23 2 8 2 8" style={pivot(14, 12)} />,
});
