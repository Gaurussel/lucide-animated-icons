import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, snap, springy } from "../helpers.ts";

const stamp = pose(
	{ scale: [1, 0.92, 1.15, 1] },
	{ duration: 0.7, times: [0, 0.14, 0.34, 1], ease: ["easeInOut", snap, springy] },
);

export default createAnimatedIcon({
	name: "bold",
	render: (part) => (
		<motion.path
			{...part(stamp)}
			d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"
			style={centered}
		/>
	),
});
