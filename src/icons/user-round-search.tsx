import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, rubber, snap, springy } from "../helpers.ts";

const person = pose(
	{ y: [0, -1.5, 0], rotate: [0, -4, 0] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 10, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

const zoom = pose(
	{ scale: [1, 1.21, 1], rotate: [0, -12, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.25, 1], ease: [snap, rubber] },
);

export default createAnimatedIcon({
	name: "user-round-search",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(10, 21)}>
				<path d="M2 21a8 8 0 0 1 10.434-7.62" />
				<motion.circle {...part(head)} cx="10" cy="8" r="5" style={pivot(10, 13)} />
			</motion.g>
			<motion.g {...part(zoom)} style={pivot(18, 18)}>
				<circle cx="18" cy="18" r="3" />
				<path d="m22 22-1.9-1.9" />
			</motion.g>
		</>
	),
});
