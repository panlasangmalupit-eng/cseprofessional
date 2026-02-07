import {
  ArrowLeft,
  Book,
  BookOpen,
  CheckSquare,
  ChevronRight,
  Layers,
  Link,
  Search,
  Type,
} from "lucide-react";
import React, { useState } from "react";

interface EnglishLessonViewProps {
  onBack: () => void;
}

type LessonCategory =
  | "Grammar"
  | "Vocabulary"
  | "Reading"
  | "Organization"
  | "Analogy"
  | "Correct Usage";

interface Lesson {
  id: string;
  title: string;
  description: string;
  category: LessonCategory;
  content: React.ReactNode;
}

const STATIC_LESSONS: Lesson[] = [
  {
    id: "grammar-basic-1",
    title: "Parts of Speech",
    description: "The 8 building blocks of the English language.",
    category: "Grammar",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Every word in a sentence has a job. These jobs are called Parts of
          Speech.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse border border-slate-200">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="p-3 border border-slate-200">Part</th>
                <th className="p-3 border border-slate-200">Function</th>
                <th className="p-3 border border-slate-200">Examples</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3 font-medium text-indigo-700">Noun</td>
                <td className="p-3">Person, place, thing, idea</td>
                <td className="p-3 text-slate-600">
                  Cat (Animal), Philippines (Place), Love (Concept)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-indigo-700">Pronoun</td>
                <td className="p-3">Replaces a noun</td>
                <td className="p-3 text-slate-600">
                  He (Male), She (Female), It (Object), They (Group)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-indigo-700">Verb</td>
                <td className="p-3">Action or state of being</td>
                <td className="p-3 text-slate-600">
                  Run (Action), Is (State), Study (Process)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-indigo-700">Adjective</td>
                <td className="p-3">Describes a noun</td>
                <td className="p-3 text-slate-600">
                  Blue (Color), Big (Size), Happy (Emotion)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-indigo-700">Adverb</td>
                <td className="p-3">Describes a verb/adj/adv</td>
                <td className="p-3 text-slate-600">
                  Quickly (Speed), Very (Degree), Well (Manner)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-indigo-700">Preposition</td>
                <td className="p-3">Shows relationship/position</td>
                <td className="p-3 text-slate-600">
                  In (Location), On (Surface), At (Point), Under (Position)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-indigo-700">Conjunction</td>
                <td className="p-3">Joins words or sentences</td>
                <td className="p-3 text-slate-600">
                  And (Addition), But (Contrast), Or (Option), Because (Reason)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-indigo-700">
                  Interjection
                </td>
                <td className="p-3">Expresses strong emotion</td>
                <td className="p-3 text-slate-600">
                  Wow! (Surprise), Ouch! (Pain), Hey! (Attention)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "grammar-basic-1b",
    title: "Nouns & Pluralization",
    description: "Rules for making nouns plural (s, es, ies, ves).",
    category: "Grammar",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Most nouns add <strong>-s</strong> to become plural, but there are
          important rules for special endings.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
            <h4 className="font-bold text-slate-800 mb-2">Rule 1: Add -es</h4>
            <p className="text-sm text-slate-600 mb-2">
              For words ending in{" "}
              <span className="font-mono text-indigo-600">s, x, z, ch, sh</span>
              .
            </p>
            <ul className="text-sm text-slate-700 space-y-1">
              <li>
                Bus → Bus<strong className="text-green-600">es</strong>
              </li>
              <li>
                Box → Box<strong className="text-green-600">es</strong>
              </li>
              <li>
                Watch → Watch<strong className="text-green-600">es</strong>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
            <h4 className="font-bold text-slate-800 mb-2">Rule 2: Ends in Y</h4>
            <p className="text-sm text-slate-600 mb-2">
              Consonant + Y: Change Y to{" "}
              <strong className="text-green-600">i</strong> and add{" "}
              <strong className="text-green-600">es</strong>.
            </p>
            <ul className="text-sm text-slate-700 space-y-1 mb-3">
              <li>
                Baby → Bab<strong className="text-green-600">ies</strong>
              </li>
              <li>
                City → Cit<strong className="text-green-600">ies</strong>
              </li>
            </ul>
            <p className="text-sm text-slate-600 mb-2">
              Vowel + Y: Just add <strong className="text-green-600">s</strong>.
            </p>
            <ul className="text-sm text-slate-700 space-y-1">
              <li>
                Toy → Toy<strong className="text-green-600">s</strong>
              </li>
              <li>
                Key → Key<strong className="text-green-600">s</strong>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
            <h4 className="font-bold text-slate-800 mb-2">
              Rule 3: Ends in F or FE
            </h4>
            <p className="text-sm text-slate-600 mb-2">
              Change F to <strong className="text-green-600">v</strong> and add{" "}
              <strong className="text-green-600">es</strong>.
            </p>
            <ul className="text-sm text-slate-700 space-y-1">
              <li>
                Leaf → Lea<strong className="text-green-600">ves</strong>
              </li>
              <li>
                Life → Li<strong className="text-green-600">ves</strong>
              </li>
              <li className="text-xs text-slate-500 mt-1">
                Exception: Roofs, Chiefs
              </li>
            </ul>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
            <h4 className="font-bold text-slate-800 mb-2">
              Rule 4: Irregular Nouns
            </h4>
            <p className="text-sm text-slate-600 mb-2">
              These words change completely or stay the same.
            </p>
            <ul className="text-sm text-slate-700 space-y-1">
              <li>
                Child → <strong className="text-indigo-600">Children</strong>
              </li>
              <li>
                Mouse → <strong className="text-indigo-600">Mice</strong>
              </li>
              <li>
                Sheep → <strong className="text-indigo-600">Sheep</strong> (No
                change)
              </li>
              <li>
                Tooth → <strong className="text-indigo-600">Teeth</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">
            Practice Drill: Tense Consistency
          </h4>
          <div className="space-y-3">
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                1. She{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (cooks/cooked) dinner when the phone rang.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">
                  Answer: was cooking
                </span>{" "}
                (Past Progressive - interrupted action).
              </p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                2. By the time we arrived, the movie{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (start/started/had started).
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">
                  Answer: had started
                </span>{" "}
                (Past Perfect - happened before another past action).
              </p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                3. Every morning, he{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (drink/drinks) coffee.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">Answer: drinks</span>{" "}
                (Simple Present - habit).
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "grammar-basic-2",
    title: "Articles (A, An, The)",
    description: "Rules for using A vs. An, and The.",
    category: "Grammar",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Articles are small words that define a noun as specific or unspecific.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg">
            <h4 className="font-bold text-orange-800 mb-2">
              Indefinite (A / An)
            </h4>
            <p className="text-sm text-slate-600 mb-2">
              Used for non-specific items (any one of a group).
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <strong className="text-orange-700">A</strong> + Consonant{" "}
                <span className="underline">Sound</span>
                <br />
                <span className="text-slate-500">
                  Examples: A dog, A university ("y" sound)
                </span>
              </li>
              <li>
                <strong className="text-orange-700">An</strong> + Vowel{" "}
                <span className="underline">Sound</span>
                <br />
                <span className="text-slate-500">
                  Examples: An apple, An hour ("h" is silent)
                </span>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <h4 className="font-bold text-blue-800 mb-2">Definite (The)</h4>
            <p className="text-sm text-slate-600 mb-2">
              Used for specific items that both speaker and listener know.
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <strong className="text-blue-700">The</strong> + Specific Noun
                <br />
                <span className="text-slate-500">
                  Example: "Give me <span className="underline">the</span> red
                  book." (Not just any book)
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg">
          <h4 className="font-bold text-slate-800 mb-2">Quick Test</h4>
          <ul className="space-y-1 text-sm text-slate-700">
            <li>
              1. It is <strong className="text-green-600">an</strong> honor to
              meet you. (Silent H)
            </li>
            <li>
              2. He is <strong className="text-green-600">a</strong> European
              citizen. ("Y" sound)
            </li>
            <li>
              3. Please close <strong className="text-green-600">the</strong>{" "}
              door. (Specific door)
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "grammar-basic-3",
    title: "Sentence Structure",
    description: "Subject, Predicate, and common errors (Fragments/Run-ons).",
    category: "Grammar",
    content: (
      <div className="space-y-4">
        <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
          <h4 className="font-bold text-slate-800 mb-2">Basic Parts</h4>
          <p className="text-slate-700 text-sm mb-1">
            <strong className="text-indigo-600">Subject:</strong> Who or what
            the sentence is about.
          </p>
          <p className="text-slate-700 text-sm">
            <strong className="text-indigo-600">Predicate:</strong> What the
            subject does or is.
          </p>
          <div className="mt-3 bg-slate-50 p-2 rounded text-sm text-center">
            <span className="text-blue-600 font-bold">The cat</span> (Subject) +{" "}
            <span className="text-green-600 font-bold">slept on the mat</span>{" "}
            (Predicate).
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
            <h4 className="font-bold text-red-800 mb-2">Error: Fragment</h4>
            <p className="text-xs text-red-900 mb-2">
              Incomplete thought. Missing subject or verb.
            </p>
            <p className="text-sm text-slate-700">
              ❌ "Because it was raining."
            </p>
            <p className="text-sm text-slate-700">
              ✅ "We stayed inside because it was raining."
            </p>
          </div>
          <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
            <h4 className="font-bold text-red-800 mb-2">Error: Run-on</h4>
            <p className="text-xs text-red-900 mb-2">
              Two sentences joined without punctuation.
            </p>
            <p className="text-sm text-slate-700">
              ❌ "I love math it is fun."
            </p>
            <p className="text-sm text-slate-700">
              ✅ "I love math; it is fun."
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "grammar-1",
    title: "Subject-Verb Agreement",
    description: "Rules for matching subjects with their correct verb forms.",
    category: "Grammar",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700 leading-relaxed">
          <strong>Basic Rule:</strong> A singular subject requires a singular
          verb; a plural subject requires a plural verb.
        </p>
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-2">Examples:</h4>
          <ul className="list-disc list-inside space-y-1 text-slate-700">
            <li>
              The <span className="text-green-600 font-medium">dog chases</span>{" "}
              the cat. (Singular)
            </li>
            <li>
              The <span className="text-green-600 font-medium">dogs chase</span>{" "}
              the cat. (Plural)
            </li>
          </ul>
        </div>
        <p className="text-slate-700 leading-relaxed">
          <strong>Compound Subjects:</strong> Subjects joined by "and" usually
          take a plural verb.
        </p>
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <ul className="list-disc list-inside space-y-1 text-slate-700">
            <li>
              The ranger <span className="font-medium">and</span> the camper{" "}
              <span className="text-green-600 font-medium">see</span> the bear.
            </li>
          </ul>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">
            Practice Drill: Choose the Correct Verb
          </h4>
          <div className="space-y-3">
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                1. The bouquet of yellow roses{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (lend/lends) color to the room.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">Answer: lends</span>{" "}
                (Subject is "bouquet", not "roses").
              </p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                2. Either my shoes or your coat{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (is/are) always on the floor.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">Answer: is</span>{" "}
                (With "or", verb agrees with the closer subject: "coat").
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "grammar-2",
    title: "Prepositions",
    description: "Understanding in, on, at, by, and other prepositions.",
    category: "Grammar",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700 leading-relaxed">
          Prepositions show the relationship between a noun (or pronoun) and
          other words in a sentence.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <h4 className="font-semibold text-blue-800 mb-2">
              AT (Specific Point)
            </h4>
            <ul className="list-disc list-inside text-sm text-blue-700">
              <li>at 5:00 PM (Time)</li>
              <li>at the corner (Place)</li>
              <li>at home</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <h4 className="font-semibold text-green-800 mb-2">
              ON (Surface/Day)
            </h4>
            <ul className="list-disc list-inside text-sm text-green-700">
              <li>on Monday (Day)</li>
              <li>on the table (Surface)</li>
              <li>on the bus</li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
            <h4 className="font-semibold text-purple-800 mb-2">
              IN (Enclosed/Period)
            </h4>
            <ul className="list-disc list-inside text-sm text-purple-700">
              <li>in 2024 (Year)</li>
              <li>in the room (Enclosed)</li>
              <li>in the morning</li>
            </ul>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
            <h4 className="font-semibold text-orange-800 mb-2">
              Common Collocations
            </h4>
            <ul className="list-disc list-inside text-sm text-orange-700">
              <li>
                Interested <strong>in</strong>
              </li>
              <li>
                Good <strong>at</strong>
              </li>
              <li>
                Afraid <strong>of</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 bg-slate-100 rounded-lg">
          <h4 className="font-bold text-slate-800 mb-2">Test Yourself</h4>
          <p className="text-slate-700 leading-relaxed italic">
            "I will meet you <strong className="text-indigo-600">at</strong> the
            coffee shop <strong className="text-indigo-600">on</strong> Monday{" "}
            <strong className="text-indigo-600">in</strong> the afternoon."
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "grammar-3",
    title: "Pronoun-Antecedent Agreement",
    description:
      "Ensuring pronouns match the nouns they replace in number and gender.",
    category: "Grammar",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700 leading-relaxed">
          An <strong>antecedent</strong> is the word that a pronoun refers to.
          They must agree in number (singular/plural) and person.
        </p>
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <h4 className="font-semibold text-amber-800 mb-2">
            Common Mistake: Indefinite Pronouns
          </h4>
          <p className="text-sm text-amber-900 mb-2">
            Words like <em>everyone, everybody, someone, nobody</em> are{" "}
            <strong>singular</strong>.
          </p>
          <ul className="list-none space-y-2 text-sm">
            <li className="flex gap-2">
              <span className="text-red-500 font-bold">❌</span>
              <span className="text-slate-600">
                Everyone must bring <strong>their</strong> ID.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-green-600 font-bold">✅</span>
              <span className="text-slate-800">
                Everyone must bring <strong>his or her</strong> ID.
              </span>
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "grammar-4",
    title: "Verb Tenses",
    description: "Simple, Perfect, and Progressive tenses with time markers.",
    category: "Grammar",
    content: (
      <div className="space-y-6">
        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
          <h4 className="font-bold text-slate-800 text-lg mb-2">
            1. Simple Tenses
          </h4>
          <p className="text-sm text-slate-600 mb-3">
            Used for facts, habits, or completed actions.
          </p>
          <div className="grid gap-3">
            <div className="bg-slate-50 p-3 rounded-lg border-l-4 border-blue-500">
              <span className="font-bold text-slate-800 block text-sm">
                Simple Present
              </span>
              <p className="text-sm text-slate-700 italic">
                "She <span className="text-blue-600 font-bold">walks</span> to
                school every day."
              </p>
              <p className="text-sm text-slate-700 italic mt-1">
                "The sun <span className="text-blue-600 font-bold">rises</span>{" "}
                in the east." (Fact)
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Rule: Base form (or +s/es for singular).
              </p>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border-l-4 border-blue-500">
              <span className="font-bold text-slate-800 block text-sm">
                Simple Past
              </span>
              <p className="text-sm text-slate-700 italic">
                "She <span className="text-blue-600 font-bold">walked</span> to
                school yesterday."
              </p>
              <p className="text-sm text-slate-700 italic mt-1">
                "They <span className="text-blue-600 font-bold">ate</span> lunch
                an hour ago."
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Rule: Base form +ed (or irregular form).
              </p>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border-l-4 border-blue-500">
              <span className="font-bold text-slate-800 block text-sm">
                Simple Future
              </span>
              <p className="text-sm text-slate-700 italic">
                "She <span className="text-blue-600 font-bold">will walk</span>{" "}
                to school tomorrow."
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Rule: will + base form.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl shadow-sm">
          <h4 className="font-bold text-indigo-900 text-lg mb-3">
            🕒 Time Signal Words (Clues)
          </h4>
          <p className="text-sm text-indigo-800 mb-3">
            Look for these words to know which tense to use!
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse bg-white rounded-lg overflow-hidden">
              <thead className="bg-indigo-100 text-indigo-900">
                <tr>
                  <th className="p-3 border-b border-indigo-200">Tense</th>
                  <th className="p-3 border-b border-indigo-200">
                    Signal Words
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-100">
                <tr>
                  <td className="p-3 font-medium">Simple Present</td>
                  <td className="p-3">
                    Every day, usually, often, always, sometimes, generally
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Simple Past</td>
                  <td className="p-3">
                    Yesterday, last week, ago, in 1999, previously
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Present Perfect</td>
                  <td className="p-3">
                    Since, for, already, yet, just, recently, lately
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Future</td>
                  <td className="p-3">
                    Tomorrow, next week, soon, later, in the future
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
          <h4 className="font-bold text-slate-800 text-lg mb-2">
            2. Perfect Tenses
          </h4>
          <p className="text-sm text-slate-600 mb-3">
            Actions completed before another point in time. Key word:{" "}
            <em>Have/Has/Had</em>.
          </p>
          <div className="grid gap-3">
            <div className="bg-amber-50 p-3 rounded-lg border-l-4 border-amber-500">
              <span className="font-bold text-slate-800 block text-sm">
                Present Perfect
              </span>
              <p className="text-sm text-slate-700 italic">
                "She{" "}
                <span className="text-amber-600 font-bold">has walked</span>{" "}
                three miles already."
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Usage: Started in past, continues to now OR undefined time.
              </p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg border-l-4 border-amber-500">
              <span className="font-bold text-slate-800 block text-sm">
                Past Perfect
              </span>
              <p className="text-sm text-slate-700 italic">
                "She{" "}
                <span className="text-amber-600 font-bold">had walked</span>{" "}
                home before it rained."
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Usage: Action A happened before Action B (past).
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
          <h4 className="font-bold text-slate-800 text-lg mb-2">
            3. Progressive (Continuous) Tenses
          </h4>
          <p className="text-sm text-slate-600 mb-3">
            Ongoing actions. Key: <em>-ing</em> verb.
          </p>
          <div className="grid gap-3">
            <div className="bg-emerald-50 p-3 rounded-lg border-l-4 border-emerald-500">
              <span className="font-bold text-slate-800 block text-sm">
                Present Progressive
              </span>
              <p className="text-sm text-slate-700 italic">
                "She{" "}
                <span className="text-emerald-600 font-bold">is walking</span>{" "}
                right now."
              </p>
            </div>
            <div className="bg-emerald-50 p-3 rounded-lg border-l-4 border-emerald-500">
              <span className="font-bold text-slate-800 block text-sm">
                Past Progressive
              </span>
              <p className="text-sm text-slate-700 italic">
                "She{" "}
                <span className="text-emerald-600 font-bold">was walking</span>{" "}
                when you called."
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">
            Practice Drill: Tense Consistency
          </h4>
          <div className="space-y-3">
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                1. She{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (cooks/cooked) dinner when the phone rang.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">
                  Answer: was cooking
                </span>{" "}
                (Past Progressive - interrupted action).
              </p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                2. By the time we arrived, the movie{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (start/started/had started).
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">
                  Answer: had started
                </span>{" "}
                (Past Perfect - happened before another past action).
              </p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                3. Every morning, he{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (drink/drinks) coffee.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">Answer: drinks</span>{" "}
                (Simple Present - habit).
              </p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                4. I{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (lived/have lived) here since 2010.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">
                  Answer: have lived
                </span>{" "}
                (Present Perfect - started in past, continues to now).
              </p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
              <p className="text-slate-700 mb-2">
                5. Last night, we{" "}
                <span className="inline-block w-16 border-b border-slate-300 text-center text-transparent">
                  ____
                </span>{" "}
                (go/went) to the cinema.
              </p>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-green-600">Answer: went</span>{" "}
                (Simple Past - specific completed time "Last night").
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "vocab-1",
    title: "Commonly Confused Words",
    description: "Accept vs. Except, Affect vs. Effect, and more.",
    category: "Vocabulary",
    content: (
      <div className="space-y-4">
        <div className="space-y-4">
          <div className="border-b border-slate-100 pb-4">
            <h4 className="font-bold text-slate-800 mb-2">Accept vs. Except</h4>
            <p className="text-slate-600 mb-1">
              <strong className="text-indigo-600">Accept</strong> (verb): to
              receive or agree to.
            </p>
            <p className="text-slate-600">
              <strong className="text-indigo-600">Except</strong> (preposition):
              excluding.
            </p>
          </div>
          <div className="border-b border-slate-100 pb-4">
            <h4 className="font-bold text-slate-800 mb-2">Affect vs. Effect</h4>
            <p className="text-slate-600 mb-1">
              <strong className="text-indigo-600">Affect</strong> (verb): to
              influence.
            </p>
            <p className="text-slate-600">
              <strong className="text-indigo-600">Effect</strong> (noun): the
              result.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">Its vs. It's</h4>
            <p className="text-slate-600 mb-1">
              <strong className="text-indigo-600">Its</strong>: possessive form
              of it.
            </p>
            <p className="text-slate-600">
              <strong className="text-indigo-600">It's</strong>: contraction of
              "it is".
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "vocab-2",
    title: "Context Clues",
    description:
      "How to guess the meaning of unknown words using surrounding text.",
    category: "Vocabulary",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Don't stop when you see a hard word. Look for clues!
        </p>
        <div className="grid gap-3">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <strong className="text-slate-800 block mb-1">
              1. Definition Clues
            </strong>
            <p className="text-sm text-slate-600">
              The word is defined directly. <br />
              <em>
                "The <strong>arbitrator</strong>, a neutral third party, settled
                the dispute."
              </em>
            </p>
            <div className="mt-2 text-xs bg-white p-2 rounded border border-slate-100">
              <strong>Try it:</strong> "A <strong>scapel</strong>, a small sharp
              knife used by surgeons, was on the tray."
              <br />
              <span className="text-green-600">
                Meaning: Small sharp knife.
              </span>
            </div>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <strong className="text-slate-800 block mb-1">
              2. Synonym Clues
            </strong>
            <p className="text-sm text-slate-600">
              A similar word is used nearby. <br />
              <em>
                "He was <strong>furious</strong>; he had never been so angry."
              </em>
            </p>
            <div className="mt-2 text-xs bg-white p-2 rounded border border-slate-100">
              <strong>Try it:</strong> "It was an <strong>idyllic</strong> day -
              sunny, warm, and peaceful."
              <br />
              <span className="text-green-600">Meaning: Peaceful/Perfect.</span>
            </div>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <strong className="text-slate-800 block mb-1">
              3. Contrast Clues
            </strong>
            <p className="text-sm text-slate-600">
              An opposite word is used (look for but, however). <br />
              <em>
                "She is usually <strong>loquacious</strong>, but today she is
                quiet."
              </em>{" "}
              (Loquacious = Talkative)
            </p>
            <div className="mt-2 text-xs bg-white p-2 rounded border border-slate-100">
              <strong>Try it:</strong> "The hero was <strong>valiant</strong>,
              unlike the coward who ran away."
              <br />
              <span className="text-green-600">
                Meaning: Brave (opposite of coward).
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "vocab-3",
    title: "Roots and Affixes",
    description: "Decoding words using prefixes, suffixes, and root words.",
    category: "Vocabulary",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Many English words come from Latin or Greek. Knowing the parts helps
          you guess the meaning.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
            <h4 className="font-bold text-indigo-800 mb-2">Common Prefixes</h4>
            <p className="text-xs text-indigo-600 mb-2">
              (Added to the beginning)
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>
                <strong className="text-indigo-700">Bene-</strong> (Good):{" "}
                <em>Benefit, Benevolent</em>
              </li>
              <li>
                <strong className="text-indigo-700">Mal-</strong> (Bad):{" "}
                <em>Malnutrition, Malice</em>
              </li>
              <li>
                <strong className="text-indigo-700">Re-</strong> (Again):{" "}
                <em>Review, Return</em>
              </li>
              <li>
                <strong className="text-indigo-700">Pre-</strong> (Before):{" "}
                <em>Preview, Predict</em>
              </li>
              <li>
                <strong className="text-indigo-700">Un-/Dis-</strong> (Not):{" "}
                <em>Unhappy, Disagree</em>
              </li>
            </ul>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
            <h4 className="font-bold text-purple-800 mb-2">Common Roots</h4>
            <p className="text-xs text-purple-600 mb-2">(The main part)</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>
                <strong className="text-purple-700">Chron</strong> (Time):{" "}
                <em>Chronology, Synchronize</em>
              </li>
              <li>
                <strong className="text-purple-700">Bio</strong> (Life):{" "}
                <em>Biology, Biography</em>
              </li>
              <li>
                <strong className="text-purple-700">Geo</strong> (Earth):{" "}
                <em>Geography, Geology</em>
              </li>
              <li>
                <strong className="text-purple-700">Spec</strong> (Look):{" "}
                <em>Inspect, Spectator</em>
              </li>
              <li>
                <strong className="text-purple-700">Dict</strong> (Speak):{" "}
                <em>Dictate, Predict</em>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg">
          <h4 className="font-bold text-slate-800 mb-2">
            Practice: Decode the Word
          </h4>
          <p className="text-sm text-slate-700 mb-1">
            Word: <strong>Benevolent</strong>
          </p>
          <p className="text-sm text-slate-600 mb-3">
            Parts: <span className="text-indigo-600 font-bold">Bene</span>{" "}
            (Good) + <span className="text-purple-600 font-bold">Vol</span>{" "}
            (Wish/Will)
          </p>
          <p className="text-sm text-green-700 font-medium">
            Meaning: Wishing good things for others; kind.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "vocab-4",
    title: "Idiomatic Expressions",
    description: "Understanding common figurative phrases.",
    category: "Vocabulary",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Idioms are phrases where the meaning isn't obvious from the individual
          words.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-sm">
            <p className="font-bold text-slate-800 text-lg mb-1">
              "Break a leg"
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-indigo-600">Meaning:</span>{" "}
              Good luck (usually for performances).
            </p>
          </div>
          <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-sm">
            <p className="font-bold text-slate-800 text-lg mb-1">
              "Bite the bullet"
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-indigo-600">Meaning:</span> To
              endure a painful situation bravely.
            </p>
          </div>
          <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-sm">
            <p className="font-bold text-slate-800 text-lg mb-1">
              "Piece of cake"
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-indigo-600">Meaning:</span>{" "}
              Something very easy to do.
            </p>
          </div>
          <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-sm">
            <p className="font-bold text-slate-800 text-lg mb-1">
              "Hit the sack"
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-indigo-600">Meaning:</span> To
              go to sleep.
            </p>
          </div>
          <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-sm">
            <p className="font-bold text-slate-800 text-lg mb-1">
              "Under the weather"
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-indigo-600">Meaning:</span>{" "}
              Feeling sick or unwell.
            </p>
          </div>
          <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-sm">
            <p className="font-bold text-slate-800 text-lg mb-1">
              "Cost an arm and a leg"
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-indigo-600">Meaning:</span>{" "}
              Very expensive.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "vocab-5",
    title: "Synonyms & Antonyms",
    description: "Words with similar and opposite meanings.",
    category: "Vocabulary",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          <strong>Synonyms</strong> are words with the same or similar meaning.
          <strong> Antonyms</strong> are words with opposite meanings.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <h4 className="font-bold text-green-800 mb-2">Synonyms</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>
                <strong className="text-green-700">Happy:</strong> Joyful,
                Cheerful, Content
              </li>
              <li>
                <strong className="text-green-700">Smart:</strong> Intelligent,
                Clever, Bright
              </li>
              <li>
                <strong className="text-green-700">Big:</strong> Huge, Enormous,
                Gigantic
              </li>
              <li>
                <strong className="text-green-700">Hard:</strong> Difficult,
                Challenging, Tough
              </li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-100">
            <h4 className="font-bold text-red-800 mb-2">Antonyms</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>
                <strong className="text-red-700">Happy:</strong> Sad, Miserable,
                Depressed
              </li>
              <li>
                <strong className="text-red-700">Smart:</strong> Stupid, Dull,
                Unintelligent
              </li>
              <li>
                <strong className="text-red-700">Big:</strong> Small, Tiny,
                Little
              </li>
              <li>
                <strong className="text-red-700">Hard:</strong> Easy, Simple,
                Soft
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg">
          <h4 className="font-bold text-slate-800 mb-2">
            Practice: Identify the Relationship
          </h4>
          <div className="grid gap-2 text-sm">
            <div className="bg-white p-2 rounded border border-slate-200 flex justify-between">
              <span>1. Candid - Honest</span>
              <span className="font-bold text-green-600">Synonyms</span>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200 flex justify-between">
              <span>2. Expand - Contract</span>
              <span className="font-bold text-red-600">Antonyms</span>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200 flex justify-between">
              <span>3. Wealthy - Affluent</span>
              <span className="font-bold text-green-600">Synonyms</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "analogy-1",
    title: "Analogy Basics",
    description: "Understanding relationships between word pairs.",
    category: "Analogy",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          An analogy tests your ability to identify the relationship between two
          words and apply that same relationship to another pair.
        </p>
        <div className="bg-pink-50 p-4 rounded-lg border border-pink-100">
          <h4 className="font-bold text-pink-800 mb-2">
            Common Relationships:
          </h4>
          <ul className="space-y-2 text-sm text-pink-900">
            <li>
              <strong>Synonyms:</strong>{" "}
              <span className="font-mono bg-white px-1 rounded">
                HAPPY : JOYFUL :: SAD : DEPRESSED
              </span>
            </li>
            <li>
              <strong>Antonyms:</strong>{" "}
              <span className="font-mono bg-white px-1 rounded">
                HOT : COLD :: DAY : NIGHT
              </span>
            </li>
            <li>
              <strong>Part to Whole:</strong>{" "}
              <span className="font-mono bg-white px-1 rounded">
                FINGER : HAND :: PETAL : FLOWER
              </span>
            </li>
            <li>
              <strong>Worker to Tool:</strong>{" "}
              <span className="font-mono bg-white px-1 rounded">
                CARPENTER : HAMMER :: CHEF : KNIFE
              </span>
            </li>
            <li>
              <strong>Cause and Effect:</strong>{" "}
              <span className="font-mono bg-white px-1 rounded">
                VIRUS : ILLNESS :: FIRE : SMOKE
              </span>
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "analogy-2",
    title: "Analogy Practice",
    description: "Common analogy types: Degree, Function, Characteristic.",
    category: "Analogy",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Analogies often test specific types of relationships. Here are more
          advanced patterns.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
            <h4 className="font-bold text-amber-800 mb-2">
              1. Degree (Intensity)
            </h4>
            <p className="text-sm text-slate-600 mb-2">
              One word is a stronger/weaker version of the other.
            </p>
            <ul className="space-y-1 text-sm text-slate-700 font-mono bg-white p-2 rounded">
              <li>WARM : HOT (Hot is stronger)</li>
              <li>ANGRY : FURIOUS (Furious is stronger)</li>
              <li>DRIZZLE : DOWNPOUR (Downpour is stronger)</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <h4 className="font-bold text-blue-800 mb-2">
              2. Function (Tool/Action)
            </h4>
            <p className="text-sm text-slate-600 mb-2">
              What the object is used for.
            </p>
            <ul className="space-y-1 text-sm text-slate-700 font-mono bg-white p-2 rounded">
              <li>SCISSORS : CUT</li>
              <li>PEN : WRITE</li>
              <li>BROOM : SWEEP</li>
            </ul>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
            <h4 className="font-bold text-purple-800 mb-2">
              3. Characteristic
            </h4>
            <p className="text-sm text-slate-600 mb-2">
              A defining quality of the object.
            </p>
            <ul className="space-y-1 text-sm text-slate-700 font-mono bg-white p-2 rounded">
              <li>SNOW : COLD</li>
              <li>FIRE : HOT</li>
              <li>STEEL : HARD</li>
            </ul>
          </div>

          <div className="bg-pink-50 p-4 rounded-lg border border-pink-100">
            <h4 className="font-bold text-pink-800 mb-2">4. Classification</h4>
            <p className="text-sm text-slate-600 mb-2">
              Item belongs to a group.
            </p>
            <ul className="space-y-1 text-sm text-slate-700 font-mono bg-white p-2 rounded">
              <li>APPLE : FRUIT</li>
              <li>ANT : INSECT</li>
              <li>SHIRT : CLOTHING</li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg">
          <h4 className="font-bold text-slate-800 mb-2">Practice</h4>
          <div className="bg-white p-3 rounded shadow-sm mb-2">
            <p className="text-sm font-bold text-slate-800">
              1. HUNGRY : STARVING :: TIRED : _______
            </p>
            <ul className="ml-4 mt-1 text-sm text-slate-600 list-[upper-alpha]">
              <li>A. Sleepy</li>
              <li>B. Exhausted</li>
              <li>C. Awake</li>
              <li>D. Bored</li>
            </ul>
            <p className="text-xs text-green-600 font-bold mt-2">
              Answer: B. Exhausted (Degree relationship)
            </p>
          </div>
          <div className="bg-white p-3 rounded shadow-sm">
            <p className="text-sm font-bold text-slate-800">
              2. NEEDLE : SEW :: OAR : _______
            </p>
            <ul className="ml-4 mt-1 text-sm text-slate-600 list-[upper-alpha]">
              <li>A. Boat</li>
              <li>B. Water</li>
              <li>C. Row</li>
              <li>D. Wood</li>
            </ul>
            <p className="text-xs text-green-600 font-bold mt-2">
              Answer: C. Row (Function relationship)
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "correct-usage-1",
    title: "Redundancy",
    description: "Avoiding unnecessary repetition of words.",
    category: "Correct Usage",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Redundancy happens when you use two words that mean the same thing. In
          the CSE, concise is always better.
        </p>
        <div className="bg-teal-50 p-4 rounded-lg border border-teal-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-teal-200">
                <th className="pb-2 text-red-600">Incorrect (Redundant)</th>
                <th className="pb-2 text-green-600">Correct (Concise)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-teal-100">
              <tr>
                <td className="py-2">Return back</td>
                <td className="py-2">Return</td>
              </tr>
              <tr>
                <td className="py-2">Repeat again</td>
                <td className="py-2">Repeat</td>
              </tr>
              <tr>
                <td className="py-2">Collaborate together</td>
                <td className="py-2">Collaborate</td>
              </tr>
              <tr>
                <td className="py-2">Advance forward</td>
                <td className="py-2">Advance</td>
              </tr>
              <tr>
                <td className="py-2">ATM Machine</td>
                <td className="py-2">ATM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "correct-usage-2",
    title: "Dangling Modifiers",
    description:
      "Fixing descriptive phrases that are attached to the wrong subject.",
    category: "Correct Usage",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          A modifier must clearly describe the word next to it. If the subject
          is missing or wrong, it "dangles".
        </p>
        <div className="space-y-3">
          <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
            <span className="text-red-600 font-bold block text-xs mb-1">
              INCORRECT
            </span>
            <p className="text-slate-700 italic">
              "Walking down the street, the trees were beautiful."
            </p>
            <p className="text-xs text-slate-500 mt-1">
              (The trees were walking? No.)
            </p>
          </div>
          <div className="p-3 bg-green-50 border border-green-100 rounded-lg">
            <span className="text-green-600 font-bold block text-xs mb-1">
              CORRECT
            </span>
            <p className="text-slate-700 italic">
              "Walking down the street, <strong>I saw</strong> that the trees
              were beautiful."
            </p>
            <p className="text-xs text-slate-500 mt-1">
              (Now "Walking" describes "I".)
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "reading-1",
    title: "Finding the Main Idea",
    description: "Strategies to identify the primary point of a passage.",
    category: "Reading",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          The main idea is the central point or thought the author wants to
          communicate to readers.
        </p>
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <h4 className="font-semibold text-amber-800 mb-2">
            Tips for finding the Main Idea:
          </h4>
          <ol className="list-decimal list-inside space-y-2 text-amber-900">
            <li>Read the title and first sentence (topic sentence).</li>
            <li>Look for repeated words or phrases.</li>
            <li>
              Ask yourself: "What is the author trying to tell me about the
              topic?"
            </li>
            <li>Read the concluding sentence.</li>
          </ol>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">Practice Passage</h4>
          <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-sm">
            <p className="text-slate-700 italic text-sm leading-relaxed mb-4">
              "Many people believe that sharks are mindless killing machines,
              but this is a misconception. Sharks play a crucial role in
              maintaining the health of ocean ecosystems. By preying on sick and
              weak fish, they prevent the spread of disease. Furthermore, sharks
              help balance the population of other marine species. Without them,
              the ocean's delicate food web would collapse."
            </p>
            <div className="bg-slate-50 p-3 rounded text-sm">
              <p className="font-bold text-slate-800 mb-1">
                Question: What is the main idea?
              </p>
              <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                <li>A. Sharks eat sick fish.</li>
                <li>B. Sharks are dangerous killers.</li>
                <li>C. Sharks are vital for a healthy ocean ecosystem.</li>
                <li>D. The ocean food web is delicate.</li>
              </ul>
              <div className="mt-3 pt-3 border-t border-slate-200">
                <p className="text-green-700 font-medium">Correct Answer: C</p>
                <p className="text-xs text-slate-500">
                  Explanation: While A and D are true details, C covers the
                  entire point of the paragraph (sharks' importance).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "reading-2",
    title: "Making Inferences",
    description: "Reading between the lines to understand implied meanings.",
    category: "Reading",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          <strong>Inference</strong> is using clues from the text and your own
          knowledge to figure out something that isn't directly stated. It's
          often called "reading between the lines."
        </p>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">
            Practice Passage: The Old Farm
          </h4>
          <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-sm">
            <p className="text-slate-700 italic text-sm leading-relaxed mb-4">
              "The old man sat on the porch, rocking back and forth. His eyes
              were fixed on the cornfields that were now brown and brittle. He
              wiped a bead of sweat from his forehead with a handkerchief that
              was once white but now stained with dust. The sun beat down
              mercilessly, and not a single cloud offered relief. He sighed,
              remembering the days when the creek flowed freely."
            </p>

            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 1: What can you infer about the weather conditions?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. It is a pleasant spring day.</li>
                  <li>B. It is raining heavily.</li>
                  <li>C. There is a severe drought.</li>
                  <li>D. It is winter time.</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: C
                  </p>
                  <p className="text-xs text-slate-500">
                    Clues: "cornfields brown and brittle", "sun beat down
                    mercilessly", "creek flowed freely" (implies it's dry now).
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 2: How does the old man likely feel?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. Excited and hopeful</li>
                  <li>B. Worried and nostalgic</li>
                  <li>C. Angry and violent</li>
                  <li>D. Bored and sleepy</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: B
                  </p>
                  <p className="text-xs text-slate-500">
                    Clues: He "sighed", "remembering the days" (nostalgia),
                    watching dead crops (worry).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "reading-3",
    title: "Drawing Conclusions",
    description: "Forming judgments based on evidence in the text.",
    category: "Reading",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          <strong>Drawing a Conclusion</strong> is like being a detective. You
          combine what you read in the passage with what you already know to
          make a final judgment.
        </p>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">
            Practice Passage: The Late Shift
          </h4>
          <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-sm">
            <p className="text-slate-700 italic text-sm leading-relaxed mb-4">
              "The office lights were all off, except for the lamp on Sarah's
              desk. The clock on the wall read 9:45 PM. Piles of paperwork sat
              unread next to her computer. She rubbed her temples and took a sip
              of her cold coffee. She picked up the phone and dialed home. 'I'm
              sorry,' she whispered into the receiver. 'I won't make it for
              dinner again.'"
            </p>

            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 1: What can you conclude about Sarah's job?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. She works part-time.</li>
                  <li>B. She is currently very busy and overworked.</li>
                  <li>C. She dislikes her family.</li>
                  <li>D. She is a security guard.</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: B
                  </p>
                  <p className="text-xs text-slate-500">
                    Evidence: Working at 9:45 PM, "piles of paperwork", missing
                    dinner again.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 2: Why is the coffee cold?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. She likes iced coffee.</li>
                  <li>B. She just bought it.</li>
                  <li>
                    C. She has been working for a long time without drinking it.
                  </li>
                  <li>D. The office refrigerator is broken.</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: C
                  </p>
                  <p className="text-xs text-slate-500">
                    Evidence: Cold coffee implies it has been sitting there for
                    a while, showing she is too focused or busy to drink it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "reading-4",
    title: "Tone and Mood",
    description: "Identifying the author's attitude and the atmosphere.",
    category: "Reading",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          <strong>Tone</strong> is the author's attitude (e.g., sarcastic,
          serious).
          <strong> Mood</strong> is the feeling the reader gets (e.g., scary,
          peaceful).
        </p>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">
            Practice Passage: The Abandoned House
          </h4>
          <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-sm">
            <p className="text-slate-700 italic text-sm leading-relaxed mb-4">
              "The rusty gates creaked open, revealing a path choked with weeds.
              The windows, like hollow eyes, stared blankly into the darkness. A
              cold wind whispered through the broken glass, carrying the scent
              of decay. Shadows danced on the walls as if celebrating a
              long-forgotten secret."
            </p>

            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 1: What is the mood of the passage?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. Cheerful and bright</li>
                  <li>B. Eerie and spooky</li>
                  <li>C. Calm and relaxing</li>
                  <li>D. Angry and violent</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: B
                  </p>
                  <p className="text-xs text-slate-500">
                    Explanation: Words like "rusty", "hollow eyes", "darkness",
                    "decay", and "shadows" create a scary atmosphere.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 2: Which word best contributes to this mood?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. Revealed</li>
                  <li>B. Path</li>
                  <li>C. Decay</li>
                  <li>D. Open</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: C
                  </p>
                  <p className="text-xs text-slate-500">
                    Explanation: "Decay" implies death and rotting, which
                    strongly builds the spooky feeling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "reading-5",
    title: "Cause and Effect",
    description: "Understanding relationships between events.",
    category: "Reading",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          <strong>Cause</strong> is why something happened.
          <strong> Effect</strong> is what happened as a result.
        </p>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <h4 className="font-bold text-slate-800 mb-3">
            Practice Passage: The Oil Spill
          </h4>
          <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-sm">
            <p className="text-slate-700 italic text-sm leading-relaxed mb-4">
              "The massive tanker struck the shallow coral reef, tearing a
              jagged hole in its hull. Millions of gallons of crude oil poured
              into the ocean. Within days, the pristine beaches were coated in
              black sludge. Local fishermen could no longer sell their catch due
              to contamination, and tourism in the area collapsed."
            </p>

            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 1: What was the direct cause of the oil spill?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. The collapse of tourism</li>
                  <li>B. The tanker striking the reef</li>
                  <li>C. The black sludge on beaches</li>
                  <li>D. The fishermen losing their jobs</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: B
                  </p>
                  <p className="text-xs text-slate-500">
                    Explanation: The tanker striking the reef caused the hole,
                    which released the oil.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded text-sm">
                <p className="font-bold text-slate-800 mb-1">
                  Question 2: What was an economic effect mentioned in the text?
                </p>
                <ul className="space-y-1 text-slate-600 ml-4 list-[upper-alpha]">
                  <li>A. The coral reef was destroyed</li>
                  <li>B. The ocean turned black</li>
                  <li>C. Tourism collapsed</li>
                  <li>D. The tanker sank</li>
                </ul>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <p className="text-green-700 font-medium">
                    Correct Answer: C
                  </p>
                  <p className="text-xs text-slate-500">
                    Explanation: Tourism collapsing is a financial/economic
                    result of the spill.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "org-1",
    title: "Signal Words",
    description: "Identifying transition words to order paragraphs correctly.",
    category: "Organization",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Signal words help you understand the logical flow of ideas.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h5 className="font-semibold text-slate-800">Sequence</h5>
            <p className="text-sm text-slate-600">
              First, second, next, then, finally, subsequently
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-slate-800">Contrast</h5>
            <p className="text-sm text-slate-600">
              However, but, on the other hand, although, conversely
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-slate-800">Addition</h5>
            <p className="text-sm text-slate-600">
              Furthermore, moreover, in addition, also, and
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-slate-800">Cause/Effect</h5>
            <p className="text-sm text-slate-600">
              Therefore, as a result, consequently, because, since
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "org-2",
    title: "Paragraph Arrangement",
    description: "How to arrange jumbled sentences into a coherent paragraph.",
    category: "Organization",
    content: (
      <div className="space-y-4">
        <p className="text-slate-700">
          Paragraph Organization is a key part of the CSE. Here is a proven
          strategy:
        </p>
        <ol className="list-decimal list-inside space-y-3 text-slate-700">
          <li>
            <strong>Find the Topic Sentence:</strong> It introduces the main
            idea and stands alone. It usually doesn't start with pronouns (He,
            She, It) or connectors (However, Therefore).
          </li>
          <li>
            <strong>Look for Groupings:</strong> Connect sentences that belong
            together (e.g., Question & Answer, Problem & Solution).
          </li>
          <li>
            <strong>Check Chronology:</strong> Look for dates or time words
            (Before, During, After).
          </li>
          <li>
            <strong>Find the Concluding Sentence:</strong> It summarizes the
            point or gives a final thought.
          </li>
        </ol>

        <div className="mt-6 bg-slate-100 p-4 rounded-lg border border-slate-200">
          <h4 className="font-bold text-slate-800 mb-3">Practice Example</h4>
          <div className="bg-white p-3 rounded shadow-sm text-sm text-slate-600 mb-3 space-y-2">
            <p>(A) Then, she added the eggs and whisked them.</p>
            <p>(B) Finally, she poured the batter into the pan.</p>
            <p>(C) Maria decided to bake a cake for her mother.</p>
            <p>(D) First, she gathered all the ingredients.</p>
          </div>
          <div className="text-sm">
            <span className="font-bold text-slate-700">Correct Order: </span>
            <span className="font-mono text-blue-600 font-bold">
              C - D - A - B
            </span>
            <p className="text-xs text-slate-500 mt-1">
              <strong>Why?</strong> (C) introduces Maria (Topic). (D) starts the
              process ("First"). (A) continues ("Then"). (B) ends it
              ("Finally").
            </p>
          </div>
        </div>
      </div>
    ),
  },
];

const EnglishLessonView: React.FC<EnglishLessonViewProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState<LessonCategory | "All">(
    "All",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>(STATIC_LESSONS);

  const categories: {
    id: LessonCategory;
    label: string;
    icon: React.ReactNode;
    color: string;
  }[] = [
    {
      id: "Grammar",
      label: "Grammar",
      icon: <Type size={20} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: "Vocabulary",
      label: "Vocabulary",
      icon: <Book size={20} />,
      color: "bg-green-100 text-green-600",
    },
    {
      id: "Reading",
      label: "Reading Comp.",
      icon: <BookOpen size={20} />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "Organization",
      label: "Paragraph Org.",
      icon: <Layers size={20} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      id: "Analogy",
      label: "Analogy",
      icon: <Link size={20} />,
      color: "bg-pink-100 text-pink-600",
    },
    {
      id: "Correct Usage",
      label: "Correct Usage",
      icon: <CheckSquare size={20} />,
      color: "bg-teal-100 text-teal-600",
    },
  ];

  const filteredLessons = lessons.filter((lesson) => {
    const matchesCategory =
      activeCategory === "All" || lesson.category === activeCategory;
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (selectedLesson) {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6 animate-fade-in">
        <button
          onClick={() => setSelectedLesson(null)}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Lessons
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 md:p-8 text-white bg-indigo-600">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium backdrop-blur-sm">
                {selectedLesson.category}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              {selectedLesson.title}
            </h1>
            <p className="text-indigo-100">{selectedLesson.description}</p>
          </div>
          <div className="p-6 md:p-8">{selectedLesson.content}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 animate-fade-in">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-4 transition-colors font-medium"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              English Lessons
            </h1>
            <p className="text-slate-500">
              Master grammar, vocabulary, and reading comprehension.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="md:col-span-4">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search lessons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            activeCategory === "All"
              ? "bg-slate-800 text-white"
              : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
          }`}
        >
          All Topics
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat.id
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLessons.map((lesson) => (
          <div
            key={lesson.id}
            onClick={() => setSelectedLesson(lesson)}
            className="group bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <span
                className={`px-2 py-1 rounded-md text-xs font-semibold ${
                  categories.find((c) => c.id === lesson.category)?.color ||
                  "bg-slate-100 text-slate-600"
                }`}
              >
                {lesson.category}
              </span>
              <ChevronRight
                size={18}
                className="text-slate-300 group-hover:text-indigo-500 transition-colors"
              />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
              {lesson.title}
            </h3>
            <p className="text-sm text-slate-500 line-clamp-2">
              {lesson.description}
            </p>
          </div>
        ))}
      </div>

      {filteredLessons.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
            <Search size={24} className="text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900">
            No lessons found
          </h3>
          <p className="text-slate-500">
            Try adjusting your search or category filter.
          </p>
        </div>
      )}
    </div>
  );
};

export default EnglishLessonView;
