import { motion } from "framer-motion"

 function Internship() {
  return (
    <section id="internship" className="about-section">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Internship Experience
      </motion.h2>

      <div className="timeline-item">

        <div className="timeline-content">
          <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="timeline-title"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
        <span>Web Development Intern – InternPro</span>
        <span style={{ fontWeight: "normal", fontSize: "0.9rem", color: "#fff" }}>
            June 2025 – July 2025
        </span>
        </motion.h3>


          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="timeline-description"
          >
            <li>Developed a real estate listing website as part of a team project.</li>
            <li>Designed and implemented a responsive landing page with the headline “Your Dream Property Awaits Here” to enhance user engagement.</li>
            <li>Integrated sort functionality on the Buy page, enabling users to organize listings by price and location.</li>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
export default Internship
