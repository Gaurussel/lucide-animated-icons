import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const twirl = pose(
	{ y: [0, 0.6, -1.8, 0], rotate: [0, 4, -14, 0] },
	{ duration: 0.72, times: [0, 0.15, 0.4, 1], ease: ["easeInOut", "easeOut", springy] },
);

export default createAnimatedIcon({
	name: "diamond",
	render: (part) => (
		<motion.path
			{...part(twirl)}
			d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"
			style={centered}
		/>
	),
});
