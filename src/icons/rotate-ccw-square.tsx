import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const whip = pose({ rotate: [0, -36, 0] }, { duration: 0.72, times: [0, 0.34, 1], ease: ["easeInOut", springy] });
const tug = pose(
	{ rotate: [0, -8, 0] },
	{ duration: 0.72, delay: 0.06, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "rotate-ccw-square",
	render: (part) => (
		<>
			<motion.g {...part(whip)} style={pivot(12, 12.5)}>
				<path d="M20 9V7a2 2 0 0 0-2-2h-6" />
				<path d="m15 2-3 3 3 3" />
			</motion.g>
			<motion.path
				{...part(tug)}
				d="M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"
				style={pivot(12, 12.5)}
			/>
		</>
	),
});
