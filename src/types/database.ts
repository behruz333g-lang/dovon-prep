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
          id: string
          instructions: string
          question_ids: string[]
          teacher_id: string
          title: string
        }
        Insert: {
          class_id: string
          created_at?: string
          deadline?: string | null
          id?: string
          instructions?: string
          question_ids: string[]
          teacher_id?: string
          title: string
        }
        Update: {
          class_id?: string
          created_at?: string
          deadline?: string | null
          id?: string
          instructions?: string
          question_ids?: string[]
          teacher_id?: string
          title?: string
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
          id: string
          is_active: boolean
          join_code: string
          name: string
          teacher_id: string
        }
        Insert: {
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          join_code?: string
          name: string
          teacher_id?: string
        }
        Update: {
          created_at?: string
          description?: string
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
          id: string
          order_index: number
          section: string
          title: string
        }
        Insert: {
          content_markdown: string
          domain: string
          id?: string
          order_index: number
          section: string
          title: string
        }
        Update: {
          content_markdown?: string
          domain?: string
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
          host_id: string
          id: string
          pin_code: string
          question_ids: string[]
          question_started_at: string | null
          seconds_per_question: number
          status: string
        }
        Insert: {
          class_id?: string | null
          created_at?: string
          current_question_index?: number
          host_id?: string
          id?: string
          pin_code?: string
          question_ids: string[]
          question_started_at?: string | null
          seconds_per_question?: number
          status?: string
        }
        Update: {
          class_id?: string | null
          created_at?: string
          current_question_index?: number
          host_id?: string
          id?: string
          pin_code?: string
          question_ids?: string[]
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
          math_m1_ids: string[]
          math_m2_easy_ids: string[]
          math_m2_hard_ids: string[]
          rw_m1_ids: string[]
          rw_m2_easy_ids: string[]
          rw_m2_hard_ids: string[]
          title: string
        }
        Insert: {
          created_at?: string
          description?: string
          id?: string
          math_m1_ids: string[]
          math_m2_easy_ids: string[]
          math_m2_hard_ids: string[]
          rw_m1_ids: string[]
          rw_m2_easy_ids: string[]
          rw_m2_hard_ids: string[]
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          math_m1_ids?: string[]
          math_m2_easy_ids?: string[]
          math_m2_hard_ids?: string[]
          rw_m1_ids?: string[]
          rw_m2_easy_ids?: string[]
          rw_m2_hard_ids?: string[]
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string
          country: string | null
          created_at: string
          full_name: string
          id: string
          last_active_date: string | null
          onboarding_completed_at: string | null
          role: string | null
          streak_days: number
          target_score: number | null
          username: string | null
          xp: number
        }
        Insert: {
          avatar_url?: string | null
          bio?: string
          country?: string | null
          created_at?: string
          full_name?: string
          id: string
          last_active_date?: string | null
          onboarding_completed_at?: string | null
          role?: string | null
          streak_days?: number
          target_score?: number | null
          username?: string | null
          xp?: number
        }
        Update: {
          avatar_url?: string | null
          bio?: string
          country?: string | null
          created_at?: string
          full_name?: string
          id?: string
          last_active_date?: string | null
          onboarding_completed_at?: string | null
          role?: string | null
          streak_days?: number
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
      complete_onboarding: {
        Args: {
          p_bio?: string
          p_country?: string
          p_full_name: string
          p_role: string
          p_target_score?: number
          p_username: string
        }
        Returns: {
          avatar_url: string | null
          bio: string
          country: string | null
          created_at: string
          full_name: string
          id: string
          last_active_date: string | null
          onboarding_completed_at: string | null
          role: string | null
          streak_days: number
          target_score: number | null
          username: string | null
          xp: number
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_class_question_keys: {
        Args: { p_class_id: string; p_question_ids: string[] }
        Returns: Database["public"]["Tables"]["questions"]["Row"][]
      }
      get_completed_mock_review: {
        Args: { p_attempt_id: string }
        Returns: Json
      }
      join_class_by_code: { Args: { p_code: string }; Returns: string }
      join_live_by_pin: {
        Args: { p_nickname: string; p_pin: string }
        Returns: string
      }
      live_results: { Args: { p_session_id: string }; Returns: Json }
      save_mock_progress: {
        Args: { p_attempt_id: string; p_progress: Json }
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

