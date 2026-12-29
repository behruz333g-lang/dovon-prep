export type MlVocabPos =
  | "noun"
  | "verb"
  | "adjective"
  | "adverb"
  | "phrase"
  | "idiom"
  | "phrasal_verb"
  | "discourse_marker";

export type MlFrequencyTier = "high_frequency" | "medium_frequency" | "rare_elite";
export type MlCefrLevel = "B1" | "B2" | "C1";

export interface MlVocabEntry {
  word: string;
  part_of_speech: MlVocabPos;
  unit_number: number; // 1..20
  topic_unit: string;
  cefr_level: MlCefrLevel;
  frequency_tier: MlFrequencyTier;
  definition: string;
  uzbek_translation: string;
  russian_translation: string;
  context_sentence: string;
  collocations: string[]; // 2-4 items
  synonyms: string[]; // 2-4 items
  antonyms: string[]; // 1-2 items
}

export type MlQuestionType = "mcq" | "tfng" | "tfni" | "gap_fill" | "matching";
export type MlDifficulty = "easy" | "medium" | "hard";

export interface MlVisualMapZone {
  label: string; // e.g. "A", "B", "C", "D", "E", "F", "G"
  position: string; // e.g. "top-left", "top-center", "top-right", "middle-left", "center", "middle-right", "bottom-right"
  hint?: string;
}

export interface MlVisualMapData {
  title: string;
  entrance: string; // e.g. "Main Entrance (Bottom Left)"
  landmarks: string[]; // fixed labeled landmarks e.g. ["Reception Desk", "Courtyard", "Café"]
  zones: MlVisualMapZone[]; // A-G zones
}

export interface MlQuestionItem {
  question_type: MlQuestionType;
  question_text: string;
  options_json: string[] | null;
  correct_answer: string;
  explanation: string;
  difficulty?: MlDifficulty;
}

export interface MlReadingPart {
  passage_group_id: string;
  passage_title: string;
  part_number: 1 | 2 | 3 | 4 | 5;
  difficulty: MlDifficulty;
  passage_text: string;
  questions: MlQuestionItem[];
}

export interface MlListeningPart {
  passage_group_id: string;
  passage_title: string;
  part_number: 1 | 2 | 3 | 4 | 5 | 6;
  difficulty: MlDifficulty;
  transcript_text: string;
  visual_map_json?: MlVisualMapData | null;
  questions: MlQuestionItem[];
}

export interface MlWritingPrompt {
  id: string;
  task_type: "ml_t1_1" | "ml_t1_2" | "ml_t2";
  title: string;
  prompt_text: string;
  min_words: number;
  sample_answer: string;
  rubric_json: {
    cefr_target: string;
    task_label: string;
    key_features: string[];
  };
}

export interface MlSpeakingPartData {
  part1_1: {
    questions: string[];
    sample_answers: string[];
  };
  part1_2: {
    picture_a: { title: string; setting: string; details: string[] };
    picture_b: { title: string; setting: string; details: string[] };
    comparison_prompt: string;
    follow_ups: string[];
    sample_answer: string;
  };
  part2: {
    topic: string;
    bullets: string[];
    prep_sec: number;
    speak_sec: number;
    sample_answer: string;
  };
  part3: {
    thesis: string;
    for_points: string[];
    against_points: string[];
    prep_sec: number;
    speak_sec: number;
    sample_answer: string;
  };
}

export interface MlSpeakingPrompt {
  id: string;
  part_label: string; // "Full 4-Part Set"
  topic: string;
  cue_card_bullets_json: string[];
  prep_sec: number;
  speak_sec: number;
  sample_answer: string;
  follow_up_questions_json: string[];
  part_data_json: MlSpeakingPartData;
}

export interface MlLesson {
  id: string;
  section: "listening" | "reading" | "writing" | "speaking";
  domain: string;
  title: string;
  content_markdown: string;
  order_index: number;
}
