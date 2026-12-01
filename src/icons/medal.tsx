import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const sway = pose({ rotate: [0, -8, 0] }, { duration: 0.72, times: [0, 0.3, 1], ease: ["easeInOut", springy] });
const lag = pose(
	{ rotate: [0, 9, 0] },
	{ duration: 0.72, delay: 0.06, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);
const turn = pose(
	{ scaleX: [1, 0.84, 1] },
	{ duration: 0.72, delay: 0.06, times: [0, 0.36, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "medal",
	render: (part) => (
		<motion.g {...part(sway)} style={pivot(12, 2)}>
			<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
			<path d="M11 12 5.12 2.2" />
			<path d="m13 12 5.88-9.8" />
			<path d="M8 7h8" />
			<motion.g {...part(lag)} style={pivot(12, 12)}>
				<motion.g {...part(turn)} style={pivot(12, 17)}>
					<circle cx="12" cy="17" r="5" />
					<path d="M12 18v-2h-.5" />
				</motion.g>
			</motion.g>
		</motion.g>
	),
});
