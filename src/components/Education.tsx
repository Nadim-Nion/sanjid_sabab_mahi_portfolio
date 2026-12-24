import { schools } from "../data";
import { motion } from "framer-motion";
export const Education = () => (
  <section id="Education" className="soft">
    <div className="wrap blockspace split">
      <div>
        <div className="label">02 / Academic background</div>
        <h2>Education</h2>
      </div>
      <div>
        {schools.map(([year, name, degree, gpa, subjects]) => (
          <motion.article
            key={year}
            initial={{ y: 15 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            className="timeline"
          >
            <time>{year} · Dhaka Board</time>
            <h3>{name}</h3>
            <p>{degree} in Science</p>
            <b>GPA {gpa} / 5.00</b>
            <p>A+ in {subjects}.</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
