import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, redraw, snap, springy } from "../helpers.ts";

const person = pose(
	{ y: [0, -1.5, 0], rotate: [0, -4, 0] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 10, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

const strike = pose({ scale: [1, 0.89, 1] }, { duration: 0.72, times: [0, 0.14, 1], ease: [snap, springy] });

export default createAnimatedIcon({
	name: "user-x",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(9, 21)}>
				<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
				<motion.circle {...part(head)} cx="9" cy="7" r="4" style={pivot(9, 13)} />
			</motion.g>
			<motion.g {...part(strike)} style={pivot(19.5, 10.5)}>
				<motion.line {...part(redraw(0.05, 0.35))} x1="17" x2="22" y1="8" y2="13" />
				<motion.line {...part(redraw(0.22, 0.35))} x1="22" x2="17" y1="8" y2="13" />
			</motion.g>
		</>
	),
});
