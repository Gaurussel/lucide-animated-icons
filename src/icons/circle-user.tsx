import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pivot, pose, springy } from "../helpers.ts";

const badge = pose(
	{ y: [0, -1.2, 0], rotate: [0, -6, 0] },
	{ duration: 0.72, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 14, 0] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "circle-user",
	render: (part) => (
		<motion.g {...part(badge)} style={centered}>
			<circle cx="12" cy="12" r="10" />
			<motion.circle {...part(head)} cx="12" cy="10" r="3" style={pivot(12, 15)} />
			<path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
		</motion.g>
	),
});
