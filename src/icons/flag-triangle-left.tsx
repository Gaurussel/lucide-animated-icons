import { motion } from "motion/react";
import { createAnimatedIcon } from "../createAnimatedIcon.tsx";
import { pivot, pose, ring, snap } from "../helpers.ts";

const flap = pose({ rotate: [0, 9, 0] }, { duration: 0.72, times: [0, 0.28, 1], ease: [snap, ring] });

export default createAnimatedIcon({
	name: "flag-triangle-left",
	render: (part) => <motion.path {...part(flap)} d="M17 22V2L7 7l10 5" style={pivot(17, 22)} />,
});
