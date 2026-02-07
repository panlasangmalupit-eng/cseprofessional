
import { OFFLINE_DICTIONARY, CSE_VOCABULARY } from './components/dictionaryData';
import { EXTENDED_VOCABULARY } from './components/vocabularyBank';

console.log("Analyzing Dictionary Data...");

// 1. Check for missing definitions in CSE_VOCABULARY
const missingCoreWords = CSE_VOCABULARY.filter(word => !OFFLINE_DICTIONARY[(typeof word === 'string' ? word : word.word).toLowerCase()]);
console.log(`\nMissing Core Words (${missingCoreWords.length}):`);
if (missingCoreWords.length > 0) {
    console.log(missingCoreWords.join(', '));
} else {
    console.log("All CSE_VOCABULARY words have definitions.");
}

// 2. Check for missing definitions in EXTENDED_VOCABULARY (Sample)
// We won't list all because it might be huge, just a count.
const missingExtendedCount = EXTENDED_VOCABULARY.filter(item => {
    const word = typeof item === 'string' ? item : item.word;
    return !OFFLINE_DICTIONARY[word.toLowerCase()];
}).length;

console.log(`\nExtended Vocabulary Missing Definitions: ${missingExtendedCount} out of ${EXTENDED_VOCABULARY.length}`);

// 3. Check for duplicates in keys (Manual regex check needed as JS object won't show dups)
console.log("\nNote: Duplicate keys must be checked via regex/grep as JS Objects merge them.");
