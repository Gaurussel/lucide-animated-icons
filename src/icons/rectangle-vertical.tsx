import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const toss = pose({ y: [0, -1.8, 0] }, { duration: 0.7, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const tilt = pose(
	{ rotate: [0, -6, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);
const squeeze = pose(
	{ scaleX: [1, 0.84, 1] },
	{ duration: 0.7, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "rectangle-vertical",
	render: (part) => (
		<motion.g {...part(toss)}>
			<motion.g {...part(tilt)} style={centered}>
				<motion.rect {...part(squeeze)} height="20" rx="2" style={centered} width="12" x="6" y="2" />
			</motion.g>
		</motion.g>
	),
});
