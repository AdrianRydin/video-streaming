import { motion } from "motion/react";
import { useState } from "react";

interface CategoryBadgeProps {
  categories: string[];
}

function CategoryBadge({ categories }: CategoryBadgeProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  return (
    <section className="flex overflow-x-auto gap-3 pb-2 custom-scrollbar">
      {categories.map((category, index) => (
        <motion.button
          key={category}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveCategory(category)}
          className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-all duration-300 ${activeCategory === category ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}
        >
          {category}
        </motion.button>
      ))}
    </section>
  );
}

export default CategoryBadge;
