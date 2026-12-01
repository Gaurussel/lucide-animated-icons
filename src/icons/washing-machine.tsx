import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pivot, pose, springy } from "../helpers.ts";

const knob = pose({ x: [0, 1.2, 0] }, { duration: 0.68, times: [0, 0.3, 1], ease: ["easeInOut", springy] });
const lamp = pose(
	{ scale: [1, 1.3, 1] },
	{ duration: 0.68, delay: 0.06, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const spin = pose(
	{ rotate: [0, 36, 0] },
	{ duration: 0.72, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);
const rattle = pose(
	{ rotate: [0, -3, 0] },
	{ duration: 0.72, delay: 0.08, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "washing-machine",
	render: (part) => (
		<motion.g {...part(rattle)} style={pivot(12, 22)}>
			<motion.path {...part(knob)} d="M3 6h3" />
			<motion.path {...part(lamp)} d="M17 6h.01" style={centered} />
			<rect height="20" rx="2" width="18" x="3" y="2" />
			<circle cx="12" cy="13" r="5" />
			<motion.path {...part(spin)} d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" style={pivot(12, 13)} />
		</motion.g>
	),
});
