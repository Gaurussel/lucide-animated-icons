import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const flip = pose(
	{ rotate: [0, -6, 0], y: [0, -1.2, 0] },
	{ duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);
const rings = (delay: number) =>
	pose({ y: [0, -1.6, 0] }, { duration: 0.68, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const sync = pose({ rotate: [0, 40, 0] }, { duration: 0.72, times: [0, 0.34, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "calendar-sync",
	render: (part) => (
		<>
			<motion.g {...part(flip)} style={pivot(12, 22)}>
				<motion.path {...part(rings(0.08))} d="M16 2v4" />
				<path d="M21 8.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.3" />
				<path d="M3 10h4" />
				<motion.path {...part(rings(0))} d="M8 2v4" />
			</motion.g>
			<motion.g {...part(sync)} style={pivot(16, 16)}>
				<path d="M11 10v4h4" />
				<path d="m11 14 1.535-1.605a5 5 0 0 1 8 1.5" />
				<path d="m21 18-1.535 1.605a5 5 0 0 1-8-1.5" />
				<path d="M21 22v-4h-4" />
			</motion.g>
		</>
	),
});
