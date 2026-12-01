import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, springy } from "../helpers.ts";

const raise = (y: number, delay: number) =>
	pose({ y: [0, y, 0] }, { duration: 0.68, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const pull = pose({ y: [0, 1.8, 0] }, { duration: 0.68, times: [0, 0.28, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "blinds",
	render: (part) => (
		<>
			<path d="M3 3h18" />
			<motion.path {...part(raise(-1.1, 0.06))} d="M20 7H8" />
			<motion.path {...part(raise(-1.9, 0.1))} d="M20 11H8" />
			<motion.path {...part(raise(-2.7, 0.14))} d="M8 15h12" />
			<motion.path {...part(raise(-3.5, 0.18))} d="M10 19h10" />
			<motion.g {...part(pull)}>
				<path d="M4 3v14" />
				<circle cx="4" cy="19" r="2" />
			</motion.g>
		</>
	),
});
