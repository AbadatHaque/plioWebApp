import { motion } from "framer-motion";
import { pageTransitionVariant } from "../../animations/motionVariants";

export default function PageTransition({ children, routeKey }) {
  return (
    <motion.div
      key={routeKey}
      variants={pageTransitionVariant}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
