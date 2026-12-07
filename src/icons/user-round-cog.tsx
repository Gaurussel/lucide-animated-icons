import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const person = pose(
	{ y: [0, -1.5, 0], rotate: [0, -4, 0] },
	{ duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", springy] },
);
const head = pose(
	{ rotate: [0, 10, 0] },
	{ duration: 0.7, delay: 0.05, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

const turn = pose({ rotate: [0, 30, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "user-round-cog",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(10, 21)}>
				<path d="M2 21a8 8 0 0 1 10.434-7.62" />
				<motion.circle {...part(head)} cx="10" cy="8" r="5" style={pivot(10, 13)} />
			</motion.g>
			<motion.g {...part(turn)} style={pivot(18, 18)}>
				<path d="m14.305 19.53.923-.382" />
				<path d="m15.228 16.852-.923-.383" />
				<path d="m16.852 15.228-.383-.923" />
				<path d="m16.852 20.772-.383.924" />
				<path d="m19.148 15.228.383-.923" />
				<path d="m19.53 21.696-.382-.924" />
				<path d="m20.772 16.852.924-.383" />
				<path d="m20.772 19.148.924.383" />
				<circle cx="18" cy="18" r="3" />
			</motion.g>
		</>
	),
});
