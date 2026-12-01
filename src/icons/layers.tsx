import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { edge, jelly, pose, springy } from "../helpers.ts";

const lift = (height: number, degrees: number, delay = 0) =>
	pose(
		{ y: [0, -height, 0], rotate: [0, degrees, 0] },
		{ duration: 0.7, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
	);

export default createAnimatedIcon({
	name: "layers",
	render: (part) => (
		<>
			<motion.path
				{...part(lift(3.2, -6))}
				d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
				style={edge(0.5, 0.5)}
			/>
			<motion.path
				{...part(lift(1.8, 4, 0.06))}
				d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
				style={edge(0.5, 0.5)}
			/>
			<motion.path
				{...part(jelly(0.36, 0.72))}
				d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
				style={edge(0.5, 1)}
			/>
		</>
	),
});
