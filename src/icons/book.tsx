import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const lift = pose({ y: [0, -1.8, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const tilt = pose(
	{ rotate: [0, -8, 0], scaleX: [1, 0.9, 1] },
	{ duration: 0.72, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "book",
	render: (part) => (
		<motion.g {...part(lift)}>
			<motion.path
				{...part(tilt)}
				d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"
				style={centered}
			/>
		</motion.g>
	),
});
