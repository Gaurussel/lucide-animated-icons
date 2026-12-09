import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, ring, snap } from "../helpers.ts";

const flap = pose({ rotate: [0, -9, 0] }, { duration: 0.72, times: [0, 0.28, 1], ease: [snap, ring] });

export default createAnimatedIcon({
	name: "flag-triangle-right",
	render: (part) => <motion.path {...part(flap)} d="M7 22V2l10 5-10 5" style={pivot(7, 22)} />,
});
