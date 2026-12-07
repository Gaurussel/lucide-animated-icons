import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const person = pose(
	{ y: [0, -1.5, 0], rotate: [0, -4, 0] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 10, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

const away = pose(
	{ x: [0, 0, 3.6, -3, 0], opacity: [1, 1, 0, 0, 1] },
	{ duration: 0.72, times: [0, 0.2, 0.36, 0.37, 1], ease: ["easeInOut", "easeIn", "easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "user-minus",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(9, 21)}>
				<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
				<motion.circle {...part(head)} cx="9" cy="7" r="4" style={pivot(9, 13)} />
			</motion.g>
			<motion.line {...part(away)} x1="22" x2="16" y1="11" y2="11" />
		</>
	),
});
