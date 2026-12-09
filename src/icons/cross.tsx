import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const twist = pose(
	{ rotate: [0, -12, 0], scale: [1, 0.9, 1] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "cross",
	render: (part) => (
		<motion.path
			{...part(twist)}
			d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"
			style={centered}
		/>
	),
});
