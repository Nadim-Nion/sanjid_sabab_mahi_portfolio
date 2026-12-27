import { motion } from "framer-motion";
import { organization, organizationData } from "../data";
import OrganizationLink from "./OrganizationLink";

const Organization = () => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h3>{organizationData.name}</h3>

      <b>{organizationData.role}</b>

      {organizationData.description.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-6">
        {organizationData.skills.map((skill) => (
          <span className="tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      {/* Organization website */}
      {organization.website.startsWith("https://") && (
        <OrganizationLink url={organization.website} />
      )}
    </motion.article>
  );
};

export default Organization;