export type IeltsVocabPos =
  | "noun"
  | "verb"
  | "adjective"
  | "adverb"
  | "phrase"
  | "idiom"
  | "phrasal_verb"
  | "discourse_marker";

export type IeltsFrequencyTier = "high_frequency" | "medium_frequency" | "rare_elite";
export type IeltsBandLevel = "band_6_7" | "band_7_8" | "band_8_9";

export interface IeltsVocabEntry {
  word: string;
  part_of_speech: IeltsVocabPos;
  unit_number: number; // 1..20
  topic_unit: string;
  frequency_tier: IeltsFrequencyTier;
  band_level: IeltsBandLevel;
  definition: string;
  uzbek_translation: string;
  russian_translation: string;
  context_sentence: string;
  collocations: string[]; // 2-4 items
  synonyms: string[]; // 2-4 items
  antonyms: string[]; // 1-2 items
}

export type IeltsQuestionType = "mcq" | "tfng" | "gap_fill" | "matching";
export type IeltsDifficulty = "easy" | "medium" | "hard";

export interface IeltsQuestionItem {
  question_type: IeltsQuestionType;
  question_text: string;
  options_json: string[] | null;
  correct_answer: string;
  explanation: string;
  difficulty?: IeltsDifficulty;
}

export interface IeltsReadingPassage {
  passage_group_id: string;
  passage_title: string;
  part_number: 1 | 2 | 3;
  difficulty: IeltsDifficulty;
  passage_text: string;
  questions: IeltsQuestionItem[];
}

export interface IeltsListeningPart {
  passage_group_id: string;
  passage_title: string;
  part_number: 1 | 2 | 3 | 4;
  difficulty: IeltsDifficulty;
  transcript_text: string;
  questions: IeltsQuestionItem[];
}

export interface IeltsWritingVisualData {
  chartType: "bar" | "line";
  title: string;
  unit: string;
  series: string[];
  data: Record<string, string | number>[];
}

export interface IeltsWritingPrompt {
  id: string;
  task_type: "ielts_t1" | "ielts_t2";
  title: string;
  prompt_text: string;
  visual_data_json: IeltsWritingVisualData | null;
  min_words: number;
  sample_answer: string;
  rubric_json: {
    band_target: string;
    essay_type?: string;
    key_features: string[];
  };
}

export interface IeltsSpeakingPrompt {
  id: string;
  part_label: string;
  topic: string;
  cue_card_bullets_json: string[];
  prep_sec: number;
  speak_sec: number;
  sample_answer: string;
  follow_up_questions_json: string[];
}

export interface IeltsLesson {
  id: string;
  section: "listening" | "reading" | "writing" | "speaking";
  domain: string;
  title: string;
  content_markdown: string;
  order_index: number;
}
