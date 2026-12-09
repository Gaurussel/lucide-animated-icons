import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, snap, springy } from "../helpers.ts";

const nudge = pose(
	{ x: [0, 0.8, -3, 0] },
	{ duration: 0.68, times: [0, 0.14, 0.34, 1], ease: ["easeInOut", snap, springy] },
);

export default createAnimatedIcon({
	name: "arrow-big-left",
	render: (part) => <motion.path {...part(nudge)} d="M18 15h-6v4l-7-7 7-7v4h6v6z" />,
});
