import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const rings = pose({ y: [0, -1.5, 0] }, { duration: 0.68, times: [0, 0.3, 1], ease: ["easeInOut", springy] });
const card = pose(
	{ y: [0, -1, 0], rotate: [0, -4, 0] },
	{ duration: 0.72, delay: 0.04, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 12, 0] },
	{ duration: 0.7, delay: 0.06, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "contact",
	render: (part) => (
		<>
			<motion.g {...part(rings)}>
				<path d="M16 2v2" />
				<path d="M8 2v2" />
			</motion.g>
			<motion.g {...part(card)} style={pivot(12, 22)}>
				<rect height="18" rx="2" width="18" x="3" y="4" />
				<motion.circle {...part(head)} cx="12" cy="11" r="3" style={pivot(12, 15)} />
				<path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
			</motion.g>
		</>
	),
});
