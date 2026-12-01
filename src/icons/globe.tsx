import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const turn = pose(
	{ rotate: [0, -10, 0], scale: [1, 1.04, 1] },
	{ duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);
const meridian = pose(
	{ x: [0, 1.8, 0] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "globe",
	render: (part) => (
		<motion.g {...part(turn)} style={pivot(12, 12)}>
			<circle cx="12" cy="12" r="10" />
			<motion.path {...part(meridian)} d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
			<path d="M2 12h20" />
		</motion.g>
	),
});
