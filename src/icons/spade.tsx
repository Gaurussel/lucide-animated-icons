import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const toss = pose({ y: [0, -2, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const turn = pose(
	{ scaleX: [1, 0.84, 1] },
	{ duration: 0.72, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);
const stem = pose(
	{ y: [0, 0.9, 0] },
	{ duration: 0.68, delay: 0.06, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "spade",
	render: (part) => (
		<motion.g {...part(toss)}>
			<motion.g {...part(turn)} style={pivot(12, 12)}>
				<path d="M5 9c-1.5 1.5-3 3.2-3 5.5A5.5 5.5 0 0 0 7.5 20c1.8 0 3-.5 4.5-2 1.5 1.5 2.7 2 4.5 2a5.5 5.5 0 0 0 5.5-5.5c0-2.3-1.5-4-3-5.5l-7-7-7 7Z" />
				<motion.path {...part(stem)} d="M12 18v4" />
			</motion.g>
		</motion.g>
	),
});
