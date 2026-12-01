import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const bounce = (height: number, delay: number) =>
	pose({ y: [0, -height, 0] }, { duration: 0.68, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

const body = pose(
	{ y: [0, -1, 0], rotate: [0, -4, 0] },
	{ duration: 0.72, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "info",
	render: (part) => (
		<motion.g {...part(body)} style={pivot(12, 22)}>
			<circle cx="12" cy="12" r="10" />
			<motion.path {...part(bounce(1.5, 0.06))} d="M12 16v-4" />
			<motion.path {...part(bounce(2.5, 0))} d="M12 8h.01" />
		</motion.g>
	),
});
