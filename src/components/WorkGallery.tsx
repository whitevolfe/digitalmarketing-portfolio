import { motion } from "framer-motion";
import { ExternalLink, Play, TrendingUp } from "lucide-react";

interface WorkItem {
  id: string;
  title: string;
  image: string;
  category: string;
  results?: string;
  isVideo?: boolean;
}

interface WorkGalleryProps {
  items: WorkItem[];
  columns?: 2 | 3 | 4;
}

export function WorkGallery({ items, columns = 3 }: WorkGalleryProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <span className="text-primary text-sm font-medium mb-2">{item.category}</span>
              <h3 className="text-background text-xl font-bold mb-2">{item.title}</h3>
              {item.results && (
                <div className="flex items-center gap-2 text-background/80 text-sm">
                  <TrendingUp size={16} />
                  {item.results}
                </div>
              )}
            </div>
            <div className="absolute top-4 right-4">
              {item.isVideo ? (
                <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center">
                  <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 text-background" />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
