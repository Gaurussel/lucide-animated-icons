import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { draw } from "../helpers.ts";

export default createAnimatedIcon({
	name: "check",
	render: (part) => <motion.path {...part(draw(0, 0.48))} d="M20 6 9 17l-5-5" />,
});
