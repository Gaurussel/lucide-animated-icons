import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { edge, pivot, pose, redraw, snap, springy } from "../helpers.ts";

const person = pose(
	{ y: [0, -1.5, 0], rotate: [0, -4, 0] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 10, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

const tick = pose(
	{ scale: [1, 1, 1.21, 1] },
	{ duration: 0.72, times: [0, 0.3, 0.45, 1], ease: ["easeInOut", snap, springy] },
);

export default createAnimatedIcon({
	name: "user-check",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(9, 21)}>
				<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
				<motion.circle {...part(head)} cx="9" cy="7" r="4" style={pivot(9, 13)} />
			</motion.g>
			<motion.g {...part(tick)} style={edge(0.5, 0.5)}>
				<motion.path {...part(redraw(0.22, 0.4))} d="m16 11 2 2 4-4" />
			</motion.g>
		</>
	),
});
