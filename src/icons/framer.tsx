import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, redraw, springy } from "../helpers.ts";

const turn = pose(
	{ scaleX: [1, 0.86, 1], y: [0, -1.5, 0] },
	{ duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "framer",
	render: (part) => (
		<motion.g {...part(turn)} style={pivot(12, 12)}>
			<motion.path {...part(redraw(0.05, 0.52))} d="M5 16V9h14V2H5l14 14h-7m-7 0 7 7v-7m-7 0h7" />
		</motion.g>
	),
});
