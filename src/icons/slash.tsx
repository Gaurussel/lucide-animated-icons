import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { draw } from "../helpers.ts";

export default createAnimatedIcon({
	name: "slash",
	render: (part) => <motion.path {...part(draw(0, 0.48))} d="M22 2 2 22" />,
});
