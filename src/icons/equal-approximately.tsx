import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, redraw, springy } from "../helpers.ts";

const shift = (x: number, delay: number) =>
	pose({ x: [0, x, 0] }, { duration: 0.68, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "equal-approximately",
	render: (part) => (
		<>
			<motion.g {...part(shift(-3, 0))}>
				<motion.path {...part(redraw(0.08, 0.45))} d="M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
			</motion.g>
			<motion.g {...part(shift(3, 0.08))}>
				<motion.path {...part(redraw(0.16, 0.45))} d="M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
			</motion.g>
		</>
	),
});
