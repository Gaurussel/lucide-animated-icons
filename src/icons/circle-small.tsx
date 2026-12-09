import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const roll = pose(
	{ x: [0, -1.5, 3, 0], rotate: [0, -10, 20, 0] },
	{ duration: 0.72, times: [0, 0.18, 0.42, 1], ease: ["easeInOut", "easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "circle-small",
	render: (part) => <motion.circle {...part(roll)} cx="12" cy="12" r="6" style={pivot(12, 12)} />,
});
