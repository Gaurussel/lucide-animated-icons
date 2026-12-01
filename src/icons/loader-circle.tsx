import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const whirl = pose({ rotate: [0, 40, 0] }, { duration: 0.72, times: [0, 0.34, 1], ease: ["easeInOut", springy] });
const chase = pose(
	{ pathLength: [1, 0.5, 1] },
	{ duration: 0.72, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "loader-circle",
	render: (part) => (
		<motion.g {...part(whirl)} style={centered}>
			<motion.path {...part(chase)} d="M21 12a9 9 0 1 1-6.219-8.56" />
		</motion.g>
	),
});
