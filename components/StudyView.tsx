import React, { useState } from 'react';
import { STUDY_MATERIALS } from '../constants';
import { Category } from '../types';
import { 
    BookOpen, 
    Calculator, 
    Type, 
    BrainCircuit, 
    Globe, 
    FileText, 
    Lightbulb,
    Search,
    Bookmark
} from 'lucide-react';

interface StudyViewProps {
    // Add props if needed, e.g. for tracking progress
}

export const StudyView: React.FC<StudyViewProps> = () => {
    const [filter, setFilter] = useState<Category | 'All'>('All');
    const [searchQuery, setSearchQuery] = useState('');

    const categories: (Category | 'All')[] = [
        'All',
        'Numerical',
        'Verbal',
        'Analytical',
        'General Info',
        'Clerical Ability',
    ];

    const getCategoryIcon = (cat: Category) => {
        switch (cat) {
            case 'Numerical': return <Calculator size={18} />;
            case 'Verbal': return <Type size={18} />;
            case 'Analytical': return <BrainCircuit size={18} />;
            case 'General Info': return <Globe size={18} />;
            case 'Clerical Ability': return <FileText size={18} />;
            default: return <BookOpen size={18} />;
        }
    };

    const getCategoryColor = (cat: Category) => {
        switch (cat) {
            case 'Numerical': return 'text-blue-600 bg-blue-50 border-blue-200';
            case 'Verbal': return 'text-purple-600 bg-purple-50 border-purple-200';
            case 'Analytical': return 'text-amber-600 bg-amber-50 border-amber-200';
            case 'General Info': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
            case 'Clerical Ability': return 'text-slate-600 bg-slate-50 border-slate-200';
            default: return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    const filteredMaterials = STUDY_MATERIALS.filter(item => {
        const matchesCategory = filter === 'All' || item.category === filter;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.content.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-8 rounded-3xl mb-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2"></div>
                
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <BookOpen size={24} className="text-white" />
                        </div>
                        <span className="text-blue-100 font-medium tracking-wide text-sm uppercase">Reviewer</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 text-white">Study Notes</h1>
                    <p className="text-blue-100 max-w-xl text-lg">
                        Master key concepts with our curated cheat sheets, formulas, and quick guides.
                    </p>

                    {/* Search Bar */}
                    <div className="mt-6 relative max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={18} className="text-blue-200" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search topics, formulas, or keywords..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                        />
                    </div>
                </div>
            </div>

            {/* Category Filters */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border ${
                            filter === cat
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105'
                                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                        }`}
                    >
                        {cat !== 'All' && getCategoryIcon(cat as Category)}
                        {cat}
                    </button>
                ))}
            </div>

            {/* Content Grid */}
            {filteredMaterials.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search size={32} className="text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-700">No materials found</h3>
                    <p className="text-slate-500">Try adjusting your search or category filter.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMaterials.map((item) => (
                        <div 
                            key={item.id} 
                            className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full group"
                        >
                            <div className="p-6 flex-1">
                                <div className="flex items-start justify-between mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 border ${getCategoryColor(item.category)}`}>
                                        {getCategoryIcon(item.category)}
                                        {item.category}
                                    </span>
                                    {/* Optional: Add bookmark or other actions here */}
                                </div>
                                
                                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-indigo-600 transition-colors">
                                    {item.title}
                                </h3>
                                
                                <ul className="space-y-3">
                                    {item.content.map((point, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0 opacity-60"></div>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {item.tips && (
                                <div className="px-6 pb-6 mt-2">
                                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
                                        <Lightbulb size={20} className="text-amber-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">Pro Tip</span>
                                            <p className="text-sm text-amber-800 italic">
                                                {item.tips[0]}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
