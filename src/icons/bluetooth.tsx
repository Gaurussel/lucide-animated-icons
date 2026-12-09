import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { centered, pose, rubber, snap } from "../helpers.ts";

const ding = pose(
	{ rotate: [0, -10, 0], scale: [1, 1.08, 1] },
	{ duration: 0.7, times: [0, 0.28, 1], ease: [snap, rubber] },
);

export default createAnimatedIcon({
	name: "bluetooth",
	render: (part) => <motion.path {...part(ding)} d="m7 7 10 10-5 5V2l5 5L7 17" style={centered} />,
});
