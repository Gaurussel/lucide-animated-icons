import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, redraw, springy } from "../helpers.ts";

const flash = pose(
	{ y: [0, -1.8, 0], rotate: [0, -6, 0] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 12, 0] },
	{ duration: 0.7, delay: 0.06, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "id-card",
	render: (part) => (
		<motion.g {...part(flash)} style={pivot(2, 19)}>
			<motion.path {...part(redraw(0.15, 0.4))} d="M16 10h2" />
			<motion.path {...part(redraw(0.22, 0.4))} d="M16 14h2" />
			<path d="M6.17 15a3 3 0 0 1 5.66 0" />
			<motion.circle {...part(head)} cx="9" cy="11" r="2" style={pivot(9, 13)} />
			<rect height="14" rx="2" width="20" x="2" y="5" />
		</motion.g>
	),
});
