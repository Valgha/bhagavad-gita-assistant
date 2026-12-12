/* Hand-curated map from human situations to Bhagavad Gita verses.
   No AI: each topic lists keywords/phrases people actually say, a short note on
   where this situation appears in the Gita, and the verses ("chapter.verse") that speak to it. */
window.GITA_CHAPTERS = {
  1: ["Arjuna Vishada Yoga", "The armies stand ready at Kurukshetra. Arjuna sees his teachers, cousins and friends on both sides, and his courage collapses."],
  2: ["Sankhya Yoga", "Krishna begins to teach: the Self is eternal, grief is misplaced, and one must act without clinging to results. Contains the famous description of the steady-minded person."],
  3: ["Karma Yoga", "Why action cannot be avoided, and how to act selflessly as an offering. Also the nature of desire and anger as the enemy within."],
  4: ["Jnana Karma Sannyasa Yoga", "Krishna explains why he takes birth, the value of knowledge and a teacher, and how action can be freed from bondage."],
  5: ["Karma Sannyasa Yoga", "Renunciation and selfless action compared. The wise act like a lotus leaf that stays dry in water."],
  6: ["Dhyana Yoga", "The practice of meditation, mastery of the restless mind, and the balanced life."],
  7: ["Jnana Vijnana Yoga", "Krishna describes his nature, and the four kinds of people who turn to him."],
  8: ["Akshara Brahma Yoga", "What happens at death, and how to remember the Divine at the last moment."],
  9: ["Raja Vidya Raja Guhya Yoga", "The royal secret: simple devotion, offering even a leaf or flower with love."],
  10: ["Vibhuti Yoga", "Krishna lists his glories: wherever there is excellence, it is a spark of him."],
  11: ["Vishvarupa Darshana Yoga", "Arjuna is shown the universal form, and is overwhelmed with awe and fear."],
  12: ["Bhakti Yoga", "The path of devotion, and the qualities of the devotee who is dear to Krishna."],
  13: ["Kshetra Kshetrajna Vibhaga Yoga", "The field (body) and the knower of the field (Self). Qualities of true knowledge."],
  14: ["Gunatraya Vibhaga Yoga", "The three qualities of nature: goodness, passion and inertia, and how to rise above them."],
  15: ["Purushottama Yoga", "The cosmic tree, and the Supreme Person beyond the perishable and the imperishable."],
  16: ["Daivasura Sampad Vibhaga Yoga", "Divine and demonic qualities, and the three gates to hell: desire, anger and greed."],
  17: ["Shraddhatraya Vibhaga Yoga", "Faith, food, sacrifice, austerity and charity, each in three kinds."],
  18: ["Moksha Sannyasa Yoga", "The grand conclusion: renunciation, duty by one's own nature, and complete surrender to the Divine."]
};

