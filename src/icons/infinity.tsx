import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { draw } from "../helpers.ts";

export default createAnimatedIcon({
	name: "infinity",
	render: (part) => (
		<motion.path {...part(draw(0, 0.48))} d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" />
	),
});
