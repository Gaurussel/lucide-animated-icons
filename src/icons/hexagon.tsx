import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const roll = pose(
	{ x: [0, -2.4, 0], rotate: [0, -12, 0] },
	{ duration: 0.72, times: [0, 0.28, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "hexagon",
	render: (part) => (
		<motion.path
			{...part(roll)}
			d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
			style={pivot(12, 12)}
		/>
	),
});
