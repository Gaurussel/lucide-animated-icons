import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const sweep = pose({ rotate: [0, 36, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const nod = pose(
	{ rotate: [0, -12, 0], scale: [1, 0.92, 1] },
	{ duration: 0.72, delay: 0.06, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);
const roll = pose(
	{ rotate: [0, -12, 0] },
	{ duration: 0.72, delay: 0.03, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "clock-plus",
	render: (part) => (
		<>
			<motion.path {...part(sweep)} d="M12 6v6l3.644 1.822" style={pivot(12, 12)} />
			<motion.g {...part(nod)} style={pivot(19, 19)}>
				<path d="M16 19h6" />
				<path d="M19 16v6" />
			</motion.g>
			<motion.path {...part(roll)} d="M21.92 13.267a10 10 0 1 0-8.653 8.653" style={pivot(12, 12)} />
		</>
	),
});
