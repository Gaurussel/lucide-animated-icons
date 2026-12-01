import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, redraw, springy } from "../helpers.ts";

const press = pose({ y: [0, 1.2, 0] }, { duration: 0.65, times: [0, 0.3, 1], ease: ["easeInOut", springy] });
const stall = pose(
	{ rotate: [0, 20, 0] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);
const alarm = pose({ rotate: [0, -6, 0] }, { duration: 0.72, times: [0, 0.3, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "timer-off",
	render: (part) => (
		<motion.g {...part(alarm)} style={pivot(12, 14)}>
			<motion.path {...part(press)} d="M10 2h4" />
			<path d="M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7" />
			<path d="M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2" />
			<motion.path {...part(stall)} d="M12 12v-2" style={pivot(12, 14)} />
			<motion.path {...part(redraw(0.15, 0.45))} d="m2 2 20 20" />
		</motion.g>
	),
});
