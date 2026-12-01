import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const sweep = pose({ rotate: [0, 36, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

const alarm = pose({ rotate: [0, -6, 0] }, { duration: 0.72, times: [0, 0.28, 1], ease: ["easeInOut", springy] });
const bang = pose(
	{ y: [0, -2, 0] },
	{ duration: 0.68, delay: 0.06, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "clock-alert",
	render: (part) => (
		<>
			<motion.g {...part(alarm)} style={pivot(12, 12)}>
				<motion.path {...part(sweep)} d="M12 6v6l4 2" style={pivot(12, 12)} />
				<path d="M21.25 8.2A10 10 0 1 0 16 21.16" />
			</motion.g>
			<motion.g {...part(bang)}>
				<path d="M20 12v5" />
				<path d="M20 21h.01" />
			</motion.g>
		</>
	),
});
