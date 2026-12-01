import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const toss = pose(
	{ y: [0, -2, 0], scaleX: [1, 0.84, 1] },
	{ duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);
const lag = pose(
	{ y: [0, 0.9, 0] },
	{ duration: 0.72, delay: 0.06, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "indian-rupee",
	render: (part) => (
		<motion.g {...part(toss)} style={pivot(12, 12)}>
			<motion.g {...part(lag)}>
				<path d="M6 3h12" />
				<path d="M6 8h12" />
			</motion.g>
			<path d="m6 13 8.5 8" />
			<path d="M6 13h3" />
			<path d="M9 13c6.667 0 6.667-10 0-10" />
		</motion.g>
	),
});
