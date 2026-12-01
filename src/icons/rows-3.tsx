import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pose, springy } from "../helpers.ts";

const swap = (y: number, delay: number) =>
	pose({ y: [0, y, 0] }, { duration: 0.68, delay, times: [0, 0.32, 1], ease: ["easeInOut", springy] });
const recoil = pose(
	{ y: [0, 0.6, 0] },
	{ duration: 0.72, delay: 0.06, times: [0, 0.32, 1], ease: ["easeInOut", springy] },
);

export default createAnimatedIcon({
	name: "rows-3",
	render: (part) => (
		<>
			<motion.rect {...part(recoil)} height="18" rx="2" width="18" x="3" y="3" />
			<motion.path {...part(swap(3, 0))} d="M21 9H3" />
			<motion.path {...part(swap(-3, 0.07))} d="M21 15H3" />
		</>
	),
});
