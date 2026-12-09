import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, springy } from "../helpers.ts";

const twist = pose(
	{ rotate: [0, -14, 0], scale: [1, 0.94, 1] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "command",
	render: (part) => (
		<motion.path
			{...part(twist)}
			d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"
			style={centered}
		/>
	),
});
