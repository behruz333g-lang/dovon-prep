export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      ai_tutor_conversations: {
        Row: {
          context_id: string | null
          context_type: string
          created_at: string
          exam_type: string
          id: string
          messages_json: Json
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          context_id?: string | null
          context_type?: string
          created_at?: string
          exam_type: string
          id?: string
          messages_json?: Json
          title?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          context_id?: string | null
          context_type?: string
          created_at?: string
          exam_type?: string
          id?: string
          messages_json?: Json
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_usage_logs: {
        Row: {
          created_at: string
          exam_type: string
          feature: string
          id: string
          usage_date: string
          user_id: string
        }
        Insert: {
          created_at?: string
          exam_type: string
          feature: string
          id?: string
          usage_date?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          exam_type?: string
          feature?: string
          id?: string
          usage_date?: string
          user_id?: string
        }
        Relationships: []
      }
      article_annotations: {
        Row: {
          article_id: string
          color: string
          created_at: string
          end_offset: number
          id: string
          note: string
          selected_text: string
          start_offset: number
          user_id: string
        }
        Insert: {
          article_id: string
          color?: string
          created_at?: string
          end_offset: number
          id?: string
          note?: string
          selected_text: string
          start_offset: number
          user_id?: string
        }
        Update: {
          article_id?: string
          color?: string
          created_at?: string
          end_offset?: number
          id?: string
          note?: string
          selected_text?: string
          start_offset?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_annotations_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_annotations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          category: string
          content_markdown: string
          created_at: string
          difficulty: string
          id: string
          reading_time_min: number
          title: string
        }
        Insert: {
          category: string
          content_markdown: string
          created_at?: string
          difficulty: string
          id?: string
          reading_time_min: number
          title: string
        }
        Update: {
          category?: string
          content_markdown?: string
          created_at?: string
          difficulty?: string
          id?: string
          reading_time_min?: number
          title?: string
        }
        Relationships: []
      }
      assignment_submissions: {
        Row: {
          assignment_id: string
          completed_at: string | null
          correct_count: number | null
          id: string
          score_percent: number | null
          status: string
          student_id: string
          total_count: number | null
          total_time_sec: number
        }
        Insert: {
          assignment_id: string
          completed_at?: string | null
          correct_count?: number | null
          id?: string
          score_percent?: number | null
          status?: string
          student_id?: string
          total_count?: number | null
          total_time_sec?: number
        }
        Update: {
          assignment_id?: string
          completed_at?: string | null
          correct_count?: number | null
          id?: string
          score_percent?: number | null
          status?: string
          student_id?: string
          total_count?: number | null
          total_time_sec?: number
        }
        Relationships: [
          {
            foreignKeyName: "assignment_submissions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_submissions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          class_id: string
          created_at: string
          deadline: string | null
          exam_question_ids: string[]
          exam_type: string
          id: string
          instructions: string
          question_ids: string[]
          speaking_prompt_id: string | null
          teacher_id: string
          title: string
          writing_prompt_id: string | null
        }
        Insert: {
          class_id: string
          created_at?: string
          deadline?: string | null
          exam_question_ids?: string[]
          exam_type?: string
          id?: string
          instructions?: string
          question_ids?: string[]
          speaking_prompt_id?: string | null
          teacher_id?: string
          title: string
          writing_prompt_id?: string | null
        }
        Update: {
          class_id?: string
          created_at?: string
          deadline?: string | null
          exam_question_ids?: string[]
          exam_type?: string
          id?: string
          instructions?: string
          question_ids?: string[]
          speaking_prompt_id?: string | null
          teacher_id?: string
          title?: string
          writing_prompt_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assignments_class_id_teacher_id_fkey"
            columns: ["class_id", "teacher_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id", "teacher_id"]
          },
        ]
      }
      class_members: {
        Row: {
          class_id: string
          id: string
          joined_at: string
          student_id: string
        }
        Insert: {
          class_id: string
          id?: string
          joined_at?: string
          student_id: string
        }
        Update: {
          class_id?: string
          id?: string
          joined_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_members_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_members_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      class_messages: {
        Row: {
          class_id: string
          content: string
          created_at: string
          id: string
          image_url: string | null
          recipient_id: string | null
          sender_id: string
          shared_exam_question_id: string | null
          shared_question_id: string | null
        }
        Insert: {
          class_id: string
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          recipient_id?: string | null
          sender_id?: string
          shared_exam_question_id?: string | null
          shared_question_id?: string | null
        }
        Update: {
          class_id?: string
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          recipient_id?: string | null
          sender_id?: string
          shared_exam_question_id?: string | null
          shared_question_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "class_messages_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_messages_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_messages_shared_question_id_fkey"
            columns: ["shared_question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      classes: {
        Row: {
          created_at: string
          description: string
          exam_type: string
          id: string
          is_active: boolean
          join_code: string
          name: string
          teacher_id: string
        }
        Insert: {
          created_at?: string
          description?: string
          exam_type?: string
          id?: string
          is_active?: boolean
          join_code?: string
          name: string
          teacher_id?: string
        }
        Update: {
          created_at?: string
          description?: string
          exam_type?: string
          id?: string
          is_active?: boolean
          join_code?: string
          name?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "classes_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_study_plans: {
        Row: {
          bonus_xp_claimed: boolean
          completed_count: number
          created_at: string
          exam_type: string
          id: string
          plan_date: string
          tasks_json: Json
          total_count: number
          user_id: string
        }
        Insert: {
          bonus_xp_claimed?: boolean
          completed_count?: number
          created_at?: string
          exam_type: string
          id?: string
          plan_date?: string
          tasks_json?: Json
          total_count?: number
          user_id?: string
        }
        Update: {
          bonus_xp_claimed?: boolean
          completed_count?: number
          created_at?: string
          exam_type?: string
          id?: string
          plan_date?: string
          tasks_json?: Json
          total_count?: number
          user_id?: string
        }
        Relationships: []
      }
      exam_questions: {
        Row: {
          audio_url: string | null
          correct_answer: string
          created_at: string
          created_by: string | null
          difficulty: string
          exam_type: string
          explanation: string
          id: string
          options_json: Json | null
          part_number: number
          passage_group_id: string | null
          passage_or_transcript: string
          passage_title: string | null
          question_text: string
          question_type: string
          skill: string
          visual_map_json: Json | null
        }
        Insert: {
          audio_url?: string | null
          correct_answer: string
          created_at?: string
          created_by?: string | null
          difficulty?: string
          exam_type: string
          explanation: string
          id?: string
          options_json?: Json | null
          part_number: number
          passage_group_id?: string | null
          passage_or_transcript: string
          passage_title?: string | null
          question_text: string
          question_type: string
          skill: string
          visual_map_json?: Json | null
        }
        Update: {
          audio_url?: string | null
          correct_answer?: string
          created_at?: string
          created_by?: string | null
          difficulty?: string
          exam_type?: string
          explanation?: string
          id?: string
          options_json?: Json | null
          part_number?: number
          passage_group_id?: string | null
          passage_or_transcript?: string
          passage_title?: string | null
          question_text?: string
          question_type?: string
          skill?: string
          visual_map_json?: Json | null
        }
        Relationships: []
      }
      exam_user_answers: {
        Row: {
          assignment_id: string | null
          created_at: string
          exam_question_id: string
          id: string
          is_correct: boolean
          multi_exam_attempt_id: string | null
          submitted_answer: string
          time_spent_sec: number
          user_id: string
        }
        Insert: {
          assignment_id?: string | null
          created_at?: string
          exam_question_id: string
          id?: string
          is_correct?: boolean
          multi_exam_attempt_id?: string | null
          submitted_answer?: string
          time_spent_sec?: number
          user_id?: string
        }
        Update: {
          assignment_id?: string | null
          created_at?: string
          exam_question_id?: string
          id?: string
          is_correct?: boolean
          multi_exam_attempt_id?: string | null
          submitted_answer?: string
          time_spent_sec?: number
          user_id?: string
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed_at: string
          id: string
          lesson_id: string
          user_id: string
        }
        Insert: {
          completed_at?: string
          id?: string
          lesson_id: string
          user_id?: string
        }
        Update: {
          completed_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          content_markdown: string
          domain: string
          exam_type: string
          id: string
          order_index: number
          section: string
          title: string
        }
        Insert: {
          content_markdown: string
          domain: string
          exam_type?: string
          id?: string
          order_index: number
          section: string
          title: string
        }
        Update: {
          content_markdown?: string
          domain?: string
          exam_type?: string
          id?: string
          order_index?: number
          section?: string
          title?: string
        }
        Relationships: []
      }
      live_participants: {
        Row: {
          guest_token_hash: string | null
          id: string
          joined_at: string
          last_answer_correct: boolean | null
          last_answer_option: string | null
          last_answered_index: number
          nickname: string
          score: number
          session_id: string
          streak: number
          user_id: string | null
        }
        Insert: {
          guest_token_hash?: string | null
          id?: string
          joined_at?: string
          last_answer_correct?: boolean | null
          last_answer_option?: string | null
          last_answered_index?: number
          nickname: string
          score?: number
          session_id: string
          streak?: number
          user_id?: string | null
        }
        Update: {
          guest_token_hash?: string | null
          id?: string
          joined_at?: string
          last_answer_correct?: boolean | null
          last_answer_option?: string | null
          last_answered_index?: number
          nickname?: string
          score?: number
          session_id?: string
          streak?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_participants_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "live_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      live_sessions: {
        Row: {
          class_id: string | null
          created_at: string
          current_question_index: number
          exam_type: string
          host_id: string
          id: string
          pin_code: string
          question_ids: string[]
          question_source: string
          question_started_at: string | null
          seconds_per_question: number
          status: string
        }
        Insert: {
          class_id?: string | null
          created_at?: string
          current_question_index?: number
          exam_type?: string
          host_id?: string
          id?: string
          pin_code?: string
          question_ids: string[]
          question_source?: string
          question_started_at?: string | null
          seconds_per_question?: number
          status?: string
        }
        Update: {
          class_id?: string | null
          created_at?: string
          current_question_index?: number
          exam_type?: string
          host_id?: string
          id?: string
          pin_code?: string
          question_ids?: string[]
          question_source?: string
          question_started_at?: string | null
          seconds_per_question?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_sessions_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_sessions_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mistake_bank: {
        Row: {
          id: string
          is_mastered: boolean
          question_id: string
          times_missed: number
          updated_at: string
          user_id: string
        }
        Insert: {
          id?: string
          is_mastered?: boolean
          question_id: string
          times_missed?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          is_mastered?: boolean
          question_id?: string
          times_missed?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mistake_bank_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mistake_bank_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mock_attempts: {
        Row: {
          completed_at: string | null
          current_module: string
          id: string
          math_route: string | null
          math_score: number | null
          mock_exam_id: string
          module_deadline: string | null
          module_started_at: string
          progress_json: Json
          rw_route: string | null
          rw_score: number | null
          started_at: string
          status: string
          total_score: number | null
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          current_module?: string
          id?: string
          math_route?: string | null
          math_score?: number | null
          mock_exam_id: string
          module_deadline?: string | null
          module_started_at?: string
          progress_json?: Json
          rw_route?: string | null
          rw_score?: number | null
          started_at?: string
          status?: string
          total_score?: number | null
          user_id?: string
        }
        Update: {
          completed_at?: string | null
          current_module?: string
          id?: string
          math_route?: string | null
          math_score?: number | null
          mock_exam_id?: string
          module_deadline?: string | null
          module_started_at?: string
          progress_json?: Json
          rw_route?: string | null
          rw_score?: number | null
          started_at?: string
          status?: string
          total_score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mock_attempts_mock_exam_id_fkey"
            columns: ["mock_exam_id"]
            isOneToOne: false
            referencedRelation: "mock_exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mock_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mock_exams: {
        Row: {
          created_at: string
          description: string
          id: string
          is_free: boolean
          math_m1_ids: string[]
          math_m2_easy_ids: string[]
          math_m2_hard_ids: string[]
          rw_m1_ids: string[]
          rw_m2_easy_ids: string[]
          rw_m2_hard_ids: string[]
          sort_order: number
          title: string
        }
        Insert: {
          created_at?: string
          description?: string
          id?: string
          is_free?: boolean
          math_m1_ids: string[]
          math_m2_easy_ids: string[]
          math_m2_hard_ids: string[]
          rw_m1_ids: string[]
          rw_m2_easy_ids: string[]
          rw_m2_hard_ids: string[]
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          is_free?: boolean
          math_m1_ids?: string[]
          math_m2_easy_ids?: string[]
          math_m2_hard_ids?: string[]
          rw_m1_ids?: string[]
          rw_m2_easy_ids?: string[]
          rw_m2_hard_ids?: string[]
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      multi_exam_attempts: {
        Row: {
          cefr_level: string | null
          completed_at: string | null
          exam_type: string
          id: string
          listening_score: number | null
          mock_id: string
          overall_score: number | null
          progress_json: Json
          reading_score: number | null
          speaking_score: number | null
          started_at: string
          status: string
          user_id: string
          writing_score: number | null
        }
        Insert: {
          cefr_level?: string | null
          completed_at?: string | null
          exam_type: string
          id?: string
          listening_score?: number | null
          mock_id: string
          overall_score?: number | null
          progress_json?: Json
          reading_score?: number | null
          speaking_score?: number | null
          started_at?: string
          status?: string
          user_id?: string
          writing_score?: number | null
        }
        Update: {
          cefr_level?: string | null
          completed_at?: string | null
          exam_type?: string
          id?: string
          listening_score?: number | null
          mock_id?: string
          overall_score?: number | null
          progress_json?: Json
          reading_score?: number | null
          speaking_score?: number | null
          started_at?: string
          status?: string
          user_id?: string
          writing_score?: number | null
        }
        Relationships: []
      }
      multi_exam_mocks: {
        Row: {
          created_at: string
          description: string
          exam_type: string
          id: string
          is_free: boolean
          listening_question_ids: string[]
          reading_question_ids: string[]
          sort_order: number
          speaking_prompt_ids: string[]
          title: string
          writing_prompt_ids: string[]
        }
        Insert: {
          created_at?: string
          description?: string
          exam_type: string
          id?: string
          is_free?: boolean
          listening_question_ids?: string[]
          reading_question_ids?: string[]
          sort_order?: number
          speaking_prompt_ids?: string[]
          title: string
          writing_prompt_ids?: string[]
        }
        Update: {
          created_at?: string
          description?: string
          exam_type?: string
          id?: string
          is_free?: boolean
          listening_question_ids?: string[]
          reading_question_ids?: string[]
          sort_order?: number
          speaking_prompt_ids?: string[]
          title?: string
          writing_prompt_ids?: string[]
        }
        Relationships: []
      }
      profiles: {
        Row: {
          active_exam: string
          avatar_url: string | null
          bio: string
          country: string | null
          created_at: string
          full_name: string
          id: string
          ielts_exam_date: string | null
          last_active_date: string | null
          multilevel_exam_date: string | null
          onboarding_completed_at: string | null
          role: string | null
          sat_exam_date: string | null
          streak_days: number
          target_ielts_band: number
          target_multilevel_score: number
          target_score: number | null
          username: string | null
          xp: number
        }
        Insert: {
          active_exam?: string
          avatar_url?: string | null
          bio?: string
          country?: string | null
          created_at?: string
          full_name?: string
          id: string
          ielts_exam_date?: string | null
          last_active_date?: string | null
          multilevel_exam_date?: string | null
          onboarding_completed_at?: string | null
          role?: string | null
          sat_exam_date?: string | null
          streak_days?: number
          target_ielts_band?: number
          target_multilevel_score?: number
          target_score?: number | null
          username?: string | null
          xp?: number
        }
        Update: {
          active_exam?: string
          avatar_url?: string | null
          bio?: string
          country?: string | null
          created_at?: string
          full_name?: string
          id?: string
          ielts_exam_date?: string | null
          last_active_date?: string | null
          multilevel_exam_date?: string | null
          onboarding_completed_at?: string | null
          role?: string | null
          sat_exam_date?: string | null
          streak_days?: number
          target_ielts_band?: number
          target_multilevel_score?: number
          target_score?: number | null
          username?: string | null
          xp?: number
        }
        Relationships: []
      }
      questions: {
        Row: {
          correct_option: string
          created_by: string | null
          difficulty: string
          domain: string
          explanation: string
          id: string
          is_math: boolean
          options_json: Json
          passage: string | null
          question_text: string
          section: string
          skill: string | null
        }
        Insert: {
          correct_option: string
          created_by?: string | null
          difficulty: string
          domain: string
          explanation: string
          id?: string
          is_math?: boolean
          options_json: Json
          passage?: string | null
          question_text: string
          section: string
          skill?: string | null
        }
        Update: {
          correct_option?: string
          created_by?: string | null
          difficulty?: string
          domain?: string
          explanation?: string
          id?: string
          is_math?: boolean
          options_json?: Json
          passage?: string | null
          question_text?: string
          section?: string
          skill?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_words: {
        Row: {
          context_sentence: string | null
          created_at: string
          definition: string | null
          id: string
          is_mastered: boolean
          translation: string | null
          user_id: string
          word: string
        }
        Insert: {
          context_sentence?: string | null
          created_at?: string
          definition?: string | null
          id?: string
          is_mastered?: boolean
          translation?: string | null
          user_id?: string
          word: string
        }
        Update: {
          context_sentence?: string | null
          created_at?: string
          definition?: string | null
          id?: string
          is_mastered?: boolean
          translation?: string | null
          user_id?: string
          word?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_words_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      speaking_attempts: {
        Row: {
          ai_cefr_level: string | null
          ai_feedback_json: Json | null
          ai_score: number | null
          assignment_id: string | null
          audio_url: string | null
          created_at: string
          id: string
          notes: string
          prompt_id: string
          self_score: number | null
          status: string
          teacher_feedback: string | null
          teacher_score: number | null
          user_id: string
        }
        Insert: {
          ai_cefr_level?: string | null
          ai_feedback_json?: Json | null
          ai_score?: number | null
          assignment_id?: string | null
          audio_url?: string | null
          created_at?: string
          id?: string
          notes?: string
          prompt_id: string
          self_score?: number | null
          status?: string
          teacher_feedback?: string | null
          teacher_score?: number | null
          user_id?: string
        }
        Update: {
          ai_cefr_level?: string | null
          ai_feedback_json?: Json | null
          ai_score?: number | null
          assignment_id?: string | null
          audio_url?: string | null
          created_at?: string
          id?: string
          notes?: string
          prompt_id?: string
          self_score?: number | null
          status?: string
          teacher_feedback?: string | null
          teacher_score?: number | null
          user_id?: string
        }
        Relationships: []
      }
      student_subscription_requests: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          phone: string | null
          requested_plan: string
          status: string
          student_id: string
          telegram_username: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          phone?: string | null
          requested_plan: string
          status?: string
          student_id?: string
          telegram_username?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          phone?: string | null
          requested_plan?: string
          status?: string
          student_id?: string
          telegram_username?: string | null
        }
        Relationships: []
      }
      student_subscriptions: {
        Row: {
          expires_at: string | null
          id: string
          plan_name: string
          status: string
          student_id: string
          updated_at: string
        }
        Insert: {
          expires_at?: string | null
          id?: string
          plan_name?: string
          status?: string
          student_id: string
          updated_at?: string
        }
        Update: {
          expires_at?: string | null
          id?: string
          plan_name?: string
          status?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      speaking_prompts: {
        Row: {
          created_at: string
          cue_card_bullets_json: Json
          exam_type: string
          follow_up_questions_json: Json
          id: string
          part_data_json: Json | null
          part_label: string
          prep_sec: number
          sample_answer: string
          speak_sec: number
          topic: string
        }
        Insert: {
          created_at?: string
          cue_card_bullets_json?: Json
          exam_type: string
          follow_up_questions_json?: Json
          id?: string
          part_data_json?: Json | null
          part_label: string
          prep_sec?: number
          sample_answer: string
          speak_sec?: number
          topic: string
        }
        Update: {
          created_at?: string
          cue_card_bullets_json?: Json
          exam_type?: string
          follow_up_questions_json?: Json
          id?: string
          part_data_json?: Json | null
          part_label?: string
          prep_sec?: number
          sample_answer?: string
          speak_sec?: number
          topic?: string
        }
        Relationships: []
      }
      subscription_requests: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          phone: string | null
          requested_plan: string
          status: string
          teacher_id: string
          telegram_username: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          phone?: string | null
          requested_plan: string
          status?: string
          teacher_id?: string
          telegram_username?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          phone?: string | null
          requested_plan?: string
          status?: string
          teacher_id?: string
          telegram_username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subscription_requests_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          expires_at: string
          id: string
          max_students: number
          plan_name: string
          status: string
          teacher_id: string
          updated_at: string
        }
        Insert: {
          expires_at: string
          id?: string
          max_students: number
          plan_name: string
          status?: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          expires_at?: string
          id?: string
          max_students?: number
          plan_name?: string
          status?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_answers: {
        Row: {
          assignment_id: string | null
          created_at: string
          id: string
          is_correct: boolean
          mock_attempt_id: string | null
          notes: string
          question_id: string
          selected_option: string | null
          time_spent_sec: number
          user_id: string
        }
        Insert: {
          assignment_id?: string | null
          created_at?: string
          id?: string
          is_correct?: boolean
          mock_attempt_id?: string | null
          notes?: string
          question_id: string
          selected_option?: string | null
          time_spent_sec?: number
          user_id?: string
        }
        Update: {
          assignment_id?: string | null
          created_at?: string
          id?: string
          is_correct?: boolean
          mock_attempt_id?: string | null
          notes?: string
          question_id?: string
          selected_option?: string | null
          time_spent_sec?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_answers_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_answers_mock_attempt_id_fkey"
            columns: ["mock_attempt_id"]
            isOneToOne: false
            referencedRelation: "mock_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_answers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_vocab_progress: {
        Row: {
          last_reviewed_at: string | null
          status: string
          times_reviewed: number
          user_id: string
          vocab_id: string
        }
        Insert: {
          last_reviewed_at?: string | null
          status?: string
          times_reviewed?: number
          user_id: string
          vocab_id: string
        }
        Update: {
          last_reviewed_at?: string | null
          status?: string
          times_reviewed?: number
          user_id?: string
          vocab_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_vocab_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_vocab_progress_vocab_id_fkey"
            columns: ["vocab_id"]
            isOneToOne: false
            referencedRelation: "vocabulary_bank"
            referencedColumns: ["id"]
          },
        ]
      }
      vocabulary_bank: {
        Row: {
          antonyms: string[]
          band_level: string | null
          cefr_level: string | null
          collocations: string[]
          context_sentence: string
          created_at: string
          definition: string
          exam_type: string
          frequency_tier: string
          id: string
          part_of_speech: string
          russian_translation: string | null
          source_tag: string
          synonyms: string[]
          topic_unit: string | null
          unit_number: number | null
          uzbek_translation: string
          word: string
        }
        Insert: {
          antonyms?: string[]
          band_level?: string | null
          cefr_level?: string | null
          collocations?: string[]
          context_sentence: string
          created_at?: string
          definition: string
          exam_type?: string
          frequency_tier: string
          id?: string
          part_of_speech: string
          russian_translation?: string | null
          source_tag?: string
          synonyms?: string[]
          topic_unit?: string | null
          unit_number?: number | null
          uzbek_translation: string
          word: string
        }
        Update: {
          antonyms?: string[]
          band_level?: string | null
          cefr_level?: string | null
          collocations?: string[]
          context_sentence?: string
          created_at?: string
          definition?: string
          exam_type?: string
          frequency_tier?: string
          id?: string
          part_of_speech?: string
          russian_translation?: string | null
          source_tag?: string
          synonyms?: string[]
          topic_unit?: string | null
          unit_number?: number | null
          uzbek_translation?: string
          word?: string
        }
        Relationships: []
      }
      writing_prompts: {
        Row: {
          created_at: string
          exam_type: string
          id: string
          min_words: number
          prompt_text: string
          rubric_json: Json
          sample_answer: string
          task_type: string
          title: string
          visual_data_json: Json | null
        }
        Insert: {
          created_at?: string
          exam_type: string
          id?: string
          min_words: number
          prompt_text: string
          rubric_json?: Json
          sample_answer: string
          task_type: string
          title: string
          visual_data_json?: Json | null
        }
        Update: {
          created_at?: string
          exam_type?: string
          id?: string
          min_words?: number
          prompt_text?: string
          rubric_json?: Json
          sample_answer?: string
          task_type?: string
          title?: string
          visual_data_json?: Json | null
        }
        Relationships: []
      }
      writing_submissions: {
        Row: {
          ai_cefr_level: string | null
          ai_feedback_json: Json | null
          ai_score: number | null
          assignment_id: string | null
          created_at: string
          essay_text: string
          id: string
          prompt_id: string
          rubric_scores_json: Json | null
          status: string
          teacher_feedback: string | null
          teacher_score: number | null
          time_spent_sec: number
          user_id: string
          word_count: number
        }
        Insert: {
          ai_cefr_level?: string | null
          ai_feedback_json?: Json | null
          ai_score?: number | null
          assignment_id?: string | null
          created_at?: string
          essay_text: string
          id?: string
          prompt_id: string
          rubric_scores_json?: Json | null
          status?: string
          teacher_feedback?: string | null
          teacher_score?: number | null
          time_spent_sec?: number
          user_id?: string
          word_count?: number
        }
        Update: {
          ai_cefr_level?: string | null
          ai_feedback_json?: Json | null
          ai_score?: number | null
          assignment_id?: string | null
          created_at?: string
          essay_text?: string
          id?: string
          prompt_id?: string
          rubric_scores_json?: Json | null
          status?: string
          teacher_feedback?: string | null
          teacher_score?: number | null
          time_spent_sec?: number
          user_id?: string
          word_count?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      advance_mock_module: {
        Args: { p_attempt_id: string }
        Returns: {
          completed_at: string | null
          current_module: string
          id: string
          math_route: string | null
          math_score: number | null
          mock_exam_id: string
          module_deadline: string | null
          module_started_at: string
          progress_json: Json
          rw_route: string | null
          rw_score: number | null
          started_at: string
          status: string
          total_score: number | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "mock_attempts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      check_and_log_ai_usage: {
        Args: { p_exam_type: string; p_feature: string }
        Returns: Json
      }
      complete_multi_exam_attempt: {
        Args: { p_attempt_id: string }
        Returns: Database["public"]["Tables"]["multi_exam_attempts"]["Row"]
      }
      complete_daily_study_task: {
        Args: { p_exam_type: string; p_task_id: string }
        Returns: Json
      }
      complete_onboarding: {
        Args: {
          p_active_exam?: string
          p_bio?: string
          p_country?: string
          p_full_name: string
          p_role: string
          p_target_ielts_band?: number
          p_target_multilevel_score?: number
          p_target_score?: number
          p_username: string
        }
        Returns: Database["public"]["Tables"]["profiles"]["Row"]
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_class_exam_question_keys: {
        Args: { p_class_id: string; p_question_ids: string[] }
        Returns: Database["public"]["Tables"]["exam_questions"]["Row"][]
      }
      get_class_question_keys: {
        Args: { p_class_id: string; p_question_ids: string[] }
        Returns: Database["public"]["Tables"]["questions"]["Row"][]
      }
      get_completed_mock_review: {
        Args: { p_attempt_id: string }
        Returns: Json
      }
      get_completed_multi_exam_review: {
        Args: { p_attempt_id: string }
        Returns: Json
      }
      get_student_access_status: {
        Args: { p_user_id?: string }
        Returns: Json
      }
      get_student_weakness_profile: {
        Args: { p_exam_type: string; p_user_id?: string }
        Returns: Json
      }
      join_class_by_code: { Args: { p_code: string }; Returns: string }
      join_live_by_pin: {
        Args: { p_nickname: string; p_pin: string }
        Returns: string
      }
      kick_live_participant: {
        Args: { p_participant_id: string; p_session_id: string }
        Returns: undefined
      }
      live_results: { Args: { p_session_id: string }; Returns: Json }
      record_vocab_quiz_completion: {
        Args: { p_correct_count: number }
        Returns: Json
      }
      record_vocab_review: {
        Args: { p_status: string; p_vocab_id: string }
        Returns: Json
      }
      save_mock_progress: {
        Args: { p_attempt_id: string; p_progress: Json }
        Returns: undefined
      }
      set_active_exam: {
        Args: { p_exam: string }
        Returns: undefined
      }
      submit_assignment: {
        Args: { p_assignment_id: string }
        Returns: {
          assignment_id: string
          completed_at: string | null
          correct_count: number | null
          id: string
          score_percent: number | null
          status: string
          student_id: string
          total_count: number | null
          total_time_sec: number
        }
        SetofOptions: {
          from: "*"
          to: "assignment_submissions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      submit_exam_assignment: {
        Args: { p_assignment_id: string }
        Returns: Database["public"]["Tables"]["assignment_submissions"]["Row"]
      }
      submit_exam_practice_answer: {
        Args: {
          p_answer: string
          p_exam_question_id: string
          p_time_spent_sec?: number
        }
        Returns: Json
      }
      submit_live_answer: {
        Args: { p_selected_option: string; p_session_id: string }
        Returns: Json
      }
      submit_practice_answer: {
        Args: {
          p_question_id: string
          p_selected_option: string
          p_time_spent_sec?: number
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const

