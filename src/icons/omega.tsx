import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const jump = pose({ y: [0, -2, 0] }, { duration: 0.7, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const turn = pose(
	{ scaleX: [1, 0.84, 1], rotate: [0, -8, 0] },
	{ duration: 0.7, delay: 0.04, times: [0, 0.34, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "omega",
	render: (part) => (
		<motion.g {...part(jump)}>
			<motion.path
				{...part(turn)}
				d="M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21"
				style={pivot(12, 12)}
			/>
		</motion.g>
	),
});
