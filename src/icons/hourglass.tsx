import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { edge, jelly, pivot, pose, redraw, springy } from "../helpers.ts";

const tilt = pose({ rotate: [0, -16, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });

export default createAnimatedIcon({
	name: "hourglass",
	render: (part) => (
		<motion.g {...part(tilt)} style={pivot(12, 12)}>
			<motion.path {...part(jelly(0.22, 0.72))} d="M5 22h14" style={edge(0.5, 1)} />
			<motion.path {...part(jelly(0.22, 0.72))} d="M5 2h14" style={edge(0.5, 0)} />
			<path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
			<motion.path
				{...part(redraw(0.18, 0.42))}
				d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"
			/>
		</motion.g>
	),
});
