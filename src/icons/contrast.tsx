import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const turn = pose({ rotate: [0, 18, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const shift = pose(
	{ scaleX: [1, 0.86, 1] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "contrast",
	render: (part) => (
		<motion.g {...part(turn)} style={pivot(12, 12)}>
			<circle cx="12" cy="12" r="10" />
			<motion.path {...part(shift)} d="M12 18a6 6 0 0 0 0-12v12z" style={pivot(12, 12)} />
		</motion.g>
	),
});
