import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pivot, pose, springy } from "../helpers.ts";

const revolve = pose({ rotate: [0, 34, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const core = pose(
	{ scale: [1, 0.88, 1] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "orbit",
	render: (part) => (
		<>
			<motion.g {...part(revolve)} style={pivot(12, 12)}>
				<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
				<path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
				<circle cx="19" cy="5" r="2" />
				<circle cx="5" cy="19" r="2" />
			</motion.g>
			<motion.circle {...part(core)} cx="12" cy="12" r="3" style={centered} />
		</>
	),
});
