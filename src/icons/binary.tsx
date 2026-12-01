import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const pulse = (delay: number) =>
	pose({ scaleX: [1, 0.84, 1] }, { duration: 0.68, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "binary",
	render: (part) => (
		<>
			<motion.rect {...part(pulse(0))} height="6" rx="2" style={centered} width="4" x="6" y="4" />
			<motion.g {...part(pulse(0.06))} style={centered}>
				<path d="M14 10h4" />
				<path d="M14 4h2v6" />
			</motion.g>
			<motion.g {...part(pulse(0.12))} style={centered}>
				<path d="M6 20h4" />
				<path d="M6 14h2v6" />
			</motion.g>
			<motion.rect {...part(pulse(0.18))} height="6" rx="2" style={centered} width="4" x="14" y="14" />
		</>
	),
});
