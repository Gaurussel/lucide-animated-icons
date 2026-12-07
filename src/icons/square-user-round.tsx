import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pivot, pose, springy } from "../helpers.ts";

const badge = pose(
	{ y: [0, -1.2, 0], rotate: [0, -5, 0] },
	{ duration: 0.72, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 14, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "square-user-round",
	render: (part) => (
		<motion.g {...part(badge)} style={centered}>
			<path d="M18 21a6 6 0 0 0-12 0" />
			<motion.circle {...part(head)} cx="12" cy="11" r="4" style={pivot(12, 15)} />
			<rect height="18" rx="2" width="18" x="3" y="3" />
		</motion.g>
	),
});
