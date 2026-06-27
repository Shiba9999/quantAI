import { NEWS_FEED } from '../data/stockData';
import { Newspaper, ExternalLink } from 'lucide-react';

const NewsFeed = () => {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-accent-yellow/10 rounded-xl">
          <Newspaper className="w-5 h-5 text-accent-yellow" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Market News</h3>
          <p className="text-xs text-white/40">Real-time feed</p>
        </div>
      </div>

      <div className="space-y-1">
        {NEWS_FEED.map((item) => (
          <div
            key={item.id}
            className="group flex items-start gap-3 p-3 rounded-xl hover:bg-white/3 transition-all duration-200 cursor-pointer border border-transparent hover:border-white/5"
          >
            <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
              item.positive ? 'bg-accent-green' : 'bg-accent-red'
            }`} />
            <div className="flex-1 min-w-0">
              <p className="text-white/80 text-sm leading-snug group-hover:text-white transition-colors line-clamp-2">
                {item.title}
              </p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className={`badge text-xs ${
                  item.positive
                    ? 'bg-accent-green/10 text-accent-green'
                    : 'bg-accent-red/10 text-accent-red'
                }`}>
                  {item.tag}
                </span>
                <span className="text-white/30 text-xs">{item.source}</span>
                <span className="text-white/20 text-xs ml-auto">{item.time}</span>
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 transition-colors flex-shrink-0 mt-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;
