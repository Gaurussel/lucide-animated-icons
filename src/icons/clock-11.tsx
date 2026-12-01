import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pivot, pose, springy } from "../helpers.ts";

const sweep = pose({ rotate: [0, 36, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const tick = pose(
	{ scale: [1, 0.95, 1] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "clock-11",
	render: (part) => (
		<motion.g {...part(tick)} style={centered}>
			<motion.path {...part(sweep)} d="M12 6v6l-2-4" style={pivot(12, 12)} />
			<circle cx="12" cy="12" r="10" />
		</motion.g>
	),
});
