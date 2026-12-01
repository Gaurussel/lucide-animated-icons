import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, springy } from "../helpers.ts";

const fade = pose({ rotate: [0, 26, 0] }, { duration: 0.72, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const arrow = pose(
	{ y: [0, 1.2, -5.5, 5.5, 0], opacity: [1, 1, 0, 0, 1] },
	{
		duration: 0.72,
		delay: 0.04,
		times: [0, 0.14, 0.36, 0.38, 1],
		ease: ["easeInOut", "easeIn", "easeInOut", springy],
	},
);

export default createAnimatedIcon({
	name: "circle-fading-arrow-up",
	render: (part) => (
		<>
			<motion.g {...part(fade)} style={pivot(12, 12)}>
				<path d="M12 2a10 10 0 0 1 7.38 16.75" />
				<path d="M2.5 8.875a10 10 0 0 0-.5 3" />
				<path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
				<path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
				<path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
			</motion.g>
			<motion.g {...part(arrow)}>
				<path d="m16 12-4-4-4 4" />
				<path d="M12 16V8" />
			</motion.g>
		</>
	),
});
