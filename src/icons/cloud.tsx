import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, springy } from "../helpers.ts";

const drift = pose(
	{ x: [0, 2.4, 0], y: [0, -1.2, 0] },
	{ duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "cloud",
	render: (part) => (
		<motion.g {...part(drift)}>
			<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
		</motion.g>
	),
});
