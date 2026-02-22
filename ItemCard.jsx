import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/api';

const CATEGORY_COLORS = {
  Electronics: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  'ID Cards': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  Books: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  Accessories: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  Others: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
};

export default function ItemCard({ item, showStatus = true }) {
  const img = item.images?.[0]?.url;
  const categoryClass = CATEGORY_COLORS[item.category] || CATEGORY_COLORS.Others;

  return (
    <Link
      to={`/item/${item._id}`}
      className="group block bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg hover:border-campus-500/50 dark:hover:border-campus-500/50 transition-all duration-300"
    >
      <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-700 relative overflow-hidden">
        {img ? (
          <img
            src={getImageUrl(img)}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          </div>
        )}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryClass}`}>
            {item.category}
          </span>
          {showStatus && (
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${item.status === 'lost' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300'}`}>
              {item.status}
            </span>
          )}
          {item.resolved && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-200 text-slate-700 dark:bg-slate-600 dark:text-slate-200">
              Resolved
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 dark:text-white truncate group-hover:text-campus-600 dark:group-hover:text-campus-400 transition">
          {item.title}
        </h3>
        {item.location && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {item.location}
          </p>
        )}
        {item.description && (
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">{item.description}</p>
        )}
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
          {new Date(item.createdAt).toLocaleDateString()}
        </p>
      </div>
    </Link>
  );
}
