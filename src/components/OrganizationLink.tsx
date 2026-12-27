import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface OrganizationLinkProps {
  url: string;
}

const OrganizationLink = ({ url }: OrganizationLinkProps) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      className="
        group mt-6 inline-flex items-center gap-2
        rounded-full border border-current
        px-5 py-3 text-sm font-medium
        transition-colors duration-300
        hover:bg-black hover:text-white
        dark:hover:bg-white dark:hover:text-black
      "
    >
      Visit Organization Website

      <ArrowUpRight
        size={18}
        className="
          transition-transform duration-300
          group-hover:translate-x-0.5
          group-hover:-translate-y-0.5
        "
      />
    </motion.a>
  );
};

export default OrganizationLink;