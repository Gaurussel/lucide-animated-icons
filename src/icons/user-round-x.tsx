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
	name: "user-round-x",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(10, 21)}>
				<path d="M2 21a8 8 0 0 1 11.873-7" />
				<motion.circle {...part(head)} cx="10" cy="8" r="5" style={pivot(10, 13)} />
			</motion.g>
			<motion.g {...part(strike)} style={pivot(19.5, 19.5)}>
				<motion.path {...part(redraw(0.05, 0.35))} d="m17 17 5 5" />
				<motion.path {...part(redraw(0.22, 0.35))} d="m22 17-5 5" />
			</motion.g>
		</>
	),
});
