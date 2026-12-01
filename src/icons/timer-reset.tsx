import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const press = pose({ y: [0, 1.2, 0] }, { duration: 0.68, times: [0, 0.3, 1], ease: ["easeInOut", springy] });
const rewind = pose(
	{ rotate: [0, -36, 0] },
	{ duration: 0.72, delay: 0.06, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);
const wind = pose(
	{ rotate: [0, -18, 0] },
	{ duration: 0.72, delay: 0.04, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "timer-reset",
	render: (part) => (
		<>
			<motion.path {...part(press)} d="M10 2h4" />
			<motion.path {...part(rewind)} d="M12 14v-4" style={pivot(12, 14)} />
			<motion.g {...part(wind)} style={pivot(12, 14)}>
				<path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6" />
				<path d="M9 17H4v5" />
			</motion.g>
		</>
	),
});
