import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const sweep = pose({ rotate: [0, 36, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const fly = (y: number) =>
	pose(
		{ y: [0, -y * 0.25, y, -y, 0], opacity: [1, 1, 0, 0, 1] },
		{
			duration: 0.72,
			delay: 0.05,
			times: [0, 0.18, 0.38, 0.39, 1],
			ease: ["easeInOut", "easeIn", "easeInOut", springy],
		},
	);

export default createAnimatedIcon({
	name: "clock-arrow-down",
	render: (part) => (
		<>
			<motion.path {...part(sweep)} d="M12 6v6l2 1" style={pivot(12, 12)} />
			<path d="M12.337 21.994a10 10 0 1 1 9.588-8.767" />
			<motion.g {...part(fly(4))}>
				<path d="m14 18 4 4 4-4" />
				<path d="M18 14v8" />
			</motion.g>
		</>
	),
});
