import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const jump = pose({ y: [0, -2, 0] }, { duration: 0.7, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const turn = pose(
	{ scaleX: [1, 0.84, 1] },
	{ duration: 0.7, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);
const bar = pose(
	{ x: [0, -1.6, 0] },
	{ duration: 0.68, delay: 0.06, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "russian-ruble",
	render: (part) => (
		<motion.g {...part(jump)}>
			<motion.g {...part(turn)} style={pivot(12, 12)}>
				<path d="M6 11h8a4 4 0 0 0 0-8H9v18" />
			</motion.g>
			<motion.path {...part(bar)} d="M6 15h8" />
		</motion.g>
	),
});
