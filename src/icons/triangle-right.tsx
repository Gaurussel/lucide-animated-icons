import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, snap, springy } from "../helpers.ts";

const ramp = pose(
	{ x: [0, -0.6, 1.2, 0], rotate: [0, 3, -8, 0] },
	{ duration: 0.72, times: [0, 0.14, 0.34, 1], ease: ["easeInOut", snap, springy] },
);

export default createAnimatedIcon({
	name: "triangle-right",
	render: (part) => (
		<motion.path
			{...part(ramp)}
			d="M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z"
			style={pivot(2, 20)}
		/>
	),
});