window.GITA_TOPICS = [
  {
    id: "lost",
    title: "Feeling lost, confused, not knowing what to do",
    keys: ["lost", "confused", "confusion", "stuck", "dont know what to do", "don't know what to do", "what to do", "no direction", "directionless", "overwhelmed", "cant decide", "can't decide", "decision", "dilemma", "crossroads", "helpless", "what is going on", "what's going on", "whats going on", "breaking down", "falling apart", "give me guidance", "guidance", "need help", "need advice", "advice"],
    intro: "This is exactly where the Gita begins. Arjuna stands between two armies, his body trembling and his mind spinning, and he drops his bow. He is so confused he cannot tell right from wrong. At last he stops pretending to be strong, surrenders to Krishna as a student, and asks to be told clearly what is best for him. The whole Gita is the answer to that one honest request.",
    refs: ["1.29", "1.30", "2.7", "2.8", "2.2", "2.3", "18.73"]
  },
  {
    id: "setting",
    title: "The setting: what is happening in the Gita",
    keys: ["what is the gita about", "what is gita", "gita about", "story", "setting", "beginning", "who is arjuna", "who is krishna", "mahabharata", "kurukshetra", "background", "introduction", "overview", "start from the beginning", "where to start"],
    intro: "The Gita is a conversation on a battlefield, right before the great war of Kurukshetra begins. The blind king Dhritarashtra asks his minister Sanjaya what is happening, and Sanjaya narrates how the warrior Arjuna, seeing his own relatives on the other side, breaks down. Krishna, who is serving as his charioteer, then teaches him.",
    refs: ["1.1", "1.21", "1.25", "1.46", "1.47", "2.1", "2.2"]
  },
  {
    id: "grief",
    title: "Grief, sadness and losing someone",
    keys: ["grief", "grieving", "sad", "sadness", "sorrow", "cry", "crying", "loss", "lost someone", "lost a loved one", "lost my father", "lost my mother", "lost my dad", "lost my mom", "lost my husband", "lost my wife", "lost my son", "lost my daughter", "lost my brother", "lost my sister", "lost my friend", "lost my parents", "lost my grandfather", "lost my grandmother", "lost my grandma", "lost my grandpa", "lost my pet", "lost my dog", "passed away", "died", "death of", "mourning", "heartbroken", "heartbreak", "miss them", "bereavement", "funeral", "loved one", "tears", "pain of losing"],
    intro: "Krishna's first lesson to Arjuna is about grief. He says the wise grieve neither for the living nor for the dead. The body comes and goes, like clothes being changed, but the Self within is never born and never dies.",
    refs: ["2.11", "2.13", "2.20", "2.22", "2.23", "2.27", "2.30"]
  },
  {
    id: "death",
    title: "Death, dying, and what happens after",
    keys: ["death", "die", "dying", "afraid of dying", "fear of death", "after death", "afterlife", "after life", "rebirth", "reincarnation", "next life", "last moment", "soul after", "mortality", "mortal", "heaven", "end of life", "born again"],
    intro: "The Gita treats death as a doorway, not an ending. Krishna explains that the Self passes from one body to another, and that the thought we hold at the final moment shapes where we go next. This is why he asks Arjuna to remember him at all times.",
    refs: ["2.13", "2.20", "2.22", "2.27", "8.5", "8.6", "8.13", "15.8"]
  },
  {
    id: "self",
    title: "Who am I? The nature of the Self",
    keys: ["who am i", "soul", "self", "atman", "the real me", "identity", "true self", "what am i", "consciousness", "body and soul", "eternal", "immortal", "purpose of existence", "meaning of life", "existence", "why am i here", "why are we here", "meaning", "inner self"],
    intro: "Krishna's central teaching is that you are not the body or the mind but the eternal Self that witnesses them. Weapons cannot cut it, fire cannot burn it, and water cannot wet it.",
    refs: ["2.16", "2.17", "2.19", "2.20", "2.23", "2.24", "13.2", "15.7"]
  },
  {
    id: "karma-results",
    title: "Doing your work without obsessing over results",
    keys: ["results", "outcome", "result", "reward", "fruit", "fruits of action", "worry about results", "expectations", "expectation", "expect", "attachment to results", "work without", "karma yoga", "what is karma", "do my best", "effort", "hard work", "working hard", "career", "job", "work", "motivation to work", "why work", "success", "achievement", "ambition"],
    intro: "This is perhaps the most quoted verse of the Gita. Krishna tells Arjuna that his right is only to the action, never to its fruits. Do the work with full attention, then let go of the outcome. This is not carelessness. It is freedom from the anxiety that comes from clinging to results.",
    refs: ["2.47", "2.48", "3.19", "5.10", "18.6", "12.11", "4.20"]
  },
  {
    id: "failure",
    title: "Failure, disappointment and setbacks",
    keys: ["failure", "failed", "fail", "disappointed", "disappointment", "setback", "rejected", "rejection", "didn't succeed", "didnt succeed", "lost the game", "lost the match", "not good enough", "failing", "mistake", "mistakes", "regret", "regrets", "wasted", "wasted time", "missed opportunity", "defeat", "exam", "exams", "lost my job", "laid off", "fired", "got fired", "layoff", "unemployed", "unemployment", "didn't get the job", "didnt get the job", "failed my exam"],
    intro: "The Gita treats success and failure as two sides of the same coin. Krishna asks Arjuna to stay steady in both, to act from a place that does not depend on how things turn out. A person who is centred like this is not shattered by loss.",
    refs: ["2.38", "2.48", "2.47", "4.22", "18.26", "12.18", "12.19"]
  },
  {
    id: "anxiety",
    title: "Anxiety, fear and worry",
    keys: ["anxiety", "anxious", "worry", "worried", "worrying", "fear", "afraid", "scared", "nervous", "panic", "stress", "stressed", "tension", "uneasy", "restless", "overthinking", "overthink", "future", "uncertain", "uncertainty", "insecure", "insecurity", "terrified", "dread"],
    intro: "Krishna's remedy for fear is not courage by force but a shift in what you rely on. He tells Arjuna that even a little of this wisdom saves us from great fear, and that the person who is free from attachment, fear and anger finds peace in Him. In the end he says simply: do not grieve.",
    refs: ["2.40", "4.10", "12.15", "18.66", "9.22", "2.56", "11.50"]
  },
  {
    id: "anger",
    title: "Anger and losing your temper",
    keys: ["anger", "angry", "rage", "furious", "temper", "mad at", "irritated", "irritation", "frustrated", "frustration", "hate", "hatred", "resentment", "resent", "revenge", "annoyed", "short tempered", "lose my temper", "snap", "lash out", "bitter", "bitterness", "grudge"],
    intro: "Krishna traces anger to its source with a precise chain: dwelling on objects of the senses leads to attachment, attachment to desire, desire to anger, anger to delusion, delusion to loss of memory, then loss of reason, and finally ruin. The way out is to break the chain early, at the stage of dwelling and attachment.",
    refs: ["2.62", "2.63", "3.37", "16.21", "5.23", "5.26", "12.13"]
  },
  {
    id: "desire",
    title: "Desire, temptation, addiction and cravings",
    keys: ["desire", "desires", "craving", "cravings", "temptation", "tempted", "addiction", "addicted", "lust", "habit", "bad habit", "bad habits", "cant stop", "can't stop", "give up", "quit", "porn", "alcohol", "smoking", "drinking", "drugs", "phone addiction", "scrolling", "social media", "greed for", "pleasure", "indulge", "indulgence", "self control", "self-control", "willpower", "discipline", "temptations", "urges", "urge"],
    intro: "When Arjuna asks what drives a person to do wrong even against their own will, Krishna names it: desire and its offspring, anger. It is an insatiable fire that clouds judgement. His advice is to master the senses first, and then rest the mind in something higher than desire.",
    refs: ["3.36", "3.37", "3.39", "3.41", "3.43", "2.58", "2.60", "2.61", "2.70", "5.22"]
  },
  {
    id: "mind",
    title: "A restless mind, focus and meditation",
    keys: ["mind", "restless mind", "focus", "concentrate", "concentration", "distracted", "distraction", "meditate", "meditation", "meditating", "cant focus", "can't focus", "wandering mind", "mind wanders", "mind wandering", "thoughts", "racing thoughts", "monkey mind", "attention", "mindful", "mindfulness", "calm my mind", "control my mind", "control the mind", "yoga", "dhyana", "sit quietly", "silence"],
    intro: "Arjuna says what we all feel: the mind is restless, turbulent, strong and obstinate, and controlling it seems as hard as controlling the wind. Krishna agrees that it is hard, then shows how it can be done: through steady practice and detachment, and by finding one anchor for the mind to return to.",
    refs: ["6.34", "6.35", "6.26", "6.5", "6.6", "6.10", "6.11", "6.12", "6.19", "6.25"]
  },
  {
    id: "peace",
    title: "Peace, happiness and contentment",
    keys: ["peace", "peaceful", "inner peace", "happiness", "happy", "joy", "contentment", "content", "satisfied", "satisfaction", "calm", "serenity", "tranquil", "how to be happy", "find peace", "be at peace", "unhappy", "not happy", "empty", "emptiness", "fulfillment", "fulfilment", "fulfilled", "meaningless", "void"],
    intro: "Krishna describes the peace of one who moves among the world's objects with the senses held in check, like an ocean that stays still as rivers pour into it. Such a person is not stirred by desires entering, and only that person finds peace. He says that without it, there is no happiness.",
    refs: ["2.64", "2.65", "2.66", "2.70", "2.71", "5.29", "6.7", "12.12", "18.37"]
  },
  {
    id: "steady",
    title: "Staying steady in good times and bad",
    keys: ["ups and downs", "mood swings", "emotional", "emotions", "stable", "stability", "steady", "balance", "balanced", "equanimity", "composure", "unshaken", "pleasure and pain", "highs and lows", "praise and blame", "criticism", "criticised", "criticized", "insult", "insulted", "handle criticism", "react", "overreact", "sensitive", "cope", "coping", "resilience", "resilient", "endure", "tolerate", "patience", "patient"],
    intro: "Krishna says that pleasure and pain, heat and cold, come and go. They are impermanent, so endure them. A person who is not disturbed by them, and who remains the same in joy and sorrow, is fit for immortality. He then describes the steady-minded person, one of the most loved passages in the Gita.",
    refs: ["2.14", "2.15", "2.38", "2.55", "2.56", "12.18", "12.19", "14.24", "6.7"]
  },
  {
    id: "duty",
    title: "Duty, responsibility and doing what is right",
    keys: ["duty", "dharma", "what is dharma", "responsibility", "responsibilities", "obligation", "what is right", "right thing", "right and wrong", "moral", "morals", "ethics", "ethical", "conscience", "burden", "commitment", "obligations", "family duty", "role", "obligated"],
    intro: "Arjuna wants to walk away from his duty because it is painful. Krishna says that it is better to follow your own duty imperfectly than to follow another's perfectly. Duty done without selfish motive purifies us rather than binding us.",
    refs: ["3.35", "2.31", "2.33", "3.8", "3.19", "18.47", "18.48", "18.45", "18.46"]
  },
  {
    id: "purpose",
    title: "Finding your path and purpose",
    keys: ["purpose", "my purpose", "life purpose", "calling", "vocation", "passion", "path", "my path", "find my way", "what should i do with my life", "career choice", "career confusion", "which career", "profession", "talent", "talents", "strength", "strengths", "nature", "my nature", "suited for", "right path", "own path", "dream", "dreams", "future plans", "goal", "goals", "aim"],
    intro: "Krishna says each person has a nature, and the work that suits it is where they will find their fulfilment. He says that a person attains perfection by being devoted to their own work, and that it is better to do your own duty, even if imperfect, than another's, even if well done.",
    refs: ["3.35", "18.45", "18.46", "18.47", "18.48", "3.8", "9.27"]
  },
  {
    id: "motivation",
    title: "Giving up, lacking motivation, needing courage",
    keys: ["motivation", "motivate", "motivated", "demotivated", "unmotivated", "give up", "giving up", "quit", "quitting", "courage", "brave", "bravery", "weak", "weakness", "tired", "exhausted", "no energy", "no strength", "inspiration", "inspire", "inspired", "get up", "arise", "stand up", "rise", "determination", "determined", "perseverance", "persevere", "keep going", "tough time", "hard time", "struggling", "struggle"],
    intro: "Krishna's very first words to the collapsed Arjuna are a challenge, not comfort: do not yield to weakness, it does not become you; cast off this petty faintheartedness and arise. Throughout the Gita he returns to the same call, that you must lift yourself by your own effort.",
    refs: ["2.2", "2.3", "2.37", "4.42", "6.5", "6.6", "11.33", "18.58"]
  },
  {
    id: "depression",
    title: "Hopelessness and feeling low",
    keys: ["depressed", "depression", "hopeless", "hopelessness", "feeling low", "low", "worthless", "useless", "no point", "pointless", "want to die", "suicide", "suicidal", "end it", "no reason to live", "can't go on", "cant go on", "numb", "hurting", "darkness", "dark time", "alone and sad", "despair", "despondent", "despondency"],
    intro: "If you are in real danger or thinking of ending your life, please contact a local emergency number or a crisis helpline right now, and tell someone you trust. The Gita is a companion to that, not a replacement. Arjuna's despair is the first chapter, and the book exists because despair is not the end. Krishna tells him his low state is not worthy of him, and that his Self is untouched by it. He reminds him that no one who strives for good ever meets a bad end.",
    refs: ["2.2", "2.3", "6.5", "6.40", "2.14", "18.66", "9.31"]
  },
  {
    id: "self-lift",
    title: "Being your own friend: self-improvement and self-worth",
    keys: ["self improvement", "self-improvement", "improve myself", "better person", "become better", "self worth", "self-worth", "self esteem", "self-esteem", "confidence", "confident", "self confidence", "believe in myself", "doubt myself", "self doubt", "self-doubt", "inferior", "inferiority", "my own enemy", "own worst enemy", "hard on myself", "self hatred", "insecure about myself", "lack confidence", "inner critic", "growth", "grow"],
    intro: "Krishna gives a short, powerful instruction: lift yourself by yourself, and do not let yourself sink. The Self alone is a friend of the self, and the Self alone is its own enemy. Whether your mind is your ally or your adversary depends on how you train it.",
    refs: ["6.5", "6.6", "6.7", "18.58", "9.30", "9.31"]
  },
  {
    id: "guilt",
    title: "Guilt, past mistakes and second chances",
    keys: ["guilt", "guilty", "sin", "sinner", "sinned", "shame", "ashamed", "past mistakes", "past mistake", "wrong thing", "did something wrong", "forgive myself", "forgiveness", "forgive", "redemption", "repent", "repentance", "regret my past", "bad person", "made a mistake", "second chance", "start over", "fresh start", "wrongdoing"],
    intro: "Krishna offers real hope here. He says that even if you are the most sinful of all sinners, you will cross over all evil by the raft of knowledge. If even a person of very bad conduct turns to him with undivided devotion, he must be regarded as righteous, for he has rightly resolved. And his final promise is that he will free you from all sins.",
    refs: ["4.36", "4.37", "4.38", "9.30", "9.31", "18.66", "5.10"]
  },
  {
    id: "devotion",
    title: "Devotion, faith and surrender to God",
    keys: ["devotion", "devotee", "bhakti", "love god", "love of god", "faith", "faithful", "surrender", "trust god", "trust in god", "trust the universe", "pray", "prayer", "praying", "worship", "god", "divine", "krishna", "lord", "temple", "offering", "how to pray", "how to worship", "spiritual", "spirituality", "religion", "religious", "belief", "believe", "believe in god"],
    intro: "In the ninth chapter, Krishna calls this the royal secret. He does not demand elaborate rituals. If anyone offers him a leaf, a flower, a fruit or water with love, he accepts it. He promises that those who think of him with steady devotion are looked after by him, and that he carries what they lack and protects what they have.",
    refs: ["9.22", "9.26", "9.27", "9.34", "12.6", "12.7", "12.8", "18.65", "18.66"]
  },
  {
    id: "doubt",
    title: "Doubt, skepticism and questioning",
    keys: ["doubt", "doubts", "doubting", "skeptic", "skeptical", "sceptical", "skepticism", "question", "questions", "questioning", "don't believe", "dont believe", "unsure about god", "do not believe", "atheist", "atheism", "agnostic", "is god real", "does god exist", "proof", "evidence", "uncertain about faith", "lost faith", "no faith", "faith crisis"],
    intro: "The Gita does not ask for blind belief. Arjuna questions Krishna again and again, and Krishna answers every time. He does say that the one who is ignorant, faithless and doubting perishes, and that doubt is cut away by knowledge, so he urges Arjuna to take up the sword of wisdom and stand.",
    refs: ["4.40", "4.41", "4.42", "17.3", "4.34", "18.63"]
  },
  {
    id: "ego",
    title: "Ego, pride and arrogance",
    keys: ["ego", "egoistic", "egotistic", "pride", "proud", "arrogance", "arrogant", "conceit", "conceited", "boast", "boasting", "show off", "vanity", "vain", "superiority", "superior", "i am better", "narcissism", "narcissist", "humility", "humble", "be humble", "stubborn", "stubbornness", "i know best"],
    intro: "Krishna says that all actions are done by the qualities of nature, but the one deluded by ego thinks, 'I am the doer.' He lists pride, arrogance and conceit among the demonic qualities, and humility among the first marks of true knowledge.",
    refs: ["3.27", "13.8", "16.4", "16.13", "16.14", "16.15", "16.18", "18.58", "18.59"]
  },
  {
    id: "envy",
    title: "Jealousy, comparison and envy",
    keys: ["jealous of", "envious of", "jealous of my friend", "jealous", "jealousy", "envy", "envious", "compare", "comparing", "comparison", "compare myself", "others are better", "everyone else", "competition", "competitive", "rival", "rivalry", "resentful of others", "success of others", "left behind", "behind in life", "falling behind", "peer pressure", "social comparison", "instagram", "fomo"],
    intro: "Comparison is answered by Krishna's teaching on following your own path. He says that one's own duty, though imperfect, is better than another's well performed. He also describes the person dear to him as one who is free from envy, friendly and compassionate toward all.",
    refs: ["3.35", "18.47", "12.13", "12.14", "4.22", "2.71"]
  },
  {
    id: "money",
    title: "Money, wealth and greed",
    keys: ["money", "wealth", "rich", "richer", "poor", "poverty", "greed", "greedy", "possession", "possessions", "materialism", "materialistic", "luxury", "lust for money", "financial", "finances", "debt", "salary", "savings", "billionaire", "property", "enough", "never enough", "want more", "status", "fame", "reputation", "power", "social status"],
    intro: "The Gita warns that greed is one of three gates to ruin. Krishna describes people deluded by wealth who think, 'This I have gained today, and that I shall get tomorrow.' He asks Arjuna to be content with whatever comes without effort, free from envy, and to work without clinging to possessions.",
    refs: ["16.12", "16.13", "16.14", "16.21", "4.22", "4.21", "2.71", "6.8"]
  },
  {
    id: "relationships",
    title: "Attachment, love and relationships",
    keys: ["relationship", "relationships", "love", "in love", "breakup", "break up", "broke up", "ex", "attachment", "attached", "clingy", "family", "friends", "friendship", "friend", "marriage", "spouse", "husband", "wife", "parents", "mother", "father", "children", "child", "son", "daughter", "betrayal", "betrayed", "trust issues", "my ex", "forgive my ex", "forgive someone", "toxic", "toxic people", "difficult people", "family problems", "conflict with", "argument", "fight with", "enemy", "enemies", "forgive others", "letting go", "let go", "moving on", "move on"],
    intro: "Arjuna's heart breaks because of his attachment to family. Krishna does not tell him to stop loving. He teaches how to love without being swallowed by it, to cherish people while understanding that every relationship lives within impermanence, and to treat friend and foe, honour and dishonour, with an even mind.",
    refs: ["1.31", "2.11", "2.62", "2.63", "12.13", "12.17", "12.18", "6.9"]
  },
  {
    id: "loneliness",
    title: "Loneliness and feeling unseen",
    keys: ["lonely", "loneliness", "alone", "all alone", "isolated", "isolation", "no one understands", "nobody understands", "no friends", "no one cares", "nobody cares", "abandoned", "unloved", "unwanted", "feel unseen", "forgotten", "left out", "outsider", "no one to talk to", "nobody to talk to"],
    intro: "The Gita's answer to loneliness is that you are never truly alone. Krishna says he dwells in the heart of every being, that he is equal toward all, and that whoever sees him everywhere and sees everything in him, he is never lost to that person, nor is that person lost to him.",
    refs: ["15.15", "10.20", "6.30", "9.29", "18.65", "9.31"]
  },
  {
    id: "stress",
    title: "Burnout, overwork and a balanced life",
    keys: ["burnout", "burned out", "burnt out", "overworked", "overwork", "overwhelm", "too much work", "work life balance", "work-life balance", "balance in life", "sleep", "sleeping", "insomnia", "cant sleep", "can't sleep", "diet", "food", "eating", "healthy", "health", "exercise", "lifestyle", "routine", "daily routine", "rest", "relax", "relaxation", "too busy", "busy", "workload", "deadline", "deadlines", "pressure", "work pressure", "time management"],
    intro: "Krishna teaches moderation. Yoga, he says, is not for one who eats too much or too little, sleeps too much or too little. It is for the one who is moderate in eating and recreation, and in work, and in sleeping and waking. Such practice destroys sorrow.",
    refs: ["6.16", "6.17", "17.8", "17.9", "17.10", "5.10", "2.48"]
  },
  {
    id: "laziness",
    title: "Laziness, procrastination and inaction",
    keys: ["lazy", "laziness", "procrastinate", "procrastination", "procrastinating", "putting off", "delay", "delaying", "avoid work", "avoid", "avoiding", "do nothing", "inaction", "idle", "idleness", "slack", "sluggish", "lethargy", "lethargic", "inertia", "cant start", "can't start", "hard to start", "unproductive", "productivity", "productive", "waste of time", "wasting time", "sloth", "oversleep", "bed", "no discipline"],
    intro: "Krishna says no one can remain even for a moment without action, and that mere inaction does not make one free. He identifies sluggishness and sleep as the signature of tamas, the quality of inertia, and he urges Arjuna to perform his duty rather than give up.",
    refs: ["3.4", "3.5", "3.8", "18.7", "18.8", "18.39", "14.8", "14.17", "6.16"]
  },
  {
    id: "renunciation",
    title: "Renunciation versus action: should I leave the world?",
    keys: ["renounce", "renunciation", "sannyasa", "monk", "become a monk", "leave everything", "quit everything", "give up everything", "run away", "escape", "escape from life", "withdraw", "withdrawal", "retreat", "ascetic", "asceticism", "detachment", "detached", "non-attachment", "nonattachment", "worldly life", "householder", "samsara", "leave the world", "give up the world", "isolate myself"],
    intro: "Arjuna wants to run away from the battlefield and live as a beggar in the forest. Krishna says that real renunciation is not giving up action but giving up the clinging to its fruits. A person who acts without attachment is both a renouncer and a yogi.",
    refs: ["2.5", "3.4", "5.1", "5.2", "5.3", "6.1", "18.2", "18.9", "5.10"]
  },
  {
    id: "service",
    title: "Selfless service, giving and generosity",
    keys: ["service", "serve", "seva", "selfless", "selflessness", "help others", "helping others", "helping people", "charity", "donate", "donation", "give back", "giving", "generosity", "generous", "kindness", "kind", "compassion", "compassionate", "volunteer", "sacrifice", "yajna", "offering", "contribute", "contribution", "social work", "make a difference", "serving society", "benefit of all"],
    intro: "Krishna explains that the world is bound by action that is not done as sacrifice, and he asks Arjuna to act for the sake of yajna (selfless offering), free from attachment. He describes the gift that is pure: given as a duty, to one who can do nothing in return, at the right time and place, to a worthy person.",
    refs: ["3.9", "3.10", "3.11", "3.13", "17.20", "12.4", "12.13"]
  },
  {
    id: "knowledge",
    title: "Wisdom, knowledge and learning from a teacher",
    keys: ["wisdom", "wise", "knowledge", "learn", "learning", "study", "studying", "teacher", "guru", "mentor", "student", "education", "educated", "ignorance", "ignorant", "enlightenment", "enlightened", "realization", "realisation", "truth", "seek truth", "understand", "understanding", "intelligence", "intellect", "clarity", "clear thinking", "discernment", "discrimination", "viveka"],
    intro: "Krishna says that nothing in this world purifies like knowledge, and tells Arjuna how to get it: approach a teacher with humility, ask sincere questions, and serve. The wise, who have seen the truth, will teach you.",
    refs: ["4.34", "4.33", "4.38", "4.39", "13.8", "2.54", "10.10", "10.11"]
  },
  {
    id: "karma-fate",
    title: "Karma, fate and destiny",
    keys: ["why do bad things happen", "bad things happen", "good people suffer", "why do good people suffer", "karma", "fate", "destiny", "luck", "unlucky", "bad luck", "why me", "why is this happening to me", "why did this happen", "unfair", "injustice", "not fair", "life is unfair", "suffering", "why do i suffer", "why do good people suffer", "cause and effect", "past life", "past lives", "predestined", "predetermined", "free will", "fatalism", "good karma", "bad karma", "consequences", "consequence", "reap what you sow", "divine plan"],
    intro: "The Gita says the path of action is deep and hard to grasp. Krishna explains that action, inaction and wrong action all need to be understood. All actions are done by the qualities of nature, yet the Self within is not the doer. He teaches that whoever acts without clinging, offering all actions to the Divine, is not stained by their results, as a lotus leaf is not wetted by water.",
    refs: ["4.17", "4.18", "3.5", "3.27", "5.10", "18.14", "18.15", "18.16", "18.61"]
  },
  {
    id: "god",
    title: "Who is God? Krishna's nature and the universe",
    keys: ["who is god", "what is god", "nature of god", "creation", "who created", "universe", "cosmos", "supreme", "brahman", "the absolute", "omnipresent", "everywhere", "god is everywhere", "where is god", "see god", "seeing god", "vision of god", "universal form", "vishvarupa", "ishwara", "ishvara", "paramatma", "krishna is", "about krishna", "tell me about krishna", "avatar", "incarnation", "why does god come", "when god comes", "higher power", "the divine"],
    intro: "Krishna describes himself as the source from which everything arises and into which it returns. He is the taste in water, the light in the sun and moon, the sacred syllable Om, and the intelligence of the intelligent. In the eleventh chapter, he shows Arjuna his universal form, and Arjuna trembles in awe.",
    refs: ["4.7", "4.8", "7.7", "7.8", "7.9", "9.4", "9.5", "10.8", "10.20", "11.12", "15.15"]
  },
  {
    id: "gunas",
    title: "Personality types: goodness, passion and inertia (the three gunas)",
    keys: ["gunas", "guna", "sattva", "sattvic", "rajas", "rajasic", "tamas", "tamasic", "personality", "personality type", "types of people", "temperament", "my temperament", "three qualities", "three modes", "modes of nature", "why am i like this", "why do i behave", "why is he like this", "why is she like this", "character", "mood", "habits of mind", "good mode", "mode of passion", "mode of ignorance"],
    intro: "In chapter fourteen, Krishna explains that all of nature is made of three qualities. Sattva is light and harmony, rajas is activity and craving, and tamas is darkness and inertia. They bind us in different ways, and the aim is to rise above all three.",
    refs: ["14.5", "14.6", "14.7", "14.8", "14.9", "14.11", "14.12", "14.13", "14.17", "14.19", "14.22", "14.25"]
  },
  {
    id: "war",
    title: "Conflict, fighting and standing up for what is right",
    keys: ["war", "fight", "fighting", "conflict", "battle", "violence", "violent", "non-violence", "nonviolence", "ahimsa", "peace vs war", "stand up for", "stand up to", "defend", "defending", "self defence", "self-defense", "justice", "unjust", "fight back", "bullied", "bullying", "bully", "oppression", "injustice around me", "enemy attacks", "aggression", "aggressive"],
    intro: "Arjuna asks why he should fight at all, and the Gita is Krishna's reply. He says that for a warrior there is nothing better than a righteous war. But he also lists ahimsa (non-injury) among the divine qualities, and he asks that action be done without hatred, with equal mind to victory and defeat. Reading the Gita purely as a call to violence misses most of its teaching.",
    refs: ["2.31", "2.32", "2.33", "2.37", "2.38", "11.33", "16.2", "17.14", "18.59"]
  },
  {
    id: "truth-speech",
    title: "Speech, honesty and how to behave",
    keys: ["lie", "lying", "honest", "honesty", "truthful", "truthfulness", "speak", "speech", "speaking", "words", "gossip", "talk", "talking", "harsh words", "tongue", "communication", "communicate", "manners", "behavior", "behaviour", "good character", "virtue", "virtues", "qualities", "good qualities", "moral values", "values", "integrity", "discipline of speech", "rude", "rudeness"],
    intro: "In chapter seventeen, Krishna describes the austerity of speech: words that cause no distress, that are truthful, pleasant and beneficial, and the regular study of scripture. Chapter sixteen gives a list of the divine qualities, which many consider the Gita's code of character.",
    refs: ["17.15", "16.1", "16.2", "16.3", "13.8", "12.13", "12.14"]
  },
  {
    id: "ideal",
    title: "The ideal person: who is dear to God",
    keys: ["ideal person", "good person", "how to be good", "how to live", "how to live a good life", "good life", "role model", "perfect person", "sthitaprajna", "steady wisdom", "wise person", "sage", "saint", "yogi", "who is a yogi", "qualities of a devotee", "dear to krishna", "dear to god", "best person", "best yogi", "highest yogi", "be a better person", "good human", "how should i live", "how to live life", "way of life"],
    intro: "Arjuna asks directly how to recognise a person of steady wisdom, how that person speaks, sits and walks. Krishna answers in verses 2.54 to 2.72. In chapter twelve, he gives another portrait, listing the qualities of the devotee who is dear to him. Between them, these are the Gita's picture of a life well lived.",
    refs: ["2.54", "2.55", "2.56", "2.57", "2.71", "2.72", "12.13", "12.14", "12.15", "12.16", "12.17", "12.18", "12.19", "12.20"]
  },
  {
    id: "essence",
    title: "The essence, summary and final message of the Gita",
    keys: ["essence", "summary", "main message", "central message", "core teaching", "core teachings", "teaching of gita", "teachings of gita", "gist", "in short", "in a nutshell", "most important verse", "best verse", "famous verse", "famous verses", "favorite verse", "favourite verse", "final message", "last verse", "conclusion", "ending", "key lesson", "key lessons", "lessons", "takeaway", "takeaways", "what does the gita say", "what does gita say", "what does the gita teach", "what does gita teach", "message of gita", "message of the gita", "gita says"],
    intro: "If you only read a handful of verses, these are the ones most people point to. Krishna asks that you do your work without clinging to its results, that you know the Self within is eternal, that you lift yourself by yourself, and, in the final instruction, that you surrender everything to him and be free from sorrow.",
    refs: ["2.47", "2.20", "6.5", "9.22", "18.66", "18.78", "4.7", "4.8"]
  },
  {
    id: "gratitude",
    title: "Gratitude, thankfulness and offering everything",
    keys: ["gratitude", "grateful", "thankful", "thank", "thanks", "blessing", "blessings", "blessed", "appreciate", "appreciation", "count my blessings", "be thankful", "offering everything", "dedicate", "dedicating", "dedicate my work", "work as worship", "worship through work"],
    intro: "Krishna teaches that every action can become worship if it is offered up. Whatever you do, whatever you eat, whatever you give, whatever austerity you practise, he asks you to do it as an offering to him. This turns ordinary life into something sacred and frees you from the bondage of action.",
    refs: ["9.26", "9.27", "9.28", "4.24", "5.10", "18.46"]
  },
  {
    id: "morning",
    title: "Starting the day: a verse to hold onto",
    keys: ["verse of the day", "daily verse", "morning verse", "inspire me", "inspire me today", "daily wisdom", "give me a verse", "random verse", "surprise me", "something to think about", "thought for today", "quote", "quotes", "a quote", "pick a verse"],
    intro: "Here are a few verses people often carry with them through the day.",
    refs: ["2.47", "6.5", "2.14", "18.66", "9.22", "3.35", "2.20", "2.56", "12.13", "6.35"]
  }
];

/* Words that carry no meaning for matching. */
window.GITA_STOP = new Set(("a an the and or but if then so to of in on at by for with about as is are was were be been being am i me my mine we our you your he she it they them his her its their this that these those what whats which who whom how why when where do does did done can could should would will shall may might must not no nor yes please tell show give get got just really very much more some any all also than too only own same such into out up down over under again further once here there each few most other both from off while because until against between through during before after above below having have has had im ive dont cant wont isnt arent wasnt werent hes shes thats lets let want need like feel feeling felt know think thing things going gonna lot lots kind sort way ways make makes made take taking come comes").split(" "));
