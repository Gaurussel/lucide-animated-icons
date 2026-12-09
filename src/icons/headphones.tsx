import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, ring, snap } from "../helpers.ts";

const bop = pose({ y: [0, -2, 0], rotate: [0, -8, 0] }, { duration: 0.7, times: [0, 0.28, 1], ease: [snap, ring] });

export default createAnimatedIcon({
	name: "headphones",
	render: (part) => (
		<motion.g {...part(bop)} style={pivot(12, 12)}>
			<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
		</motion.g>
	),
});
