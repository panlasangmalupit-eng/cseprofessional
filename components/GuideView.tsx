import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle, XCircle, AlertCircle, FileText, UserCheck, FileCheck, ClipboardCheck, Lightbulb, Clock } from 'lucide-react';

interface GuideViewProps {
  onBack: () => void;
}

export function GuideView({ onBack }: GuideViewProps) {
  return (
    <div className="relative w-full">
      {/* Decorative Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50 to-transparent" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-indigo-50/50 rounded-full blur-3xl" />
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-28 px-4 md:px-8 pt-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8 gap-2 md:gap-4">
            <button 
              onClick={onBack}
              className="group shrink-0 flex items-center gap-2 px-3 md:px-5 py-2.5 bg-white/90 backdrop-blur-sm border border-gray-200/60 shadow-sm hover:shadow-md text-gray-600 hover:text-blue-600 font-medium rounded-full transition-all duration-300 hover:bg-white"
            >
              <ArrowLeft size={18} className="transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="hidden md:inline">Back</span>
            </button>
            
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 text-center flex-1 min-w-0 px-2">
              Examinee's Guide
            </h1>
            
            {/* Invisible duplicate button to ensure perfect centering */}
            <div 
              className="invisible group shrink-0 flex items-center gap-2 px-3 md:px-5 py-2.5 border border-transparent pointer-events-none" 
              aria-hidden="true"
            >
              <ArrowLeft size={18} />
              <span className="hidden md:inline">Back</span>
            </div>
          </div>

          <div className="space-y-8">
            {/* Header Card */}
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-blue-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full opacity-50" />
              <div className="flex items-start gap-6 relative z-10">
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200 transform rotate-3">
                  <BookOpen size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">Civil Service Examination - Pen and Paper Test (CSE-PPT)</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    This comprehensive guide covers everything you need to know about the Career Service Examination, 
                    from qualifications and application to exam day tips.
                  </p>
                </div>
              </div>
            </div>

            {/* Qualifications */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <UserCheck size={20} className="text-blue-500" />
            Who Can Apply?
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle size={16} className="text-blue-500 mt-1 shrink-0" />
                <span>Filipino citizen</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle size={16} className="text-blue-500 mt-1 shrink-0" />
                <span>At least 18 years old on the date of filing of application</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle size={16} className="text-blue-500 mt-1 shrink-0" />
                <span>Of good moral character</span>
              </li>
            </ul>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle size={16} className="text-blue-500 mt-1 shrink-0" />
                <span>Has not been convicted by final judgment of an offense or crime involving moral turpitude</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle size={16} className="text-blue-500 mt-1 shrink-0" />
                <span>Has not been dishonorably discharged from military service or dismissed for cause from any civilian position in the government</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Application Requirements */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileCheck size={20} className="text-indigo-500" />
            Application Requirements
          </h3>
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="font-semibold text-gray-800 mb-2">1. Fully Accomplished Application Form</h4>
              <p className="text-sm text-gray-600">CS Form No. 100 (Revised September 2016). Do not sign the signature and thumbprint box yet; this must be done in front of the CSC processor.</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="font-semibold text-gray-800 mb-2">2. ID Pictures (4 pieces)</h4>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside ml-2">
                <li>Philippine Passport size (4.5 cm x 3.5 cm)</li>
                <li>Colored with WHITE background</li>
                <li>Taken within the last 3 months</li>
                <li>Standard close-up shot (shoulders to head)</li>
                <li>Neutral facial expression, both ears visible</li>
                <li><strong>IMPORTANT:</strong> Handwritten name tag (First Name, Middle Initial, Last Name, Extension Name) and signature over printed name.</li>
              </ul>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="font-semibold text-gray-800 mb-2">3. Valid ID (Original and Photocopy)</h4>
              <p className="text-sm text-gray-600 mb-2">Accepted IDs:</p>
              <div className="flex flex-wrap gap-2">
                {['Driver\'s License', 'Passport', 'PRC ID', 'SSS ID', 'GSIS ID', 'Voter\'s ID', 'BIR/TIN ID', 'PhilHealth ID', 'Postal ID', 'PhilID'].map(id => (
                  <span key={id} className="bg-white px-2 py-1 rounded border border-gray-200 text-xs text-gray-600">{id}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scope of Examination */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="w-8 h-8 flex items-center justify-center bg-indigo-100 text-indigo-600 rounded-lg text-sm font-bold">Pro</span>
              Professional Level
            </h3>
            <p className="text-xs text-indigo-600 mb-4 font-semibold">In English and Filipino</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                <span>Vocabulary</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                <span>Grammar and Correct Usage</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                <span>Paragraph Organization</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                <span>Reading Comprehension</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                <span>Analogy</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                <span>Logic</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                <span>Numerical Reasoning</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="w-8 h-8 flex items-center justify-center bg-purple-100 text-purple-600 rounded-lg text-sm font-bold">Sub</span>
              Sub-Professional Level
            </h3>
            <p className="text-xs text-purple-600 mb-4 font-semibold">In English and Filipino</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                <span>Vocabulary</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                <span>Grammar and Correct Usage</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                <span>Paragraph Organization</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                <span>Reading Comprehension</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                <span>Spelling</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                <span>Clerical Operations</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                <span>Numerical Reasoning</span>
              </li>
            </ul>
          </div>
        </div>

        {/* General Information (Both Levels) */}
        <div className="bg-gradient-to-r from-slate-50 to-gray-50 p-6 rounded-2xl border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3">General Information (Both Levels)</h3>
          <p className="text-gray-600 mb-4 text-sm">General information items on the following:</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-200">
              <FileText size={18} className="text-slate-500 shrink-0" />
              <span className="text-sm font-medium text-gray-700">Philippine Constitution</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-200">
              <FileText size={18} className="text-slate-500 shrink-0" />
              <span className="text-sm font-medium text-gray-700">Code of Conduct and Ethical Standards for Public Officials and Employees (R.A. No. 6713)</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-200">
              <FileText size={18} className="text-slate-500 shrink-0" />
              <span className="text-sm font-medium text-gray-700">Peace and Human Rights Issues and Concepts</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-200">
              <FileText size={18} className="text-slate-500 shrink-0" />
              <span className="text-sm font-medium text-gray-700">Environment Management and Protection</span>
            </div>
          </div>
        </div>

        {/* Exam Schedule & Duration */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock size={20} className="text-blue-600" />
            Exam Schedule & Duration
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700 font-bold">
                <tr>
                  <th className="p-3 rounded-tl-lg">Reference</th>
                  <th className="p-3 text-indigo-700">Professional Level</th>
                  <th className="p-3 rounded-tr-lg text-purple-700">Sub-Professional Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-3 font-medium text-gray-600">No. of Test Items</td>
                  <td className="p-3 font-bold text-gray-900">170</td>
                  <td className="p-3 font-bold text-gray-900">165</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-gray-600">Time Limit</td>
                  <td className="p-3 text-gray-800">3 hours, 10 mins</td>
                  <td className="p-3 text-gray-800">2 hours, 40 mins</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-gray-600">Test Proper</td>
                  <td className="p-3 text-gray-800">8 a.m. to 11:10 a.m.</td>
                  <td className="p-3 text-gray-800">8 a.m. to 10:40 a.m.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-xs rounded-lg border border-blue-100">
            <strong>Time Required for Pre and Post Examination Activities/Documentation:</strong> Approximately one hour before and one hour after the test proper.
          </div>
        </div>

        {/* The Answer Sheet */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText size={20} className="text-pink-500" />
            The Answer Sheet
          </h3>
          <div className="space-y-4">
            <p className="text-gray-600 leading-relaxed">
              The Civil Service Exam uses an <strong>Optical Mark Reader (OMR)</strong> answer sheet. 
              This is machine-scored, so proper handling is critical to ensure your answers are counted.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-pink-50 p-4 rounded-lg border border-pink-100">
                <h4 className="font-bold text-pink-800 mb-2 text-sm">Do's</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle size={14} className="text-green-600 mt-1 shrink-0" />
                    <span>Use <strong>BLACK BALLPEN</strong> only.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={14} className="text-green-600 mt-1 shrink-0" />
                    <span>Shade the circle <strong>completely</strong> and heavily.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={14} className="text-green-600 mt-1 shrink-0" />
                    <span>Check the item number on the sheet against the test booklet.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={14} className="text-green-600 mt-1 shrink-0" />
                    <span>Handle the sheet with care. Do not fold or crumple.</span>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                <h4 className="font-bold text-red-800 mb-2 text-sm">Don'ts</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <XCircle size={14} className="text-red-600 mt-1 shrink-0" />
                    <span>Do NOT use sign pens, fountain pens, or friction pens.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle size={14} className="text-red-600 mt-1 shrink-0" />
                    <span>Do NOT make any stray marks on the sheet.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle size={14} className="text-red-600 mt-1 shrink-0" />
                    <span>Avoid erasures. If unavoidable, erase cleanly (though discouraged).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle size={14} className="text-red-600 mt-1 shrink-0" />
                    <span>Do NOT fold or wet the answer sheet.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Passing Grade */}
        <div className="bg-green-50 border border-green-100 p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-full text-green-600">
            <CheckCircle size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-green-900">Passing Grade</h3>
            <p className="text-green-700">
              To pass the test, an examinee should get a general rating of at least <strong>80.00%</strong>.
              <br/>
              <span className="text-sm mt-1 block text-green-600 opacity-90">
                This applies to both Professional and Sub-Professional levels. There is no quota; everyone who reaches 80% passes.
              </span>
            </p>
          </div>
        </div>

        {/* What to Bring & What NOT to Bring */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Bring */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2 text-green-600">
              <ClipboardCheck size={20} />
              What to Bring
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 shrink-0"></span>
                <span>Application Receipt (CS Form No. 100) with picture</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 shrink-0"></span>
                <span>Valid ID (Driver's License, Passport, PRC ID, SSS ID, GSIS ID, Voter's ID, etc.)</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 shrink-0"></span>
                <span>Black Ballpen/s (Use of sign pen or other colors is not allowed)</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 shrink-0"></span>
                <span>Water/Alcohol (in transparent container)</span>
              </li>
            </ul>
          </div>

          {/* Don't Bring */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2 text-red-600">
              <XCircle size={20} />
              Prohibited Items
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                <span>Calculators (except for certain positions/exams where specified)</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                <span>Cellular phones, smartwatches, tablets, and other gadgets</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                <span>Review materials, books, and notes</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></span>
                <span>Cameras and video recorders</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Anti-Cheating Law */}
        <div className="bg-red-50 border border-red-200 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
            <AlertCircle size={20} />
            Republic Act No. 9416 (Anti-Cheating Law)
          </h3>
          <p className="text-red-700 mb-4 text-sm leading-relaxed">
            The Civil Service Commission strictly enforces the <strong>Anti-Cheating Law</strong>. Any form of cheating, including impersonation, use of "codigo" or leakage, and possession of prohibited gadgets, is a criminal offense.
          </p>
          <div className="bg-white/60 p-4 rounded-lg border border-red-100">
            <h4 className="font-bold text-red-900 text-sm mb-2">Penalties for Violators:</h4>
            <ul className="space-y-2 text-sm text-red-800">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                <span><strong>Imprisonment</strong> of not less than six (6) years and one (1) day but not more than twelve (12) years.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                <span><strong>Perpetual disqualification</strong> from holding public office and from taking any civil service examination.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                <span>Cancellation of eligibility (if any) and forfeiture of benefits.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Exam Tips */}
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-2xl border border-amber-100">
          <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
            <Lightbulb size={20} />
            Tips for Passing the Exam
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex gap-3">
                <span className="font-bold text-amber-600">1.</span>
                <p className="text-sm text-gray-700"><strong>Time Management is Key.</strong> Don't get stuck on difficult questions. Skip them and come back later if you have time.</p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-amber-600">2.</span>
                <p className="text-sm text-gray-700"><strong>Shade Properly.</strong> Ensure the circle is fully shaded. Avoid erasures as much as possible.</p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-amber-600">3.</span>
                <p className="text-sm text-gray-700"><strong>Guess Intelligently.</strong> There is no penalty for wrong answers. Never leave an item blank!</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex gap-3">
                <span className="font-bold text-amber-600">4.</span>
                <p className="text-sm text-gray-700"><strong>Read Instructions Carefully.</strong> Failing to follow instructions (e.g., "Select the best answer") is a common mistake.</p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-amber-600">5.</span>
                <p className="text-sm text-gray-700"><strong>Review General Info.</strong> Don't ignore the Philippine Constitution and RA 6713. These are easy points if you memorize them.</p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-amber-600">6.</span>
                <p className="text-sm text-gray-700"><strong>Sleep Well.</strong> A well-rested brain performs significantly better than a cramming one.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Reminders */}
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <AlertCircle size={20} />
            Final Reminders
          </h3>
          <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
            <p>
              <strong>• Be Punctual.</strong> Gates usually close at 7:30 AM. Late examinees will not be admitted.
            </p>
            <p>
              <strong>• Wear Proper Attire.</strong> Sleeveless shirt/blouse, shorts/short pants, and slippers are NOT allowed. Smart casual is recommended.
            </p>
            <p>
              <strong>• Visit the Venue Ahead.</strong> It is advisable to visit the school/testing venue a day before the examination to be familiar with the location.
            </p>
          </div>
        </div>

          </div>
        </div>
      </div>
    </div>
  );
}
