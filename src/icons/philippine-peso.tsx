import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const jump = pose({ y: [0, -2, 0] }, { duration: 0.7, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const turn = pose(
	{ scaleX: [1, 0.84, 1] },
	{ duration: 0.7, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);
const bar = (delay: number) =>
	pose({ x: [0, -1.6, 0] }, { duration: 0.68, delay, times: [0, 0.34, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "philippine-peso",
	render: (part) => (
		<motion.g {...part(jump)}>
			<motion.g {...part(turn)} style={pivot(10, 12)}>
				<path d="M7 21V4a1 1 0 0 1 1-1h4a1 1 0 0 1 0 12H7" />
			</motion.g>
			<motion.path {...part(bar(0.05))} d="M20 7H4" />
			<motion.path {...part(bar(0.1))} d="M20 11H4" />
		</motion.g>
	),
});
