import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const jump = pose({ y: [0, -2, 0] }, { duration: 0.7, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const arms = pose(
	{ scaleY: [1, 0.85, 1] },
	{ duration: 0.7, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);
const legs = pose(
	{ scaleX: [1, 1.12, 1] },
	{ duration: 0.7, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "person-standing",
	render: (part) => (
		<motion.g {...part(jump)}>
			<circle cx="12" cy="5" r="1" />
			<motion.path {...part(legs)} d="m9 20 3-6 3 6" style={pivot(12, 14)} />
			<motion.path {...part(arms)} d="m6 8 6 2 6-2" style={pivot(12, 10)} />
			<path d="M12 10v4" />
		</motion.g>
	),
});
