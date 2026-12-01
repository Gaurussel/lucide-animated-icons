import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, springy } from "../helpers.ts";

const nudge = pose({ y: [0, -3, 0] }, { duration: 0.65, times: [0, 0.28, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "chevron-up",
	render: (part) => <motion.path {...part(nudge)} d="m18 15-6-6-6 6" />,
});
