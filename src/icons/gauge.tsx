import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const sweep = pose({ rotate: [0, -32, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

const body = pose(
	{ y: [0, -1.5, 0], rotate: [0, -4, 0] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "gauge",
	render: (part) => (
		<motion.g {...part(body)} style={pivot(12, 19)}>
			<motion.path {...part(sweep)} d="m12 14 4-4" style={pivot(12, 14)} />
			<path d="M3.34 19a10 10 0 1 1 17.32 0" />
		</motion.g>
	),
});
