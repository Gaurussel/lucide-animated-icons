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
	name: "user-cog",
	render: (part) => (
		<>
			<motion.g {...part(person)} style={pivot(9, 21)}>
				<path d="M10 15H6a4 4 0 0 0-4 4v2" />
				<motion.circle {...part(head)} cx="9" cy="7" r="4" style={pivot(9, 13)} />
			</motion.g>
			<motion.g {...part(turn)} style={pivot(18, 15)}>
				<path d="m14.305 16.53.923-.382" />
				<path d="m15.228 13.852-.923-.383" />
				<path d="m16.852 12.228-.383-.923" />
				<path d="m16.852 17.772-.383.924" />
				<path d="m19.148 12.228.383-.923" />
				<path d="m19.53 18.696-.382-.924" />
				<path d="m20.772 13.852.924-.383" />
				<path d="m20.772 16.148.924.383" />
				<circle cx="18" cy="15" r="3" />
			</motion.g>
		</>
	),
});
