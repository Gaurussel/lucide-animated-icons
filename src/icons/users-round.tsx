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
const friend = pose(
	{ x: [0, 1, 0], y: [0, -1.5, 0] },
	{ duration: 0.7, delay: 0.08, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "users-round",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(10, 21)}>
				<path d="M18 21a8 8 0 0 0-16 0" />
				<motion.circle {...part(head)} cx="10" cy="8" r="5" style={pivot(10, 13)} />
			</motion.g>
			<motion.g {...part(friend)}>
				<path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
			</motion.g>
		</>
	),
});
