import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const swap = (direction: number) =>
	pose({ x: [0, 3 * direction, 0] }, { duration: 0.7, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const lens = pose(
	{ scale: [1, 0.86, 1] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "switch-camera",
	render: (part) => (
		<>
			<path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
			<path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" />
			<motion.circle {...part(lens)} cx="12" cy="12" r="3" style={centered} />
			<motion.path {...part(swap(-1))} d="m18 22-3-3 3-3" />
			<motion.path {...part(swap(1))} d="m6 2 3 3-3 3" />
		</>
	),
});
