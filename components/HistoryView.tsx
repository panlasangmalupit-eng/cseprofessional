import React, { useMemo, useState } from "react";
import { ExamResult } from "../types";
import {
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Search,
  Target,
  Trash2,
  Trophy,
  XCircle,
} from "lucide-react";

interface HistoryViewProps {
  results: ExamResult[];
  onBack: () => void;
  onReview: (result: ExamResult) => void;
  onResetHistory: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  results,
  onBack,
  onReview,
  onResetHistory,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLevel, setFilterLevel] = useState<string>("All");

  const filteredResults = useMemo(() => {
    return results.filter((r) => {
      const matchesSearch =
        new Date(r.date).toLocaleDateString().includes(searchTerm) ||
        r.level.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLevel =
        filterLevel === "All" || r.level === filterLevel;
      return matchesSearch && matchesLevel;
    });
  }, [results, searchTerm, filterLevel]);

  const stats = useMemo(() => {
    if (results.length === 0)
      return { total: 0, avgScore: 0, passed: 0, failed: 0 };

    const total = results.length;
    const avgScore = Math.round(
      results.reduce(
        (acc, r) => acc + (r.score / r.totalQuestions) * 100,
        0
      ) / total
    );
    const passed = results.filter(
      (r) => (r.score / r.totalQuestions) * 100 >= 80
    ).length;

    return { total, avgScore, passed, failed: total - passed };
  }, [results]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 animate-in fade-in duration-500 pb-24">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <button
            onClick={onBack}
            className="btn-back mb-4 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ChevronLeft size={20} /> Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Clock className="text-blue-600" size={32} />
            Exam History
          </h1>
          <p className="text-slate-600 mt-2">
            Track your progress and review your past performance.
          </p>
        </div>
        {results.length > 0 && (
          <button
            onClick={onResetHistory}
            className="flex items-center gap-2 px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors font-medium border border-red-200"
          >
            <Trash2 size={18} />
            Reset History
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-3">
            <FileText size={24} />
          </div>
          <div className="text-2xl font-bold text-slate-800">{stats.total}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Total Exams
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mb-3">
            <Target size={24} />
          </div>
          <div className="text-2xl font-bold text-slate-800">
            {stats.avgScore}%
          </div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Average Score
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-3">
            <Trophy size={24} />
          </div>
          <div className="text-2xl font-bold text-slate-800">
            {stats.passed}
          </div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Passed (80%+)
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-600 mb-3">
            <XCircle size={24} />
          </div>
          <div className="text-2xl font-bold text-slate-800">
            {stats.failed}
          </div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Needs Work
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
        <div className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-50">
          <div className="relative w-full md:w-64">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search date or level..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start">
            {["All", "Professional", "Sub-Professional"].map((level) => (
              <button
                key={level}
                onClick={() => setFilterLevel(level)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  filterLevel === level
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* List Content */}
        <div className="overflow-x-auto">
          {filteredResults.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-slate-300" />
              </div>
              <h3 className="text-lg font-semibold text-slate-700 mb-1">
                No results found
              </h3>
              <p className="text-sm">
                Try adjusting your filters or take an exam first.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile View: Cards */}
              <div className="block md:hidden space-y-4 p-4">
                {filteredResults.map((r) => {
                  const percentage = Math.round(
                    (r.score / r.totalQuestions) * 100
                  );
                  const isPassed = percentage >= 80;
                  return (
                    <div
                      key={r.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                            <Calendar size={18} />
                          </div>
                          <div>
                            <div className="font-medium text-slate-800 text-sm">
                              {new Date(r.date).toLocaleDateString(undefined, {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </div>
                            <div className="text-xs text-slate-500">
                              {new Date(r.date).toLocaleTimeString(undefined, {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                        </div>
                        {isPassed ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100 uppercase tracking-wide">
                            <CheckCircle size={10} /> Passed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold border border-slate-200 uppercase tracking-wide">
                            Failed
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                            r.level === "Professional"
                              ? "bg-purple-50 text-purple-700 border border-purple-100"
                              : "bg-orange-50 text-orange-700 border border-orange-100"
                          }`}
                        >
                          {r.level}
                        </span>
                        <div className="text-right">
                          <span className="text-sm font-bold text-slate-800 block">
                            {percentage}%
                          </span>
                          <span className="text-xs text-slate-500">
                            {r.score}/{r.totalQuestions}
                          </span>
                        </div>
                      </div>

                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                        <div
                          className={`h-full rounded-full ${
                            isPassed ? "bg-emerald-500" : "bg-amber-500"
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <button
                        onClick={() => onReview(r)}
                        className="w-full btn btn-outline-primary py-2 text-sm flex items-center justify-center gap-2"
                      >
                        <Eye size={16} /> Review Exam
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Desktop View: Table */}
              <table className="hidden md:table w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                    <th className="p-4 font-semibold">Date & Time</th>
                    <th className="p-4 font-semibold">Level</th>
                    <th className="p-4 font-semibold">Score</th>
                    <th className="p-4 font-semibold text-center">Status</th>
                    <th className="p-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredResults.map((r) => {
                    const percentage = Math.round(
                      (r.score / r.totalQuestions) * 100
                    );
                    const isPassed = percentage >= 80;
                    return (
                      <tr
                        key={r.id}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                              <Calendar size={18} />
                            </div>
                            <div>
                              <div className="font-medium text-slate-800">
                                {new Date(r.date).toLocaleDateString(undefined, {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })}
                              </div>
                              <div className="text-xs text-slate-500">
                                {new Date(r.date).toLocaleTimeString(undefined, {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              r.level === "Professional"
                                ? "bg-purple-50 text-purple-700 border border-purple-100"
                                : "bg-orange-50 text-orange-700 border border-orange-100"
                            }`}
                          >
                            {r.level}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  isPassed ? "bg-emerald-500" : "bg-amber-500"
                                }`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <span className="text-sm font-bold text-slate-700">
                              {percentage}%
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            {r.score} / {r.totalQuestions} items
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          {isPassed ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                              <CheckCircle size={12} /> PASSED
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200">
                              FAILED
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => onReview(r)}
                            className="btn btn-sm btn-outline-primary inline-flex items-center gap-2 hover:shadow-md transition-all"
                          >
                            <Eye size={16} />
                            <span className="hidden md:inline">Review</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
