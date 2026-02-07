import { DictionaryResult, VocabularyItem } from '../types';

// Rich Offline Dictionary Data
// This acts as a local database for offline access
export const OFFLINE_DICTIONARY: Record<string, DictionaryResult> = {
  'abate': {
    word: 'Abate',
    phonetic: '/əˈbeɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'To become less intense or widespread.',
            example: 'The storm suddenly abated.',
            synonyms: ['subside', 'decrease', 'diminish'],
            antonyms: ['intensify', 'increase']
          },
          {
            definition: 'To cause to become smaller or less intense.',
            example: 'Nothing could abate his enthusiasm.'
          }
        ]
      }
    ]
  },
  'aberration': {
    word: 'Aberration',
    phonetic: '/ˌabəˈreɪʃn/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'A departure from what is normal, usual, or expected, typically one that is unwelcome.',
            example: 'They described the outbreak of violence in the area as an aberration.',
            synonyms: ['anomaly', 'deviation', 'divergence'],
            antonyms: ['normality', 'regularity']
          }
        ]
      }
    ]
  },
  'acquiesce': {
    word: 'Acquiesce',
    phonetic: '/ˌakwɪˈɛs/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Accept something reluctantly but without protest.',
            example: 'Sara acquiesced in his decision.',
            synonyms: ['permit', 'allow', 'accept'],
            antonyms: ['forbid', 'protest', 'refuse']
          }
        ]
      }
    ]
  },
  'affiliate': {
    word: 'Affiliate',
    phonetic: '/əˈfɪlɪeɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Officially attach or connect (a subsidiary group or a person) to an organization.',
            example: 'The college is affiliated with the University of Wisconsin.',
            synonyms: ['associate', 'unite', 'join', 'amalgamate'],
            antonyms: ['separate', 'detach']
          }
        ]
      },
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'A person or organization officially attached to a larger body.',
            example: 'The company established links with American affiliates.',
            synonyms: ['partner', 'branch', 'offshoot'],
            antonyms: ['competitor']
          }
        ]
      }
    ]
  },
  'benevolent': {
    word: 'Benevolent',
    phonetic: '/bəˈnɛvələnt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Well meaning and kindly.',
            example: 'A benevolent smile.',
            synonyms: ['kind', 'kindly', 'kindhearted'],
            antonyms: ['unkind', 'tight-fisted']
          }
        ]
      }
    ]
  },
  'brevity': {
    word: 'Brevity',
    phonetic: '/ˈbrɛvɪti/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'Concise and exact use of words in writing or speech.',
            example: 'The staff will appreciate the brevity of the memo.',
            synonyms: ['conciseness', 'concision', 'succinctness'],
            antonyms: ['verbosity', 'prolixity']
          }
        ]
      }
    ]
  },
  'cacophony': {
    word: 'Cacophony',
    phonetic: '/kəˈkɒfəni/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'A harsh, discordant mixture of sounds.',
            example: 'A cacophony of deafening alarm bells.',
            synonyms: ['din', 'racket', 'noise'],
            antonyms: ['harmony', 'euphony']
          }
        ]
      }
    ]
  },
  'candid': {
    word: 'Candid',
    phonetic: '/ˈkandɪd/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Truthful and straightforward; frank.',
            example: 'His responses were remarkably candid.',
            synonyms: ['frank', 'outspoken', 'honest'],
            antonyms: ['secretive', 'guarded']
          }
        ]
      }
    ]
  },
  'debilitate': {
    word: 'Debilitate',
    phonetic: '/dɪˈbɪlɪteɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Make (someone) weak and infirm.',
            example: 'He was severely debilitated by a stomach upset.',
            synonyms: ['weaken', 'enfeeble', 'incapacitate'],
            antonyms: ['strengthen', 'invigorate']
          }
        ]
      }
    ]
  },
  'dogmatic': {
    word: 'Dogmatic',
    phonetic: '/dɒɡˈmatɪk/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Inclined to lay down principles as incontrovertibly true.',
            example: 'He gives his opinion without trying to be dogmatic.',
            synonyms: ['opinionated', 'peremptory', 'assertive'],
            antonyms: ['open-minded', 'tentative']
          }
        ]
      }
    ]
  },
  'eclectic': {
    word: 'Eclectic',
    phonetic: '/ɪˈklɛktɪk/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Deriving ideas, style, or taste from a broad and diverse range of sources.',
            example: 'Her musical tastes are eclectic.',
            synonyms: ['wide-ranging', 'broad-based', 'extensive'],
            antonyms: ['narrow', 'dogmatic']
          }
        ]
      }
    ]
  },
  'ephemeral': {
    word: 'Ephemeral',
    phonetic: '/ɪˈfɛm(ə)r(ə)l/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Lasting for a very short time.',
            example: 'Fashions are ephemeral, changing with every season.',
            synonyms: ['transitory', 'transient', 'fleeting'],
            antonyms: ['permanent', 'long-lasting']
          }
        ]
      }
    ]
  },
  'fastidious': {
    word: 'Fastidious',
    phonetic: '/faˈstɪdɪəs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Very attentive to and concerned about accuracy and detail.',
            example: 'He chooses his words with fastidious care.',
            synonyms: ['scrupulous', 'punctilious', 'painstaking'],
            antonyms: ['careless', 'slovenly']
          }
        ]
      }
    ]
  },
  'frugal': {
    word: 'Frugal',
    phonetic: '/ˈfruːɡ(ə)l/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Sparing or economical with regard to money or food.',
            example: 'He led a remarkably frugal existence.',
            synonyms: ['thrifty', 'economical', 'sparing'],
            antonyms: ['extravagant', 'spendthrift']
          }
        ]
      }
    ]
  },
  'garrulous': {
    word: 'Garrulous',
    phonetic: '/ˈɡarələs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Excessively talkative, especially on trivial matters.',
            example: 'Polonius is portrayed as a foolish, garrulous old man.',
            synonyms: ['talkative', 'loquacious', 'voluble'],
            antonyms: ['taciturn', 'reticent']
          }
        ]
      }
    ]
  },
  'gregarious': {
    word: 'Gregarious',
    phonetic: '/ɡrɪˈɡɛːrɪəs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: '(of a person) fond of company; sociable.',
            example: 'He was a popular and gregarious man.',
            synonyms: ['sociable', 'convivial', 'outgoing'],
            antonyms: ['unsociable', 'reserved']
          }
        ]
      }
    ]
  },
  'hackneyed': {
    word: 'Hackneyed',
    phonetic: '/ˈhaknɪd/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: '(of a phrase or idea) lacking significance through having been overused; unoriginal and trite.',
            example: 'Hackneyed old sayings.',
            synonyms: ['overused', 'overdone', 'cliché'],
            antonyms: ['original', 'fresh']
          }
        ]
      }
    ]
  },
  'haughty': {
    word: 'Haughty',
    phonetic: '/ˈhɔːti/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Arrogantly superior and disdainful.',
            example: 'A look of haughty disdain.',
            synonyms: ['proud', 'arrogant', 'vain'],
            antonyms: ['modest', 'humble']
          }
        ]
      }
    ]
  },
  'iconoclast': {
    word: 'Iconoclast',
    phonetic: '/ʌɪˈkɒnəklast/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'A person who attacks cherished beliefs or institutions.',
            example: 'He was an iconoclast who refused to accept the status quo.',
            synonyms: ['critic', 'sceptic', 'heretic'],
            antonyms: ['conformist', 'believer']
          }
        ]
      }
    ]
  },
  'impeccable': {
    word: 'Impeccable',
    phonetic: '/ɪmˈpɛkəb(ə)l/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: '(of behavior, performance, or appearance) in accordance with the highest standards of propriety; faultless.',
            example: 'A man of impeccable character.',
            synonyms: ['flawless', 'faultless', 'unblemished'],
            antonyms: ['imperfect', 'sinful']
          }
        ]
      }
    ]
  },

  'quixotic': {
    word: 'Quixotic',
    phonetic: '/kwɪkˈsɒtɪk/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Exceedingly idealistic; unrealistic and impractical.',
            example: 'A vast and perhaps quixotic project.',
            synonyms: ['idealistic', 'romantic', 'visionary'],
            antonyms: ['practical', 'pragmatic']
          }
        ]
      }
    ]
  },
  'recalcitrant': {
    word: 'Recalcitrant',
    phonetic: '/rɪˈkalsɪtr(ə)nt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Having an obstinately uncooperative attitude toward authority or discipline.',
            example: 'A class of recalcitrant fifteen-year-olds.',
            synonyms: ['uncooperative', 'intractable', 'obstinate'],
            antonyms: ['amenable', 'docile']
          }
        ]
      }
    ]
  },
  'sagacious': {
    word: 'Sagacious',
    phonetic: '/səˈɡeɪʃəs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Having or showing keen mental discernment and good judgment; shrewd.',
            example: 'They were sagacious enough to avoid any outright confrontation.',
            synonyms: ['wise', 'clever', 'intelligent'],
            antonyms: ['foolish', 'stupid']
          }
        ]
      }
    ]
  },
  'taciturn': {
    word: 'Taciturn',
    phonetic: '/ˈtasɪtəːn/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: '(of a person) reserved or uncommunicative in speech; saying little.',
            example: 'After such gatherings she would be taciturn and morose.',
            synonyms: ['uncommunicative', 'reticent', 'quiet'],
            antonyms: ['talkative', 'loquacious']
          }
        ]
      }
    ]
  },
  'tolerance': {
    word: 'Tolerance',
    phonetic: '/ˈtɒl(ə)r(ə)ns/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'The ability or willingness to tolerate something, in particular the existence of opinions or behavior that one does not necessarily agree with.',
            example: 'The tolerance of corruption.',
            synonyms: ['acceptance', 'toleration', 'forbearance'],
            antonyms: ['intolerance', 'bigotry']
          }
        ]
      }
    ]
  },
  'ubiquitous': {
    word: 'Ubiquitous',
    phonetic: '/juːˈbɪkwɪtəs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Present, appearing, or found everywhere.',
            example: 'His ubiquitous influence was felt by all the family.',
            synonyms: ['omnipresent', 'everywhere', 'pervasive'],
            antonyms: ['rare', 'scarce']
          }
        ]
      }
    ]
  },
  'vacillate': {
    word: 'Vacillate',
    phonetic: '/ˈvasɪleɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Alternate or waver between different opinions or actions; be indecisive.',
            example: 'I had for a time vacillated between teaching and journalism.',
            synonyms: ['dither', 'waver', 'hesitate'],
            antonyms: ['resolute']
          }
        ]
      }
    ]
  },
  'wane': {
    word: 'Wane',
    phonetic: '/weɪn/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: '(of the moon) have a progressively smaller part of its visible surface illuminated, so that it appears to decrease in size.',
            example: 'The moon is waning.',
            synonyms: ['decrease', 'diminish', 'dwindle'],
            antonyms: ['wax', 'grow', 'increase']
          }
        ]
      }
    ]
  },
  'wary': {
    word: 'Wary',
    phonetic: '/ˈwɛːri/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Feeling or showing caution about possible dangers or problems.',
            example: 'Dogs that have been mistreated often remain very wary of strangers.',
            synonyms: ['cautious', 'careful', 'circumspect'],
            antonyms: ['unwary', 'trustful']
          }
        ]
      }
    ]
  },
  'xenophobia': {
    word: 'Xenophobia',
    phonetic: '/ˌzɛnəˈfəʊbɪə/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'Dislike of or prejudice against people from other countries.',
            example: 'The resurgence of xenophobia.',
            synonyms: ['racism', 'ethnocentrism', 'prejudice'],
            antonyms: ['xenophilia', 'tolerance']
          }
        ]
      }
    ]
  },
  'yield': {
    word: 'Yield',
    phonetic: '/jiːld/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Produce or provide (a natural, agricultural, or industrial product).',
            example: 'The land yields grapes and tobacco.',
            synonyms: ['produce', 'bear', 'give'],
            antonyms: ['consume', 'retain']
          },
          {
            definition: 'Give way to arguments, demands, or pressure.',
            example: 'The Western powers now yielded when they should have resisted.',
            synonyms: ['surrender', 'capitulate', 'submit'],
            antonyms: ['resist', 'defy']
          }
        ]
      }
    ]
  },
  'zealous': {
    word: 'Zealous',
    phonetic: '/ˈzɛləs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Having or showing zeal.',
            example: 'The council was extremely zealous in the application of the regulations.',
            synonyms: ['fervent', 'ardent', 'fervid'],
            antonyms: ['apathetic', 'indifferent']
          }
        ]
      }
    ]
  },

  'alacrity': {
    word: 'Alacrity',
    phonetic: '/əˈlakrɪti/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'Brisk and cheerful readiness.',
            example: 'She accepted the invitation with alacrity.',
            synonyms: ['eagerness', 'willingness', 'readiness'],
            antonyms: ['apathy', 'reluctance']
          }
        ]
      }
    ]
  },
  'ambiguous': {
    word: 'Ambiguous',
    phonetic: '/amˈbɪɡjʊəs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: '(of language) open to more than one interpretation; having a double meaning.',
            example: 'The wording of the agreement is ambiguous.',
            synonyms: ['equivocal', 'ambivalent', 'unclear'],
            antonyms: ['unambiguous', 'clear']
          }
        ]
      }
    ]
  },
  'apathy': {
    word: 'Apathy',
    phonetic: '/ˈapəθi/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'Lack of interest, enthusiasm, or concern.',
            example: 'Widespread apathy among students.',
            synonyms: ['indifference', 'passivity', 'ennui'],
            antonyms: ['enthusiasm', 'interest', 'passion']
          }
        ]
      }
    ]
  },
  'bolster': {
    word: 'Bolster',
    phonetic: '/ˈbəʊlstə/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Support or strengthen; prop up.',
            example: 'The fall in interest rates is starting to bolster confidence.',
            synonyms: ['strengthen', 'support', 'reinforce'],
            antonyms: ['undermine', 'weaken']
          }
        ]
      }
    ]
  },
  'capitulate': {
    word: 'Capitulate',
    phonetic: '/kəˈpɪtʃʊleɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Cease to resist an opponent or an unwelcome demand; surrender.',
            example: 'The patriots had to capitulate to the enemy forces.',
            synonyms: ['surrender', 'yield', 'submit'],
            antonyms: ['resist', 'hold out']
          }
        ]
      }
    ]
  },
  'deference': {
    word: 'Deference',
    phonetic: '/ˈdɛf(ə)r(ə)ns/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'Humble submission and respect.',
            example: 'He addressed her with the deference due to age.',
            synonyms: ['respect', 'regard', 'reverence'],
            antonyms: ['disrespect', 'disregard']
          }
        ]
      }
    ]
  },
  'diligent': {
    word: 'Diligent',
    phonetic: '/ˈdɪlɪdʒ(ə)nt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Having or showing care and conscientiousness in one\'s work.',
            example: 'Many diligent researchers have already investigated this problem.',
            synonyms: ['industrious', 'hard-working', 'assiduous'],
            antonyms: ['lazy', 'casual']
          }
        ]
      }
    ]
  },
  'elucidate': {
    word: 'Elucidate',
    phonetic: '/ɪˈluːsɪdeɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Make (something) clear; explain.',
            example: 'Work such as theirs will help to elucidate this matter.',
            synonyms: ['explain', 'clarify', 'illuminate'],
            antonyms: ['confuse', 'obscure']
          }
        ]
      }
    ]
  },
  'enigma': {
    word: 'Enigma',
    phonetic: '/ɪˈnɪɡmə/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'A person or thing that is mysterious, puzzling, or difficult to understand.',
            example: 'Madeleine was still an enigma to him.',
            synonyms: ['mystery', 'puzzle', 'riddle'],
            antonyms: ['explanation', 'proposition']
          }
        ]
      }
    ]
  },
  'fervent': {
    word: 'Fervent',
    phonetic: '/ˈfəːv(ə)nt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Having or displaying a passionate intensity.',
            example: 'A fervent disciple of tax reform.',
            synonyms: ['impassioned', 'passionate', 'intense'],
            antonyms: ['apathetic', 'cool']
          }
        ]
      }
    ]
  },
  'fortitude': {
    word: 'Fortitude',
    phonetic: '/ˈfɔːtɪtjuːd/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'Courage in pain or adversity.',
            example: 'She endured her illness with great fortitude.',
            synonyms: ['courage', 'bravery', 'resilience'],
            antonyms: ['faint-heartedness', 'cowardice']
          }
        ]
      }
    ]
  },
  'hinder': {
    word: 'Hinder',
    phonetic: '/ˈhɪndə/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Create difficulties for (someone or something), resulting in delay or obstruction.',
            example: 'Various family stalemates were hindering communication.',
            synonyms: ['hamper', 'obstruct', 'impede'],
            antonyms: ['help', 'facilitate']
          }
        ]
      }
    ]
  },
  'imminent': {
    word: 'Imminent',
    phonetic: '/ˈɪmɪnənt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'About to happen.',
            example: 'They were in imminent danger of being swept away.',
            synonyms: ['impending', 'at hand', 'approaching'],
            antonyms: ['remote', 'distant']
          }
        ]
      }
    ]
  },
  'adamant': {
    word: 'Adamant',
    phonetic: '/ˈadəm(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Refusing to be persuaded or to change one\'s mind.',
        example: 'He is adamant that he is not going to resign.',
        synonyms: ['unshakable', 'immovable', 'inflexible'],
        antonyms: ['flexible', 'yielding']
      }]
    }]
  },
  'affliction': {
    word: 'Affliction',
    phonetic: '/əˈflɪkʃn/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Something that causes pain or suffering.',
        example: 'A crippling affliction of the nervous system.',
        synonyms: ['disorder', 'disease', 'malady'],
        antonyms: ['health', 'relief']
      }]
    }]
  },
  'alleviate': {
    word: 'Alleviate',
    phonetic: '/əˈliːvɪeɪt/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Make (suffering, deficiency, or a problem) less severe.',
        example: 'He couldn\'t prevent her pain, only alleviate it.',
        synonyms: ['reduce', 'ease', 'relieve'],
        antonyms: ['aggravate', 'worsen']
      }]
    }]
  },
  'ambivalent': {
    word: 'Ambivalent',
    phonetic: '/amˈbɪvələnt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Having mixed feelings or contradictory ideas about something or someone.',
        example: 'Some loved her, some hated her, few were ambivalent about her.',
        synonyms: ['equivocal', 'uncertain', 'unsure'],
        antonyms: ['certain', 'decisive']
      }]
    }]
  },
  'amicable': {
    word: 'Amicable',
    phonetic: '/ˈamɪkəbl/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(of relations between people) having a spirit of friendliness.',
        example: 'There will be an amicable settlement of the dispute.',
        synonyms: ['friendly', 'good-natured', 'cordial'],
        antonyms: ['hostile', 'unfriendly']
      }]
    }]
  },
  'aphasia': {
    word: 'Aphasia',
    phonetic: '/əˈfeɪzɪə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Loss of ability to understand or express speech, caused by brain damage.',
        example: 'She suffered from aphasia after the stroke.',
        synonyms: ['speechlessness', 'inarticulateness'],
        antonyms: ['eloquence']
      }]
    }]
  },
  'axiom': {
    word: 'Axiom',
    phonetic: '/ˈaksɪəm/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A statement or proposition that is regarded as being established, accepted, or self-evidently true.',
        example: 'The axiom that supply equals demand.',
        synonyms: ['accepted truth', 'general truth', 'dictum'],
        antonyms: ['absurdity', 'paradox']
      }]
    }]
  },
  'beleaguer': {
    word: 'Beleaguer',
    phonetic: '/bɪˈliːɡə/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Lay siege to; beset with difficulties.',
        example: 'He attempts to answer several questions that beleaguer the industry.',
        synonyms: ['besieged', 'under siege', 'blockaded'],
        antonyms: ['aid', 'assist']
      }]
    }]
  },
  'belligerent': {
    word: 'Belligerent',
    phonetic: '/bəˈlɪdʒ(ə)r(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Hostile and aggressive.',
        example: 'A bull-necked, belligerent old man.',
        synonyms: ['hostile', 'aggressive', 'threatening'],
        antonyms: ['friendly', 'peaceable']
      }]
    }]
  },
  'benign': {
    word: 'Benign',
    phonetic: '/bɪˈnʌɪn/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Gentle; kindly.',
        example: 'Her face was calm and benign.',
        synonyms: ['kindly', 'kind', 'warmhearted'],
        antonyms: ['unfriendly', 'hostile']
      }]
    }]
  },
  'brazen': {
    word: 'Brazen',
    phonetic: '/ˈbreɪzn/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Bold and without shame.',
        example: 'He went about his illegal business with a brazen assurance.',
        synonyms: ['bold', 'shameless', 'unashamed'],
        antonyms: ['timid', 'shy']
      }]
    }]
  },
  'clandestine': {
    word: 'Clandestine',
    phonetic: '/klanˈdɛstɪn/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Kept secret or done secretively, especially because illicit.',
        example: 'She deserved better than these clandestine meetings.',
        synonyms: ['secret', 'covert', 'furtive'],
        antonyms: ['open', 'above board']
      }]
    }]
  },
  'conceit': {
    word: 'Conceit',
    phonetic: '/kənˈsiːt/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Excessive pride in oneself.',
        example: 'He was puffed up with conceit.',
        synonyms: ['vanity', 'narcissism', 'self-love'],
        antonyms: ['humility', 'modesty']
      }]
    }]
  },
  'dainty': {
    word: 'Dainty',
    phonetic: '/ˈdeɪnti/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Delicately small and pretty.',
        example: 'A dainty lace handkerchief.',
        synonyms: ['delicate', 'neat', 'elegant'],
        antonyms: ['clumsy', 'coarse']
      }]
    }]
  },
  'desuetude': {
    word: 'Desuetude',
    phonetic: '/dɪˈsjuːɪtjuːd/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A state of disuse.',
        example: 'The docks fell into desuetude.',
        synonyms: ['disuse', 'inactivity', 'idleness'],
        antonyms: ['use', 'activity']
      }]
    }]
  },
  'detonation': {
    word: 'Detonation',
    phonetic: '/ˌdɛtəˈneɪʃn/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The action of causing a bomb or explosive device to explode.',
        example: 'The detonation of the device occurred at 9:00 a.m.',
        synonyms: ['explosion', 'blast', 'blow-up'],
        antonyms: ['defusing']
      }]
    }]
  },
  'diurnal': {
    word: 'Diurnal',
    phonetic: '/dʌɪˈəːnl/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Of or during the day.',
        example: 'The patient\'s moods are determined by diurnal events.',
        synonyms: ['daily', 'quotidian'],
        antonyms: ['nocturnal']
      }]
    }]
  },
  'disdain': {
    word: 'Disdain',
    phonetic: '/dɪsˈdeɪn/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The feeling that someone or something is unworthy of one\'s consideration or respect.',
        example: 'Her upper lip curled in disdain.',
        synonyms: ['contempt', 'scorn', 'derision'],
        antonyms: ['respect', 'admiration']
      }]
    }]
  },
  'dolorous': {
    word: 'Dolorous',
    phonetic: '/ˈdɒl(ə)rəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Feeling or expressing great sorrow or distress.',
        example: 'A dolorous and repetitive tale of atrocity.',
        synonyms: ['sorrowful', 'mournful', 'sad'],
        antonyms: ['cheerful', 'happy']
      }]
    }]
  },
  'doppelganger': {
    word: 'Doppelganger',
    phonetic: '/ˈdɒp(ə)lˌɡaŋə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'An apparition or double of a living person.',
        example: 'He has a doppelganger in the same office.',
        synonyms: ['double', 'lookalike', 'twin'],
        antonyms: []
      }]
    }]
  },
  'droll': {
    word: 'Droll',
    phonetic: '/drəʊl/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Curious or unusual in a way that provokes dry amusement.',
        example: 'His unique brand of droll self-mockery.',
        synonyms: ['funny', 'humorous', 'amusing'],
        antonyms: ['serious']
      }]
    }]
  },
  'effrontery': {
    word: 'Effrontery',
    phonetic: '/ɪˈfrʌnt(ə)ri/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Insolent or impertinent behavior.',
        example: 'One juror had the effrontery to challenge the coroner\'s decision.',
        synonyms: ['impudence', 'impertinence', 'audacity'],
        antonyms: ['timidity', 'respect']
      }]
    }]
  },
  'elixir': {
    word: 'Elixir',
    phonetic: '/ɪˈlɪksə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A magical or medicinal potion.',
        example: 'An elixir of life.',
        synonyms: ['potion', 'concoction', 'brew'],
        antonyms: []
      }]
    }]
  },
  'ennui': {
    word: 'Ennui',
    phonetic: '/ɒnˈwiː/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A feeling of listlessness and dissatisfaction arising from a lack of occupation or excitement.',
        example: 'He succumbed to ennui and despair.',
        synonyms: ['boredom', 'tedium', 'listlessness'],
        antonyms: ['excitement', 'enthusiasm']
      }]
    }]
  },
  'equivalence': {
    word: 'Equivalence',
    phonetic: '/ɪˈkwɪv(ə)l(ə)ns/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The condition of being equal or equivalent in value, worth, function, etc.',
        example: 'The equivalence of the two qualifications.',
        synonyms: ['equality', 'correspondence', 'parity'],
        antonyms: ['inequality', 'dissimilarity']
      }]
    }]
  },
  'euphoria': {
    word: 'Euphoria',
    phonetic: '/juːˈfɔːrɪə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A feeling or state of intense excitement and happiness.',
        example: 'The euphoria of success will fuel your desire to continue training.',
        synonyms: ['elation', 'happiness', 'joy'],
        antonyms: ['misery', 'depression']
      }]
    }]
  },
  'evident': {
    word: 'Evident',
    phonetic: '/ˈɛvɪd(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Plain or obvious; clearly seen or understood.',
        example: 'She ate the biscuits with evident enjoyment.',
        synonyms: ['obvious', 'clear', 'apparent'],
        antonyms: ['obscure', 'unclear']
      }]
    }]
  },
  'exhume': {
    word: 'Exhume',
    phonetic: '/ɛksˈhjuːm/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Dig out (something buried, especially a corpse) from the ground.',
        example: 'The bodies were exhumed on the orders of a judge.',
        synonyms: ['disinter', 'dig up', 'unearth'],
        antonyms: ['bury']
      }]
    }]
  },
  'extol': {
    word: 'Extol',
    phonetic: '/ɪkˈstəʊl/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Praise enthusiastically.',
        example: 'He extolled the virtues of the Russian peoples.',
        synonyms: ['praise', 'acclaim', 'laud'],
        antonyms: ['criticize']
      }]
    }]
  },
  'filigree': {
    word: 'Filigree',
    phonetic: '/ˈfɪlɪɡriː/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Ornamental work of fine (typically gold or silver) wire formed into delicate tracery.',
        example: 'Delicate silver filigree.',
        synonyms: ['fretwork', 'tracery', 'latticework'],
        antonyms: []
      }]
    }]
  },
  'fleece': {
    word: 'Fleece',
    phonetic: '/fliːs/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The woolly covering of a sheep or goat.',
        example: 'As the sheep came out of the water their fleeces were heavy.',
        synonyms: ['wool', 'coat'],
        antonyms: []
      }]
    }]
  },
  'futile': {
    word: 'Futile',
    phonetic: '/ˈfjuːtʌɪl/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Incapable of producing any useful result; pointless.',
        example: 'A futile attempt to keep fans from mounting the stage.',
        synonyms: ['pointless', 'useless', 'ineffectual'],
        antonyms: ['useful', 'effective']
      }]
    }]
  },
  'grotesque': {
    word: 'Grotesque',
    phonetic: '/ɡrəʊˈtɛsk/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Comically or repulsively ugly or distorted.',
        example: 'Grotesque facial distortions.',
        synonyms: ['malformed', 'deformed', 'ugly'],
        antonyms: ['normal', 'beautiful']
      }]
    }]
  },
  'haphazard': {
    word: 'Haphazard',
    phonetic: '/hapˈhazəd/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Lacking any obvious principle of organization.',
        example: 'The kitchen drawers contained a haphazard collection of silver.',
        synonyms: ['random', 'unplanned', 'unsystematic'],
        antonyms: ['systematic', 'methodical']
      }]
    }]
  },
  'hearsay': {
    word: 'Hearsay',
    phonetic: '/ˈhɪəseɪ/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Information received from other people that one cannot adequately substantiate; rumor.',
        example: 'According to hearsay, Bob was in his early twenties.',
        synonyms: ['rumor', 'gossip', 'tittle-tattle'],
        antonyms: ['fact', 'evidence']
      }]
    }]
  },
  'hurtle': {
    word: 'Hurtle',
    phonetic: '/ˈhəːtl/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Move or cause to move at a great speed, typically in a wildly uncontrolled manner.',
        example: 'A runaway car hurtled towards them.',
        synonyms: ['speed', 'rush', 'race'],
        antonyms: ['crawl', 'creep']
      }]
    }]
  },
  'ichthyology': {
    word: 'Ichthyology',
    phonetic: '/ˌɪkθɪˈɒlədʒi/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The branch of zoology that deals with fishes.',
        example: 'He specialized in ichthyology.',
        synonyms: [],
        antonyms: []
      }]
    }]
  },
  'impasse': {
    word: 'Impasse',
    phonetic: '/ˈampas/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A situation in which no progress is possible, especially because of disagreement; a deadlock.',
        example: 'The current political impasse.',
        synonyms: ['deadlock', 'stalemate', 'standoff'],
        antonyms: ['breakthrough']
      }]
    }]
  },
  'impetuous': {
    word: 'Impetuous',
    phonetic: '/ɪmˈpɛtʃʊəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Acting or done quickly and without thought or care.',
        example: 'Her friend was headstrong and impetuous.',
        synonyms: ['impulsive', 'rash', 'hasty'],
        antonyms: ['cautious', 'considered']
      }]
    }]
  },
  'indemnification': {
    word: 'Indemnification',
    phonetic: '/ɪnˌdɛmnɪfɪˈkeɪʃn/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Compensation for harm or loss.',
        example: 'Indemnification for the loss of property.',
        synonyms: ['compensation', 'reimbursement', 'reparation'],
        antonyms: []
      }]
    }]
  },
  'ineluctable': {
    word: 'Ineluctable',
    phonetic: '/ˌɪnɪˈlʌktəbl/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Unable to be resisted or avoided; inescapable.',
        example: 'The ineluctable facts of history.',
        synonyms: ['inescapable', 'inevitable', 'unavoidable'],
        antonyms: ['avoidable', 'evadable']
      }]
    }]
  },
  'inevitable': {
    word: 'Inevitable',
    phonetic: '/ɪnˈɛvɪtəbl/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Certain to happen; unavoidable.',
        example: 'War was inevitable.',
        synonyms: ['unavoidable', 'inescapable', 'certain'],
        antonyms: ['avoidable', 'uncertain']
      }]
    }]
  },
  'insularity': {
    word: 'Insularity',
    phonetic: '/ˌɪnsjʊˈlarɪti/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Ignorance of or lack of interest in cultures, ideas, or peoples outside one\'s own experience.',
        example: 'The insularity of rural life.',
        synonyms: ['narrow-mindedness', 'parochialism'],
        antonyms: ['tolerance', 'broad-mindedness']
      }]
    }]
  },
  'intemperance': {
    word: 'Intemperance',
    phonetic: '/ɪnˈtɛmp(ə)r(ə)ns/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Lack of moderation or restraint.',
        example: 'Intemperance in eating and drinking.',
        synonyms: ['excess', 'overindulgence'],
        antonyms: ['moderation', 'restraint']
      }]
    }]
  },
  'invidious': {
    word: 'Invidious',
    phonetic: '/ɪnˈvɪdɪəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(of an action or situation) likely to arouse or incur resentment or anger in others.',
        example: 'She put herself in an invidious position.',
        synonyms: ['unpleasant', 'awkward', 'difficult'],
        antonyms: ['pleasant', 'desirable']
      }]
    }]
  },
  'jovial': {
    word: 'Jovial',
    phonetic: '/ˈdʒəʊvɪəl/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Cheerful and friendly.',
        example: 'She was in a jovial mood.',
        synonyms: ['cheerful', 'jolly', 'happy'],
        antonyms: ['miserable', 'gloomy']
      }]
    }]
  },
  'jubilant': {
    word: 'Jubilant',
    phonetic: '/ˈdʒuːbɪl(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Feeling or expressing great happiness and triumph.',
        example: 'A large number of jubilant fans ran on to the pitch.',
        synonyms: ['overjoyed', 'exultant', 'triumphant'],
        antonyms: ['despondent']
      }]
    }]
  },
  'judicious': {
    word: 'Judicious',
    phonetic: '/dʒuːˈdɪʃəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Having, showing, or done with good judgment or sense.',
        example: 'The judicious use of pesticides.',
        synonyms: ['wise', 'sensible', 'prudent'],
        antonyms: ['injudicious', 'foolish', 'rash']
      }]
    }]
  },
  'kudos': {
    word: 'Kudos',
    phonetic: '/ˈkjuːdɒs/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Praise and honor received for an achievement.',
        example: 'She was looking for kudos rather than profit.',
        synonyms: ['praise', 'glory', 'honor'],
        antonyms: ['dishonor', 'criticism']
      }]
    }]
  },
  'labyrinth': {
    word: 'Labyrinth',
    phonetic: '/ˈlab(ə)rɪnθ/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A complicated irregular network of passages or paths in which it is difficult to find one\'s way; a maze.',
        example: 'A labyrinth of passages and secret chambers.',
        synonyms: ['maze', 'warren', 'network'],
        antonyms: []
      }]
    }]
  },
  'lackluster': {
    word: 'Lackluster',
    phonetic: '/ˈlaklʌstə/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Lacking in vitality, force, or conviction; uninspired or uninspiring.',
        example: 'No excuses were made for the team\'s lackluster performance.',
        synonyms: ['uninspired', 'colorless', 'dull'],
        antonyms: ['inspired', 'brilliant']
      }]
    }]
  },
  'lethargic': {
    word: 'Lethargic',
    phonetic: '/lɪˈθɑːdʒɪk/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Affected by lethargy; sluggish and apathetic.',
        example: 'I felt tired and a little lethargic.',
        synonyms: ['sluggish', 'inert', 'inactive'],
        antonyms: ['vigorous', 'energetic']
      }]
    }]
  },
  'levity': {
    word: 'Levity',
    phonetic: '/ˈlɛvɪti/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Humor or frivolity, especially the treatment of a serious matter with humor or in a manner lacking due respect.',
        example: 'As an attempt to introduce a note of levity, the words were a disastrous flop.',
        synonyms: ['lightheartedness', 'frivolity', 'humor'],
        antonyms: ['seriousness', 'gravity']
      }]
    }]
  },
  'magnanimous': {
    word: 'Magnanimous',
    phonetic: '/maɡˈnanɪməs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Generous or forgiving, especially toward a rival or less powerful person.',
        example: 'She should be magnanimous in victory.',
        synonyms: ['generous', 'charitable', 'benevolent'],
        antonyms: ['mean', 'selfish']
      }]
    }]
  },
  'malevolence': {
    word: 'Malevolence',
    phonetic: '/məˈlɛv(ə)l(ə)ns/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The state or condition of being malevolent.',
        example: 'His eyes were glowing with malevolence.',
        synonyms: ['malice', 'hostility', 'spite'],
        antonyms: ['benevolence', 'kindness']
      }]
    }]
  },
  'manumit': {
    word: 'Manumit',
    phonetic: '/ˌmanjʊˈmɪt/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Release from slavery; set free.',
        example: 'Old Hampshire, who had manumitted his slaves.',
        synonyms: ['free', 'emancipate', 'liberate'],
        antonyms: ['enslave']
      }]
    }]
  },
  'matrix': {
    word: 'Matrix',
    phonetic: '/ˈmeɪtrɪks/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'An environment or material in which something develops; a surrounding medium or structure.',
        example: 'Free choices become the matrix of personal destiny.',
        synonyms: ['environment', 'medium', 'context'],
        antonyms: []
      }]
    }]
  },
  'megalomania': {
    word: 'Megalomania',
    phonetic: '/ˌmɛɡ(ə)ləˈmeɪnɪə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Obsession with the exercise of power, especially in the domination of others.',
        example: 'He is driven by a kind of megalomania.',
        synonyms: ['delusions of grandeur', 'obsession', 'egomania'],
        antonyms: ['humility', 'modesty']
      }]
    }]
  },
  'mundane': {
    word: 'Mundane',
    phonetic: '/mʌnˈdeɪn/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Lacking interest or excitement; dull.',
        example: 'Seeking a way out of his mundane, humdrum existence.',
        synonyms: ['humdrum', 'dull', 'boring'],
        antonyms: ['extraordinary', 'imaginative']
      }]
    }]
  },
  'myriad': {
    word: 'Myriad',
    phonetic: '/ˈmɪrɪəd/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A countless or extremely great number.',
        example: 'Networks connecting a myriad of computers.',
        synonyms: ['multitude', 'plethora', 'mass'],
        antonyms: ['handful']
      }]
    }]
  },
  'mitigate': {
    word: 'Mitigate',
    phonetic: '/ˈmɪtɪɡeɪt/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Make less severe, serious, or painful.',
        example: 'He wanted to mitigate misery in the world.',
        synonyms: ['alleviate', 'reduce', 'diminish'],
        antonyms: ['aggravate', 'increase']
      }]
    }]
  },
  'narcissism': {
    word: 'Narcissism',
    phonetic: '/ˈnɑːsɪsɪz(ə)m/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'Excessive interest in or admiration of oneself and one\'s physical appearance.',
        example: 'His emotional development was hindered by his narcissism.',
        synonyms: ['vanity', 'self-love', 'conceit'],
        antonyms: ['modesty', 'humility']
      }]
    }]
  },
  'nascent': {
    word: 'Nascent',
    phonetic: '/ˈnas(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(especially of a process or organization) just coming into existence and beginning to display signs of future potential.',
        example: 'The nascent space industry.',
        synonyms: ['budding', 'emerging', 'embryonic'],
        antonyms: ['dying', 'shrinking']
      }]
    }]
  },
  'nebulous': {
    word: 'Nebulous',
    phonetic: '/ˈnɛbjʊləs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'In the form of a cloud or haze; hazy. (of a concept or idea) unclear, vague, or ill-defined.',
        example: 'Nebulous concepts like quality of life.',
        synonyms: ['indistinct', 'unclear', 'vague'],
        antonyms: ['clear', 'distinct']
      }]
    }]
  },
  'nefarious': {
    word: 'Nefarious',
    phonetic: '/nɪˈfɛːrɪəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(typically of an action or activity) wicked or criminal.',
        example: 'The nefarious activities of the organized-crime syndicates.',
        synonyms: ['wicked', 'evil', 'sinful'],
        antonyms: ['good', 'admirable']
      }]
    }]
  },
  'nostalgia': {
    word: 'Nostalgia',
    phonetic: '/nɒˈstaldʒə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A sentimental longing or wistful affection for the past.',
        example: 'I was overcome with acute nostalgia for my days in college.',
        synonyms: ['reminiscence', 'remembrance', 'wistfulness'],
        antonyms: []
      }]
    }]
  },
  'novice': {
    word: 'Novice',
    phonetic: '/ˈnɒvɪs/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A person new to or inexperienced in a field or situation.',
        example: 'He was a complete novice in foreign affairs.',
        synonyms: ['beginner', 'learner', 'newcomer'],
        antonyms: ['expert', 'veteran']
      }]
    }]
  },
  'obfuscate': {
    word: 'Obfuscate',
    phonetic: '/ˈɒbfʌskeɪt/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Render obscure, unclear, or unintelligible.',
        example: 'The spelling changes will deform some familiar words and obfuscate their etymological origins.',
        synonyms: ['obscure', 'confuse', 'blur'],
        antonyms: ['clarify', 'elucidate']
      }]
    }]
  },
  'oblivious': {
    word: 'Oblivious',
    phonetic: '/əˈblɪvɪəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Not aware of or not concerned about what is happening around one.',
        example: 'She became absorbed, oblivious to the passage of time.',
        synonyms: ['unaware', 'unconscious', 'heedless'],
        antonyms: ['aware', 'conscious']
      }]
    }]
  },
  'obscure': {
    word: 'Obscure',
    phonetic: '/əbˈskjʊə/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Not discovered or known about; uncertain.',
        example: 'His origins and parentage are obscure.',
        synonyms: ['unclear', 'unknown', 'doubtful'],
        antonyms: ['clear', 'famous']
      }]
    }]
  },
  'obsolete': {
    word: 'Obsolete',
    phonetic: '/ˈɒbsəliːt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'No longer produced or used; out of date.',
        example: 'The disposal of old and obsolete machinery.',
        synonyms: ['outdated', 'outmoded', 'old-fashioned'],
        antonyms: ['current', 'modern', 'new']
      }]
    }]
  },
  'ominous': {
    word: 'Ominous',
    phonetic: '/ˈɒmɪnəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Giving the impression that something bad or unpleasant is going to happen; threatening; inauspicious.',
        example: 'There were ominous dark clouds gathering overhead.',
        synonyms: ['threatening', 'menacing', 'baleful'],
        antonyms: ['promising', 'auspicious']
      }]
    }]
  },
  'opulent': {
    word: 'Opulent',
    phonetic: '/ˈɒpjʊl(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Ostentatiously rich and luxurious or lavish.',
        example: 'The opulent comfort of a limousine.',
        synonyms: ['luxurious', 'sumptuous', 'palatial'],
        antonyms: ['poverty-stricken', 'wretched']
      }]
    }]
  },
  'ostentatious': {
    word: 'Ostentatious',
    phonetic: '/ˌɒstɛnˈteɪʃəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Characterized by vulgar or pretentious display; designed to impress or attract notice.',
        example: 'Books that people buy and display in an ostentatious way but never actually finish.',
        synonyms: ['showy', 'pretentious', 'flamboyant'],
        antonyms: ['plain', 'modest']
      }]
    }]
  },
  'ostracize': {
    word: 'Ostracize',
    phonetic: '/ˈɒstrəsʌɪz/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Exclude (someone) from a society or group.',
        example: 'A group of people who have been ridiculed, ostracized, and persecuted.',
        synonyms: ['exclude', 'shun', 'reject'],
        antonyms: ['welcome', 'accept']
      }]
    }]
  },
  'overt': {
    word: 'Overt',
    phonetic: '/əʊˈvəːt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Done or shown openly; plainly or readily apparent, not secret or hidden.',
        example: 'An overt act of aggression.',
        synonyms: ['undisguised', 'open', 'clear'],
        antonyms: ['covert', 'secret']
      }]
    }]
  },
  'palatable': {
    word: 'Palatable',
    phonetic: '/ˈpalətəb(ə)l/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(of food or drink) pleasant to taste. (of an action or proposal) acceptable or satisfactory.',
        example: 'A very palatable local red wine.',
        synonyms: ['tasty', 'appetizing', 'acceptable'],
        antonyms: ['tasteless', 'unacceptable']
      }]
    }]
  },
  'paragon': {
    word: 'Paragon',
    phonetic: '/ˈparəɡ(ə)n/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A person or thing regarded as a perfect example of a particular quality.',
        example: 'It would have taken a paragon of virtue not to feel viciously jealous.',
        synonyms: ['model', 'ideal', 'epitome'],
        antonyms: []
      }]
    }]
  },
  'paradox': {
    word: 'Paradox',
    phonetic: '/ˈparədɒks/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A seemingly absurd or self-contradictory statement or proposition that when investigated or explained may prove to be well founded or true.',
        example: 'In a paradox, he has discovered that stepping back from his job has increased the rewards he gleans from it.',
        synonyms: ['contradiction', 'inconsistency', 'irony'],
        antonyms: []
      }]
    }]
  },
  'pariah': {
    word: 'Pariah',
    phonetic: '/pəˈrʌɪə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'An outcast.',
        example: 'They were treated as social pariahs.',
        synonyms: ['outcast', 'leper', 'undesirable'],
        antonyms: []
      }]
    }]
  },
  'paucity': {
    word: 'Paucity',
    phonetic: '/ˈpɔːsɪti/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The presence of something only in small or insufficient quantities or amounts; scarcity.',
        example: 'A paucity of information.',
        synonyms: ['scarcity', 'shortage', 'dearth'],
        antonyms: ['abundance', 'plenty']
      }]
    }]
  },
  'pedantic': {
    word: 'Pedantic',
    phonetic: '/pɪˈdantɪk/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Of or like a pedant.',
        example: 'Many of the essays are long, dense, and sometimes pedantic.',
        synonyms: ['scrupulous', 'precise', 'exact'],
        antonyms: ['informal', 'imprecise']
      }]
    }]
  },
  'penchant': {
    word: 'Penchant',
    phonetic: '/ˈpɒ̃ʃɒ̃/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A strong or habitual liking for something or tendency to do something.',
        example: 'He has a penchant for adopting stray dogs.',
        synonyms: ['liking', 'fondness', 'preference'],
        antonyms: ['dislike', 'aversion']
      }]
    }]
  },
  'perfidious': {
    word: 'Perfidious',
    phonetic: '/pəˈfɪdɪəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Deceitful and untrustworthy.',
        example: 'A perfidious lover.',
        synonyms: ['treacherous', 'deceitful', 'disloyal'],
        antonyms: ['faithful', 'loyal']
      }]
    }]
  },
  'perfunctory': {
    word: 'Perfunctory',
    phonetic: '/pəˈfʌŋ(k)t(ə)ri/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(of an action or gesture) carried out with a minimum of effort or reflection.',
        example: 'He gave a perfunctory nod.',
        synonyms: ['cursory', 'desultory', 'quick'],
        antonyms: ['thorough', 'careful']
      }]
    }]
  },
  'pervasive': {
    word: 'Pervasive',
    phonetic: '/pəˈveɪsɪv/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(especially of an unwelcome influence or physical effect) spreading widely throughout an area or a group of people.',
        example: 'Ageism is pervasive and entrenched in our society.',
        synonyms: ['prevalent', 'penetrating', 'pervading'],
        antonyms: ['rare', 'scarce']
      }]
    }]
  },
  'phlegmatic': {
    word: 'Phlegmatic',
    phonetic: '/flɛɡˈmatɪk/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(of a person) having an unemotional and stolidly calm disposition.',
        example: 'The phlegmatic British character.',
        synonyms: ['calm', 'cool', 'composed'],
        antonyms: ['excitable', 'emotional']
      }]
    }]
  },
  'placate': {
    word: 'Placate',
    phonetic: '/pləˈkeɪt/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Make (someone) less angry or hostile.',
        example: 'They attempted to placate the students with promises.',
        synonyms: ['pacify', 'calm', 'appease'],
        antonyms: ['provoke', 'anger']
      }]
    }]
  },
  'plethora': {
    word: 'Plethora',
    phonetic: '/ˈplɛθ(ə)rə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A large or excessive amount of (something).',
        example: 'A plethora of committees and subcommittees.',
        synonyms: ['excess', 'abundance', 'surplus'],
        antonyms: ['dearth', 'shortage']
      }]
    }]
  },
  'pragmatic': {
    word: 'Pragmatic',
    phonetic: '/praɡˈmatɪk/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.',
        example: 'A pragmatic approach to politics.',
        synonyms: ['practical', 'sensible', 'realistic'],
        antonyms: ['impractical', 'idealistic']
      }]
    }]
  },
  'precarious': {
    word: 'Precarious',
    phonetic: '/prɪˈkɛːrɪəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Not securely held or in position; dangerously likely to fall or collapse.',
        example: 'A precarious ladder.',
        synonyms: ['unstable', 'insecure', 'dangerous'],
        antonyms: ['stable', 'safe']
      }]
    }]
  },
  'precipitate': {
    word: 'Precipitate',
    phonetic: '/prɪˈsɪpɪteɪt/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Cause (an event or situation, typically one that is bad or undesirable) to happen suddenly, unexpectedly, or prematurely.',
        example: 'The incident precipitated a political crisis.',
        synonyms: ['trigger', 'spark', 'hasten'],
        antonyms: ['prevent', 'delay']
      }]
    }]
  },
  'precursor': {
    word: 'Precursor',
    phonetic: '/prɪˈkəːsə/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A person or thing that comes before another of the same kind; a forerunner.',
        example: 'A three-stringed precursor of the violin.',
        synonyms: ['forerunner', 'predecessor', 'ancestor'],
        antonyms: []
      }]
    }]
  },
  'presumptuous': {
    word: 'Presumptuous',
    phonetic: '/prɪˈzʌm(p)tʃʊəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(of a person or their behavior) failing to observe the limits of what is permitted or appropriate.',
        example: 'I hope I won\'t be considered presumptuous if I offer some advice.',
        synonyms: ['arrogant', 'bold', 'brazen'],
        antonyms: ['polite', 'modest']
      }]
    }]
  },
  'prevalent': {
    word: 'Prevalent',
    phonetic: '/ˈprɛv(ə)l(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Widespread in a particular area or at a particular time.',
        example: 'The social ills prevalent in society today.',
        synonyms: ['widespread', 'common', 'ubiquitous'],
        antonyms: ['rare', 'uncommon']
      }]
    }]
  },
  'proclivity': {
    word: 'Proclivity',
    phonetic: '/prəˈklɪvɪti/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'A tendency to choose or do something regularly; an inclination or predisposition toward a particular thing.',
        example: 'A proclivity for hard work.',
        synonyms: ['inclination', 'tendency', 'leaning'],
        antonyms: ['aversion', 'dislike']
      }]
    }]
  },
  'prodigal': {
    word: 'Prodigal',
    phonetic: '/ˈprɒdɪɡ(ə)l/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Spending money or resources freely and recklessly; wastefully extravagant.',
        example: 'Prodigal habits.',
        synonyms: ['wasteful', 'extravagant', 'spendthrift'],
        antonyms: ['thrifty', 'frugal']
      }]
    }]
  },
  'prodigious': {
    word: 'Prodigious',
    phonetic: '/prəˈdɪdʒəs/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Remarkably or impressively great in extent, size, or degree.',
        example: 'The stove consumed a prodigious amount of fuel.',
        synonyms: ['enormous', 'huge', 'colossal'],
        antonyms: ['small', 'tiny']
      }]
    }]
  },
  'prolific': {
    word: 'Prolific',
    phonetic: '/prəˈlɪfɪk/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: '(of a plant, animal, or person) producing much fruit or foliage or many offspring.',
        example: 'In captivity, tigers are prolific breeders.',
        synonyms: ['productive', 'creative', 'fertile'],
        antonyms: ['unproductive', 'barren']
      }]
    }]
  },
  'propensity': {
    word: 'Propensity',
    phonetic: '/prəˈpɛnsɪti/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'An inclination or natural tendency to behave in a particular way.',
        example: 'A propensity for violence.',
        synonyms: ['tendency', 'inclination', 'predisposition'],
        antonyms: []
      }]
    }]
  },
  'prosaic': {
    word: 'Prosaic',
    phonetic: '/prə(ʊ)ˈzeɪɪk/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Having the style or diction of prose; lacking poetic beauty.',
        example: 'Prosaic language can\'t convey the experience.',
        synonyms: ['ordinary', 'everyday', 'commonplace'],
        antonyms: ['poetic', 'inspiring']
      }]
    }]
  },
  'prudent': {
    word: 'Prudent',
    phonetic: '/ˈpruːd(ə)nt/',
    meanings: [{
      partOfSpeech: 'adjective',
      definitions: [{
        definition: 'Acting with or showing care and thought for the future.',
        example: 'No prudent money manager would authorize a loan without knowing its purpose.',
        synonyms: ['wise', 'sensible', 'cautious'],
        antonyms: ['imprudent', 'reckless']
      }]
    }]
  },
  'quell': {
    word: 'Quell',
    phonetic: '/kwɛl/',
    meanings: [{
      partOfSpeech: 'verb',
      definitions: [{
        definition: 'Put an end to (a rebellion or other disorder), typically by the use of force.',
        example: 'Extra police were called to quell the disturbance.',
        synonyms: ['suppress', 'silence', 'subdue'],
        antonyms: ['provoke', 'agitate']
      }]
    }]
  },
  'zenith': {
    word: 'Zenith',
    phonetic: '/ˈzɛnɪθ/',
    meanings: [{
      partOfSpeech: 'noun',
      definitions: [{
        definition: 'The time at which something is most powerful or successful.',
        example: 'Under Justinian, the Byzantine Empire reached its zenith.',
        synonyms: ['highest point', 'peak', 'acme'],
        antonyms: ['nadir', 'bottom']
      }]
    }]
  }
};

