import { motion } from 'framer-motion';
import { Calendar, Heart, Star, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import valentineConfig from '../valentineConfig';

const ICONS = [<Heart size={30} />, <Star size={30} />, <Sparkles size={30} />, <Calendar size={30} />];

function OurStory({ startDate: startDateProp, milestones: milestonesProp }) {
  const [daysTogether, setDaysTogether] = useState(0);

  const rawMilestones = (milestonesProp && milestonesProp.length > 0) ? milestonesProp : valentineConfig.milestones;
  const milestones = rawMilestones.map((m, i) => ({ ...m, icon: ICONS[i] ?? <Heart size={30} /> }));

  useEffect(() => {
    const startDate = startDateProp ? new Date(startDateProp) : new Date(valentineConfig.relationshipStartDate);
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysTogether(diffDays);
  }, [startDateProp]);

  return (
    <div className="our-story-page">
      <motion.div
        className="story-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="story-title">Our Beautiful Story</h1>
        <motion.div 
          className="days-counter"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <div className="counter-number">{daysTogether}</div>
          <div className="counter-label">Days of Pure Happiness</div>
        </motion.div>
      </motion.div>

      <div className="timeline-container">
        {milestones.map((milestone, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
          >
            <motion.div 
              className="timeline-icon"
              style={{ backgroundColor: milestone.color }}
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              {milestone.icon}
            </motion.div>
            
            <div className="timeline-content">
              <motion.h3 
                className="timeline-title"
                whileHover={{ scale: 1.05, color: milestone.color }}
              >
                {milestone.title}
              </motion.h3>
              <p className="timeline-date">{milestone.date}</p>
              <p className="timeline-description">{milestone.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="story-quote"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        <p className="quote-text">
          "In all the world, there is no heart for me like yours. 
          In all the world, there is no love for you like mine."
        </p>
        <p className="quote-author">— Maya Angelou</p>
      </motion.div>
    </div>
  );
}

export default OurStory;
