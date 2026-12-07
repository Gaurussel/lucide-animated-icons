import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { edge, jelly, pivot, pose, snap, springy } from "../helpers.ts";

const person = pose(
	{ y: [0, -1.5, 0], rotate: [0, -4, 0] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 10, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

const shackle = pose(
	{ y: [0, 0, -1.8, 0.48, 0] },
	{ duration: 0.72, times: [0, 0.2, 0.32, 0.44, 1], ease: ["easeInOut", snap, "easeIn", springy] },
);

export default createAnimatedIcon({
	name: "user-lock",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(10, 21)}>
				<path d="M10.3 15H7a4 4 0 0 0-4 4v2" />
				<motion.circle {...part(head)} cx="10" cy="7" r="4" style={pivot(10, 13)} />
			</motion.g>
			<motion.path {...part(shackle)} d="M15 15.5V14a2 2 0 0 1 4 0v1.5" />
			<motion.rect
				{...part(jelly(0.44, 0.72))}
				height="5"
				rx=".899"
				style={edge(0.5, 1)}
				width="8"
				x="13"
				y="16"
			/>
		</>
	),
});
