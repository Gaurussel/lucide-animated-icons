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
	name: "pound-sterling",
	render: (part) => (
		<motion.g {...part(jump)}>
			<motion.g {...part(turn)} style={pivot(12, 12)}>
				<path d="M18 7c0-5.333-8-5.333-8 0" />
				<path d="M10 7v14" />
			</motion.g>
			<motion.path {...part(bar(0.05))} d="M6 13h10" />
			<motion.path {...part(bar(0.1))} d="M6 21h12" />
		</motion.g>
	),
});
