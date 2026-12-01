import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, springy } from "../helpers.ts";

const slat = (x: number, delay: number) =>
	pose({ x: [0, x, 0] }, { duration: 0.65, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "menu",
	render: (part) => (
		<>
			<motion.path {...part(slat(-2.5, 0))} d="M4 6h16" />
			<motion.path {...part(slat(2.5, 0.06))} d="M4 12h16" />
			<motion.path {...part(slat(-2.5, 0.12))} d="M4 18h16" />
		</>
	),
});
