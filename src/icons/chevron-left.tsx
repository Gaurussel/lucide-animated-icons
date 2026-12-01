import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, springy } from "../helpers.ts";

const nudge = pose({ x: [0, -3, 0] }, { duration: 0.65, times: [0, 0.28, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "chevron-left",
	render: (part) => <motion.path {...part(nudge)} d="m15 18-6-6 6-6" />,
});
