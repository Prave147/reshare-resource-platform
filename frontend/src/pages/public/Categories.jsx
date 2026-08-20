import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES_CONFIG } from '../../config/categoryConfig';
import { Grid, ArrowRight } from 'lucide-react';

export const Categories = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Grid className="w-8 h-8 text-emerald-600" />
          Eight Major Resource Categories
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Explore structured category sub-groups to find books, electronics, furniture, groceries, tools, and more.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(CATEGORIES_CONFIG).map(([catName, config]) => (
          <div key={catName} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
            <div>
              <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center font-bold text-xl mb-3">
                ♻️
              </div>
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wide">
                {catName}
              </h3>
              <p className="text-xs text-slate-500 mt-2 font-medium">Subcategories:</p>
              <ul className="mt-1 space-y-1 text-xs text-slate-600">
                {config.subcategories.map((sub) => (
                  <li key={sub} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    {sub}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/categories/${encodeURIComponent(catName)}`}
              className="inline-flex items-center justify-between px-4 py-2.5 bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition-colors"
            >
              <span>Explore Category</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
