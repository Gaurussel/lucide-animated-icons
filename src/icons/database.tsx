import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { edge, jelly, pivot, pose, springy } from "../helpers.ts";

const layer = (y: number, degrees: number, delay: number) =>
	pose(
		{ y: [0, y, 0], rotate: [0, degrees, 0] },
		{ duration: 0.68, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
	);

export default createAnimatedIcon({
	name: "database",
	render: (part) => (
		<>
			<motion.path {...part(jelly(0.34, 0.72))} d="M3 5V19A9 3 0 0 0 21 19V5" style={edge(0.5, 1)} />
			<motion.path {...part(layer(-1.8, 4, 0.07))} d="M3 12A9 3 0 0 0 21 12" style={pivot(12, 12)} />
			<motion.ellipse {...part(layer(-3.2, -6, 0))} cx="12" cy="5" rx="9" ry="3" style={pivot(12, 5)} />
		</>
	),
});