// Initial Vocabulary List (Can be expanded)
export const CSE_VOCABULARY: VocabularyItem[] = [
  'abate', 'aberration', 'acquiesce', 'adamant', 'affiliate', 'affliction', 'alacrity', 'alleviate', 'ambiguous', 'ambivalent', 'amicable', 'apathy', 'aphasia', 'axiom',
  'beleaguer', 'belligerent', 'benevolent', 'benign', 'bolster', 'brazen', 'brevity', 'cacophony', 'candid', 'capitulate', 'clandestine', 'conceit',
  'dainty', 'debilitate', 'deference', 'desuetude', 'detonation', 'diligent', 'disdain', 'diurnal', 'dogmatic', 'dolorous', 'doppelganger', 'droll',
  'eclectic', 'effrontery', 'elixir', 'elucidate', 'enigma', 'ennui', 'ephemeral', 'equivalence', 'euphoria', 'evident', 'exhume', 'extol',
  'fastidious', 'fervent', 'filigree', 'fleece', 'fortitude', 'frugal', 'futile', 'garrulous', 'gregarious', 'grotesque',
  'hackneyed', 'haphazard', 'haughty', 'hearsay', 'hinder', 'hurtle', 'ichthyology', 'iconoclast', 'imminent', 'impasse', 'impeccable', 'impetuous',
  'indemnification', 'ineluctable', 'inevitable', 'insularity', 'intemperance', 'invidious', 'jovial', 'jubilant', 'judicious', 'kudos',
  'labyrinth', 'lackluster', 'lethargic', 'levity', 'magnanimous', 'malevolence', 'manumit', 'matrix', 'megalomania', 'mitigate', 'mundane', 'myriad', 'narcissism', 'nascent', 'nebulous', 'nefarious', 'nostalgia', 'novice',
  'obfuscate', 'oblivious', 'obscure', 'obsolete', 'ominous', 'opulent', 'ostentatious', 'ostracize', 'overt', 'palatable', 'paragon', 'paradox', 'pariah', 'paucity', 'pedantic', 'penchant', 'perfidious', 'perfunctory', 'pervasive', 'phlegmatic', 'placate', 'plethora', 'pragmatic', 'precarious', 'precipitate', 'precursor', 'presumptuous', 'prevalent', 'proclivity', 'prodigal', 'prodigious', 'prolific', 'propensity', 'prosaic', 'prudent', 'quell', 'quixotic', 'recalcitrant', 'resilient', 'sagacious', 'scrutinize',
  'taciturn', 'tolerance', 'ubiquitous', 'vacillate', 'venerate', 'wane', 'wary', 'xenophobia', 'yield', 'zealous', 'zenith'
];
