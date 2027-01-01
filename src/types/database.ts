export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      adaptive_study_roadmaps: {
        Row: {
          completed_item_ids: string[]
          created_at: string
          exam_date: string
          exam_type: string
          focus_areas: NonNullable<Json>
          id: string
          minutes_per_day: number
          roadmap_json: NonNullable<Json>
          study_days_per_week: number
          target_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_item_ids?: string[]
          created_at?: string
          exam_date: string
          exam_type: string
          focus_areas?: NonNullable<Json>
          id?: string
          minutes_per_day?: number
          roadmap_json?: NonNullable<Json>
          study_days_per_week?: number
          target_score: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          completed_item_ids?: string[]
          created_at?: string
          exam_date?: string
          exam_type?: string
          focus_areas?: NonNullable<Json>
          id?: string
          minutes_per_day?: number
          roadmap_json?: NonNullable<Json>
          study_days_per_week?: number
          target_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "adaptive_study_roadmaps_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_tutor_conversations: {
        Row: {
          context_id: string | null
          context_type: string
          created_at: string
          exam_type: string
          id: string
          messages_json: NonNullable<Json>
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context_id?: string | null
          context_type?: string
          created_at?: string
          exam_type: string
          id?: string
          messages_json?: NonNullable<Json>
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
          messages_json?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_tutor_conversations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_tutor_messages: {
        Row: {
          content: string
          created_at: string
          has_image: boolean
          id: string
          mode: string
          role: string
          thread_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          has_image?: boolean
          id?: string
          mode?: string
          role: string
          thread_id: string
          user_id?: string
        }
        Update: {
          content?: string
          created_at?: string
          has_image?: boolean
          id?: string
          mode?: string
          role?: string
          thread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_tutor_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "ai_tutor_threads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_tutor_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_tutor_threads: {
        Row: {
          created_at: string
          exam_type: string
          id: string
          preview_text: string
          source_label: string | null
          source_question_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_type?: string
          id?: string
          preview_text?: string
          source_label?: string | null
          source_question_id?: string | null
          title: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          exam_type?: string
          id?: string
          preview_text?: string
          source_label?: string | null
          source_question_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_tutor_threads_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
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
        ComputedFields: never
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
        Relationships: [
          {
            foreignKeyName: "ai_usage_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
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
        ComputedFields: never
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
      sat_books: {
        Row: {
          cover_accent: string
          created_at: string
          description: string
          edition_badge: string
          id: string
          is_published: boolean
          required_plan: string
          slug: string
          sort_order: number
          subtitle: string
          target_band: string
          title: string
          track: string
          volume_label: string
        }
        ComputedFields: never
        Insert: {
          cover_accent?: string
          created_at?: string
          description?: string
          edition_badge?: string
          id?: string
          is_published?: boolean
          required_plan?: string
          slug: string
          sort_order?: number
          subtitle?: string
          target_band: string
          title: string
          track: string
          volume_label: string
        }
        Update: {
          cover_accent?: string
          created_at?: string
          description?: string
          edition_badge?: string
          id?: string
          is_published?: boolean
          required_plan?: string
          slug?: string
          sort_order?: number
          subtitle?: string
          target_band?: string
          title?: string
          track?: string
          volume_label?: string
        }
        Relationships: [

        ]
      }
      sat_book_chapters: {
        Row: {
          book_id: string
          chapter_number: number
          difficulty_level: string
          domain_tags: string[]
          estimated_minutes: number
          id: string
          is_free_preview: boolean
          skill_tags: string[]
          slug: string
          sort_order: number
          subtitle: string
          title: string
          word_count: number
        }
        ComputedFields: never
        Insert: {
          book_id: string
          chapter_number: number
          difficulty_level?: string
          domain_tags?: string[]
          estimated_minutes?: number
          id?: string
          is_free_preview?: boolean
          skill_tags?: string[]
          slug: string
          sort_order?: number
          subtitle?: string
          title: string
          word_count?: number
        }
        Update: {
          book_id?: string
          chapter_number?: number
          difficulty_level?: string
          domain_tags?: string[]
          estimated_minutes?: number
          id?: string
          is_free_preview?: boolean
          skill_tags?: string[]
          slug?: string
          sort_order?: number
          subtitle?: string
          title?: string
          word_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "sat_book_chapters_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "sat_books"
            referencedColumns: ["id"]
          },
        ]
      }
      sat_book_chapter_content: {
        Row: {
          chapter_id: string
          content_markdown: string
          key_takeaways: Json
          vocab_entries: Json
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          content_markdown: string
          key_takeaways?: Json
          vocab_entries?: Json
        }
        Update: {
          chapter_id?: string
          content_markdown?: string
          key_takeaways?: Json
          vocab_entries?: Json
        }
        Relationships: [
          {
            foreignKeyName: "sat_book_chapter_content_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: true
            referencedRelation: "sat_book_chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      sat_book_chapter_questions: {
        Row: {
          chapter_id: string
          difficulty_slot: string
          id: string
          question_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          difficulty_slot: string
          id?: string
          question_id: string
          sort_order?: number
        }
        Update: {
          chapter_id?: string
          difficulty_slot?: string
          id?: string
          question_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "sat_book_chapter_questions_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "sat_book_chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sat_book_chapter_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_book_progress: {
        Row: {
          book_id: string
          chapter_id: string
          drill_score: number
          drill_total: number
          id: string
          is_completed: boolean
          last_read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          book_id: string
          chapter_id: string
          drill_score?: number
          drill_total?: number
          id?: string
          is_completed?: boolean
          last_read_at?: string
          user_id: string
        }
        Update: {
          book_id?: string
          chapter_id?: string
          drill_score?: number
          drill_total?: number
          id?: string
          is_completed?: boolean
          last_read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_book_progress_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "sat_books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_book_progress_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "sat_book_chapters"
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
          slug: string
          summary: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content_markdown: string
          created_at?: string
          difficulty: string
          id?: string
          reading_time_min: number
          slug?: never
          summary?: string
          title: string
        }
        Update: {
          category?: string
          content_markdown?: string
          created_at?: string
          difficulty?: string
          id?: string
          reading_time_min?: number
          slug?: never
          summary?: string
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
        ComputedFields: never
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
          assignment_kind: string
          class_id: string
          created_at: string
          deadline: string | null
          exam_question_ids: string[]
          exam_type: string
          id: string
          instructions: string
          mock_exam_id: string | null
          multi_mock_id: string | null
          question_ids: string[]
          speaking_prompt_id: string | null
          teacher_id: string
          title: string
          writing_prompt_id: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_kind?: string
          class_id: string
          created_at?: string
          deadline?: string | null
          exam_question_ids?: string[]
          exam_type?: string
          id?: string
          instructions?: string
          mock_exam_id?: string | null
          multi_mock_id?: string | null
          question_ids?: string[]
          speaking_prompt_id?: string | null
          teacher_id?: string
          title: string
          writing_prompt_id?: string | null
        }
        Update: {
          assignment_kind?: string
          class_id?: string
          created_at?: string
          deadline?: string | null
          exam_question_ids?: string[]
          exam_type?: string
          id?: string
          instructions?: string
          mock_exam_id?: string | null
          multi_mock_id?: string | null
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
          {
            foreignKeyName: "assignments_mock_exam_id_fkey"
            columns: ["mock_exam_id"]
            isOneToOne: false
            referencedRelation: "mock_exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_multi_mock_id_fkey"
            columns: ["multi_mock_id"]
            isOneToOne: false
            referencedRelation: "multi_exam_mocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_speaking_prompt_id_fkey"
            columns: ["speaking_prompt_id"]
            isOneToOne: false
            referencedRelation: "speaking_prompts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_writing_prompt_id_fkey"
            columns: ["writing_prompt_id"]
            isOneToOne: false
            referencedRelation: "writing_prompts"
            referencedColumns: ["id"]
          },
        ]
      }
      class_announcements: {
        Row: {
          class_id: string
          content: string
          created_at: string
          id: string
          is_pinned: boolean
          teacher_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          content: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          teacher_id: string
          title: string
          updated_at?: string
        }
        Update: {
          class_id?: string
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          teacher_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_announcements_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_announcements_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_events: {
        Row: {
          event_type: string
          id: string
          occurred_at: string
          outcome: string
          plan: string | null
          provider: string
          provider_event_id: string
          provider_subscription_id: string | null
          received_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          event_type: string
          id?: string
          occurred_at: string
          outcome: string
          plan?: string | null
          provider: string
          provider_event_id: string
          provider_subscription_id?: string | null
          received_at?: string
          user_id?: string | null
        }
        Update: {
          event_type?: string
          id?: string
          occurred_at?: string
          outcome?: string
          plan?: string | null
          provider?: string
          provider_event_id?: string
          provider_subscription_id?: string | null
          received_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "billing_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_subscriptions: {
        Row: {
          access_until: string
          billing_interval: string | null
          cancel_at_period_end: boolean
          created_at: string
          id: string
          last_event_at: string
          plan: string
          provider: string
          provider_status: string
          provider_subscription_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_until: string
          billing_interval?: string | null
          cancel_at_period_end?: boolean
          created_at?: string
          id?: string
          last_event_at: string
          plan: string
          provider: string
          provider_status: string
          provider_subscription_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_until?: string
          billing_interval?: string | null
          cancel_at_period_end?: boolean
          created_at?: string
          id?: string
          last_event_at?: string
          plan?: string
          provider?: string
          provider_status?: string
          provider_subscription_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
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
        ComputedFields: never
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
        ComputedFields: never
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
            foreignKeyName: "class_messages_shared_exam_question_id_fkey"
            columns: ["shared_exam_question_id"]
            isOneToOne: false
            referencedRelation: "exam_questions"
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
        ComputedFields: never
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
      contest_entries: {
        Row: {
          accuracy_pct: number
          answers_json: NonNullable<Json>
          contest_id: string
          correct_count: number
          id: string
          score_points: number
          started_at: string
          status: string
          submitted_at: string | null
          time_spent_sec: number
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy_pct?: number
          answers_json?: NonNullable<Json>
          contest_id: string
          correct_count?: number
          id?: string
          score_points?: number
          started_at?: string
          status?: string
          submitted_at?: string | null
          time_spent_sec?: number
          total_questions?: number
          user_id?: string
        }
        Update: {
          accuracy_pct?: number
          answers_json?: NonNullable<Json>
          contest_id?: string
          correct_count?: number
          id?: string
          score_points?: number
          started_at?: string
          status?: string
          submitted_at?: string | null
          time_spent_sec?: number
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contest_entries_contest_id_fkey"
            columns: ["contest_id"]
            isOneToOne: false
            referencedRelation: "contests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contest_entries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contests: {
        Row: {
          contest_type: string
          created_at: string
          description: string
          duration_minutes: number
          ends_at: string
          exam_type: string
          id: string
          is_featured: boolean
          question_ids: string[]
          question_source: string
          settled_at: string | null
          starts_at: string
          title: string
          xp_reward_first: number
          xp_reward_participation: number
        }
        ComputedFields: never
        Insert: {
          contest_type: string
          created_at?: string
          description?: string
          duration_minutes?: number
          ends_at: string
          exam_type: string
          id?: string
          is_featured?: boolean
          question_ids?: string[]
          question_source: string
          settled_at?: string | null
          starts_at: string
          title: string
          xp_reward_first?: number
          xp_reward_participation?: number
        }
        Update: {
          contest_type?: string
          created_at?: string
          description?: string
          duration_minutes?: number
          ends_at?: string
          exam_type?: string
          id?: string
          is_featured?: boolean
          question_ids?: string[]
          question_source?: string
          settled_at?: string | null
          starts_at?: string
          title?: string
          xp_reward_first?: number
          xp_reward_participation?: number
        }
        Relationships: []
      }
      daily_study_activity: {
        Row: {
          activity_date: string
          exam_type: string
          questions_answered: number
          seconds_spent: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_date?: string
          exam_type: string
          questions_answered?: number
          seconds_spent?: number
          user_id?: string
        }
        Update: {
          activity_date?: string
          exam_type?: string
          questions_answered?: number
          seconds_spent?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_study_activity_user_id_fkey"
            columns: ["user_id"]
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
          tasks_json: NonNullable<Json>
          total_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bonus_xp_claimed?: boolean
          completed_count?: number
          created_at?: string
          exam_type: string
          id?: string
          plan_date?: string
          tasks_json?: NonNullable<Json>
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
          tasks_json?: NonNullable<Json>
          total_count?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_study_plans_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_questions: {
        Row: {
          accepted_answers: string[] | null
          audio_url: string | null
          content_hash: string | null
          correct_answer: string
          created_at: string
          created_by: string | null
          difficulty: string
          evidence_quote: string | null
          exam_type: string
          explanation: string
          id: string
          mistake_trap_type: string | null
          mock_only: boolean
          options_json: Json | null
          order_index: number | null
          part_number: number
          passage_group_id: string | null
          passage_or_transcript: string
          passage_title: string | null
          question_text: string
          question_type: string
          skill: string
          transcript_segments: Json | null
          visual_map_json: Json | null
        }
        ComputedFields: never
        Insert: {
          accepted_answers?: string[] | null
          audio_url?: string | null
          content_hash?: string | null
          correct_answer: string
          created_at?: string
          created_by?: string | null
          difficulty?: string
          evidence_quote?: string | null
          exam_type: string
          explanation: string
          id?: string
          mistake_trap_type?: string | null
          mock_only?: boolean
          options_json?: Json | null
          order_index?: number | null
          part_number: number
          passage_group_id?: string | null
          passage_or_transcript: string
          passage_title?: string | null
          question_text: string
          question_type: string
          skill: string
          transcript_segments?: Json | null
          visual_map_json?: Json | null
        }
        Update: {
          accepted_answers?: string[] | null
          audio_url?: string | null
          content_hash?: string | null
          correct_answer?: string
          created_at?: string
          created_by?: string | null
          difficulty?: string
          evidence_quote?: string | null
          exam_type?: string
          explanation?: string
          id?: string
          mistake_trap_type?: string | null
          mock_only?: boolean
          options_json?: Json | null
          order_index?: number | null
          part_number?: number
          passage_group_id?: string | null
          passage_or_transcript?: string
          passage_title?: string | null
          question_text?: string
          question_type?: string
          skill?: string
          transcript_segments?: Json | null
          visual_map_json?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "exam_questions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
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
        ComputedFields: never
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
        Relationships: [
          {
            foreignKeyName: "exam_user_answers_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_user_answers_exam_question_id_fkey"
            columns: ["exam_question_id"]
            isOneToOne: false
            referencedRelation: "exam_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_user_answers_multi_exam_attempt_id_fkey"
            columns: ["multi_exam_attempt_id"]
            isOneToOne: false
            referencedRelation: "multi_exam_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_user_answers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      feynman_sessions: {
        Row: {
          accuracy_score: number | null
          clarity_score: number | null
          created_at: string
          exam_type: string
          gaps_json: Json | null
          id: string
          mastery_score: number | null
          messages_json: NonNullable<Json>
          source_question_id: string | null
          status: string
          topic_title: string
          updated_at: string
          user_id: string
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          accuracy_score?: number | null
          clarity_score?: number | null
          created_at?: string
          exam_type: string
          gaps_json?: Json | null
          id?: string
          mastery_score?: number | null
          messages_json?: NonNullable<Json>
          source_question_id?: string | null
          status?: string
          topic_title: string
          updated_at?: string
          user_id?: string
          xp_awarded?: number
        }
        Update: {
          accuracy_score?: number | null
          clarity_score?: number | null
          created_at?: string
          exam_type?: string
          gaps_json?: Json | null
          id?: string
          mastery_score?: number | null
          messages_json?: NonNullable<Json>
          source_question_id?: string | null
          status?: string
          topic_title?: string
          updated_at?: string
          user_id?: string
          xp_awarded?: number
        }
        Relationships: [
          {
            foreignKeyName: "feynman_sessions_user_id_fkey"
            columns: ["user_id"]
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
        ComputedFields: never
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
      lesson_quizzes: {
        Row: {
          lesson_id: string
          questions: Json
        }
        ComputedFields: never
        Insert: {
          lesson_id: string
          questions: Json
        }
        Update: {
          lesson_id?: string
          questions?: Json
        }
        Relationships: [
          {
            foreignKeyName: "lesson_quizzes_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: true
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      user_lesson_progress: {
        Row: {
          attempts: number
          best_score: number
          completed_at: string | null
          last_score: number
          lesson_id: string
          updated_at: string
          user_id: string
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          best_score?: number
          completed_at?: string | null
          last_score?: number
          lesson_id: string
          updated_at?: string
          user_id: string
          xp_awarded?: number
        }
        Update: {
          attempts?: number
          best_score?: number
          completed_at?: string | null
          last_score?: number
          lesson_id?: string
          updated_at?: string
          user_id?: string
          xp_awarded?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_lesson_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          is_published: boolean
          outline: string[]
          reading_minutes: number
          required_plan: string
          slug: string | null
          summary: string
          track: string | null
          content_markdown: string
          domain: string
          exam_type: string
          id: string
          order_index: number
          section: string
          title: string
        }
        ComputedFields: never
        Insert: {
          is_published?: boolean
          outline?: string[]
          reading_minutes?: number
          required_plan?: string
          slug?: string | null
          summary?: string
          track?: string | null
          content_markdown: string
          domain: string
          exam_type?: string
          id?: string
          order_index: number
          section: string
          title: string
        }
        Update: {
          is_published?: boolean
          outline?: string[]
          reading_minutes?: number
          required_plan?: string
          slug?: string | null
          summary?: string
          track?: string | null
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
        ComputedFields: never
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
        ComputedFields: never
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
        ComputedFields: never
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
          progress_json: NonNullable<Json>
          rw_route: string | null
          rw_score: number | null
          started_at: string
          status: string
          total_score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          current_module?: string
          id?: string
          math_route?: string | null
          math_score?: number | null
          mock_exam_id: string
          module_deadline?: string | null
          module_started_at?: string
          progress_json?: NonNullable<Json>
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
          progress_json?: NonNullable<Json>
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
          difficulty_tier: string
          id: string
          is_free: boolean
          is_published: boolean
          math_m1_ids: string[]
          math_m2_easy_ids: string[]
          math_m2_hard_ids: string[]
          required_plan: string
          rw_m1_ids: string[]
          rw_m2_easy_ids: string[]
          rw_m2_hard_ids: string[]
          sort_order: number
          target_score_label: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          difficulty_tier?: string
          id?: string
          is_free?: boolean
          is_published?: boolean
          math_m1_ids: string[]
          math_m2_easy_ids: string[]
          math_m2_hard_ids: string[]
          required_plan?: string
          rw_m1_ids: string[]
          rw_m2_easy_ids: string[]
          rw_m2_hard_ids: string[]
          sort_order?: number
          target_score_label?: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          difficulty_tier?: string
          id?: string
          is_free?: boolean
          is_published?: boolean
          math_m1_ids?: string[]
          math_m2_easy_ids?: string[]
          math_m2_hard_ids?: string[]
          required_plan?: string
          rw_m1_ids?: string[]
          rw_m2_easy_ids?: string[]
          rw_m2_hard_ids?: string[]
          sort_order?: number
          target_score_label?: string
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
          progress_json: NonNullable<Json>
          reading_score: number | null
          section_started_json: NonNullable<Json>
          speaking_score: number | null
          started_at: string
          status: string
          user_id: string
          writing_score: number | null
        }
        ComputedFields: never
        Insert: {
          cefr_level?: string | null
          completed_at?: string | null
          exam_type: string
          id?: string
          listening_score?: number | null
          mock_id: string
          overall_score?: number | null
          progress_json?: NonNullable<Json>
          reading_score?: number | null
          section_started_json?: NonNullable<Json>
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
          progress_json?: NonNullable<Json>
          reading_score?: number | null
          section_started_json?: NonNullable<Json>
          speaking_score?: number | null
          started_at?: string
          status?: string
          user_id?: string
          writing_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "multi_exam_attempts_mock_id_fkey"
            columns: ["mock_id"]
            isOneToOne: false
            referencedRelation: "multi_exam_mocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "multi_exam_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      multi_exam_mocks: {
        Row: {
          created_at: string
          description: string
          difficulty_tier: string
          exam_type: string
          id: string
          is_free: boolean
          is_published: boolean
          listening_question_ids: string[]
          reading_question_ids: string[]
          required_plan: string
          sort_order: number
          speaking_prompt_ids: string[]
          target_score_label: string
          title: string
          writing_prompt_ids: string[]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          difficulty_tier?: string
          exam_type: string
          id?: string
          is_free?: boolean
          is_published?: boolean
          listening_question_ids?: string[]
          reading_question_ids?: string[]
          required_plan?: string
          sort_order?: number
          speaking_prompt_ids?: string[]
          target_score_label?: string
          title: string
          writing_prompt_ids?: string[]
        }
        Update: {
          created_at?: string
          description?: string
          difficulty_tier?: string
          exam_type?: string
          id?: string
          is_free?: boolean
          is_published?: boolean
          listening_question_ids?: string[]
          reading_question_ids?: string[]
          required_plan?: string
          sort_order?: number
          speaking_prompt_ids?: string[]
          target_score_label?: string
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
          email: string | null
          full_name: string
          id: string
          ielts_exam_date: string | null
          is_suspended: boolean
          last_active_date: string | null
          multilevel_exam_date: string | null
          onboarding_completed_at: string | null
          public_id: string
          role: string | null
          sat_exam_date: string | null
          streak_days: number
          target_ielts_band: number
          target_multilevel_score: number
          target_score: number | null
          updated_at: string
          username: string | null
          xp: number
        }
        ComputedFields: never
        Insert: {
          active_exam?: string
          avatar_url?: string | null
          bio?: string
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id: string
          ielts_exam_date?: string | null
          is_suspended?: boolean
          last_active_date?: string | null
          multilevel_exam_date?: string | null
          onboarding_completed_at?: string | null
          public_id: string
          role?: string | null
          sat_exam_date?: string | null
          streak_days?: number
          target_ielts_band?: number
          target_multilevel_score?: number
          target_score?: number | null
          updated_at?: string
          username?: string | null
          xp?: number
        }
        Update: {
          active_exam?: string
          avatar_url?: string | null
          bio?: string
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          ielts_exam_date?: string | null
          is_suspended?: boolean
          last_active_date?: string | null
          multilevel_exam_date?: string | null
          onboarding_completed_at?: string | null
          public_id?: string
          role?: string | null
          sat_exam_date?: string | null
          streak_days?: number
          target_ielts_band?: number
          target_multilevel_score?: number
          target_score?: number | null
          updated_at?: string
          username?: string | null
          xp?: number
        }
        Relationships: []
      }
      qotd_attempts: {
        Row: {
          created_at: string
          exam_type: string
          id: string
          is_correct: boolean
          qotd_date: string
          question_id: string
          selected_answer: string
          slot: string
          user_id: string
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_type: string
          id?: string
          is_correct?: boolean
          qotd_date?: string
          question_id: string
          selected_answer?: string
          slot: string
          user_id?: string
          xp_awarded?: number
        }
        Update: {
          created_at?: string
          exam_type?: string
          id?: string
          is_correct?: boolean
          qotd_date?: string
          question_id?: string
          selected_answer?: string
          slot?: string
          user_id?: string
          xp_awarded?: number
        }
        Relationships: [
          {
            foreignKeyName: "qotd_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      question_bookmarks: {
        Row: {
          created_at: string
          exam_type: string
          id: string
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_type: string
          id?: string
          question_id: string
          user_id?: string
        }
        Update: {
          created_at?: string
          exam_type?: string
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_bookmarks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      question_reports: {
        Row: {
          created_at: string
          details: string
          exam_type: string
          id: string
          question_id: string
          reason: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string
          exam_type: string
          id?: string
          question_id: string
          reason: string
          status?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          details?: string
          exam_type?: string
          id?: string
          question_id?: string
          reason?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          accepted_answers: string[] | null
          canonical_skill_rank: number | null
          content_hash: string | null
          correct_option: string | null
          created_by: string | null
          difficulty: string
          domain: string
          explanation: string
          id: string
          is_math: boolean
          mistake_trap_type: string | null
          mock_only: boolean
          bank_difficulty: string | null
          import_batch: string | null
          in_active_mock: boolean
          is_active_in_bank: boolean
          is_elite: boolean
          required_plan: string
          source_pool: string
          source_skill: string | null
          options_json: NonNullable<Json>
          passage: string | null
          question_format: string
          question_text: string
          section: string
          skill: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_answers?: string[] | null
          canonical_skill_rank?: number | null
          content_hash?: string | null
          correct_option?: string | null
          created_by?: string | null
          difficulty: string
          domain: string
          explanation: string
          id?: string
          is_math?: boolean
          mistake_trap_type?: string | null
          mock_only?: boolean
          import_batch?: string | null
          in_active_mock?: boolean
          is_active_in_bank?: boolean
          is_elite?: boolean
          required_plan?: string
          source_pool?: string
          source_skill?: string | null
          options_json: NonNullable<Json>
          passage?: string | null
          question_format?: string
          question_text: string
          section: string
          skill?: string | null
        }
        Update: {
          accepted_answers?: string[] | null
          canonical_skill_rank?: number | null
          content_hash?: string | null
          correct_option?: string | null
          created_by?: string | null
          difficulty?: string
          domain?: string
          explanation?: string
          id?: string
          is_math?: boolean
          mistake_trap_type?: string | null
          mock_only?: boolean
          import_batch?: string | null
          in_active_mock?: boolean
          is_active_in_bank?: boolean
          is_elite?: boolean
          required_plan?: string
          source_pool?: string
          source_skill?: string | null
          options_json?: NonNullable<Json>
          passage?: string | null
          question_format?: string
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
        ComputedFields: never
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
      security_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          target_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
        }
        Relationships: []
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
          multi_exam_attempt_id: string | null
          notes: string
          prompt_id: string
          self_score: number | null
          status: string
          teacher_feedback: string | null
          teacher_score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_cefr_level?: string | null
          ai_feedback_json?: Json | null
          ai_score?: number | null
          assignment_id?: string | null
          audio_url?: string | null
          created_at?: string
          id?: string
          multi_exam_attempt_id?: string | null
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
          multi_exam_attempt_id?: string | null
          notes?: string
          prompt_id?: string
          self_score?: number | null
          status?: string
          teacher_feedback?: string | null
          teacher_score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "speaking_attempts_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "speaking_attempts_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "speaking_prompts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "speaking_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      speaking_prompts: {
        Row: {
          audio_url: string | null
          created_at: string
          cue_card_bullets_json: NonNullable<Json>
          exam_type: string
          follow_up_questions_json: NonNullable<Json>
          id: string
          mock_only: boolean
          part_data_json: Json | null
          part_label: string
          prep_sec: number
          sample_answer: string
          speak_sec: number
          topic: string
          transcript_segments: Json | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          created_at?: string
          cue_card_bullets_json?: NonNullable<Json>
          exam_type: string
          follow_up_questions_json?: NonNullable<Json>
          id?: string
          mock_only?: boolean
          part_data_json?: Json | null
          part_label: string
          prep_sec?: number
          sample_answer: string
          speak_sec?: number
          topic: string
          transcript_segments?: Json | null
        }
        Update: {
          audio_url?: string | null
          created_at?: string
          cue_card_bullets_json?: NonNullable<Json>
          exam_type?: string
          follow_up_questions_json?: NonNullable<Json>
          id?: string
          mock_only?: boolean
          part_data_json?: Json | null
          part_label?: string
          prep_sec?: number
          sample_answer?: string
          speak_sec?: number
          topic?: string
          transcript_segments?: Json | null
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
        ComputedFields: never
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
        Relationships: [
          {
            foreignKeyName: "student_subscription_requests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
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
        ComputedFields: never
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
        Relationships: [
          {
            foreignKeyName: "student_subscriptions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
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
        ComputedFields: never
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
          billing_subscription_id: string | null
          expires_at: string
          id: string
          max_students: number
          plan_name: string
          status: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_subscription_id?: string | null
          expires_at: string
          id?: string
          max_students: number
          plan_name: string
          status?: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          billing_subscription_id?: string | null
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
      speaking_sessions: {
        Row: {
          charged: boolean
          completed_at: string | null
          created_at: string
          follow_ups: NonNullable<Json>
          id: string
          overall_band: number | null
          part1_prompt_id: string | null
          part2_prompt_id: string | null
          report: Json | null
          status: string
          turns: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          charged?: boolean
          completed_at?: string | null
          created_at?: string
          follow_ups?: NonNullable<Json>
          id?: string
          overall_band?: number | null
          part1_prompt_id?: string | null
          part2_prompt_id?: string | null
          report?: Json | null
          status?: string
          turns?: NonNullable<Json>
          user_id: string
        }
        Update: {
          charged?: boolean
          completed_at?: string | null
          created_at?: string
          follow_ups?: NonNullable<Json>
          id?: string
          overall_band?: number | null
          part1_prompt_id?: string | null
          part2_prompt_id?: string | null
          report?: Json | null
          status?: string
          turns?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "speaking_sessions_part1_prompt_id_fkey"
            columns: ["part1_prompt_id"]
            isOneToOne: false
            referencedRelation: "speaking_prompts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "speaking_sessions_part2_prompt_id_fkey"
            columns: ["part2_prompt_id"]
            isOneToOne: false
            referencedRelation: "speaking_prompts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "speaking_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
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
          submitted_answer: string | null
          time_spent_sec: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          created_at?: string
          id?: string
          is_correct?: boolean
          mock_attempt_id?: string | null
          notes?: string
          question_id: string
          selected_option?: string | null
          submitted_answer?: string | null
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
          submitted_answer?: string | null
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
        ComputedFields: never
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
        ComputedFields: never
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
      writing_idea_banks: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          prompt_id: string
        }
        ComputedFields: never
        Insert: {
          content: NonNullable<Json>
          created_at?: string
          prompt_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          prompt_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "writing_idea_banks_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: true
            referencedRelation: "writing_prompts"
            referencedColumns: ["id"]
          },
        ]
      }
      writing_prompts: {
        Row: {
          created_at: string
          exam_type: string
          id: string
          min_words: number
          mock_only: boolean
          prompt_text: string
          rubric_json: NonNullable<Json>
          sample_answer: string
          task_type: string
          title: string
          visual_data_json: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_type: string
          id?: string
          min_words: number
          mock_only?: boolean
          prompt_text: string
          rubric_json?: NonNullable<Json>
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
          mock_only?: boolean
          prompt_text?: string
          rubric_json?: NonNullable<Json>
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
          multi_exam_attempt_id: string | null
          prompt_id: string
          rubric_scores_json: Json | null
          status: string
          teacher_feedback: string | null
          teacher_score: number | null
          time_spent_sec: number
          user_id: string
          word_count: number
        }
        ComputedFields: never
        Insert: {
          ai_cefr_level?: string | null
          ai_feedback_json?: Json | null
          ai_score?: number | null
          assignment_id?: string | null
          created_at?: string
          essay_text: string
          id?: string
          multi_exam_attempt_id?: string | null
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
          multi_exam_attempt_id?: string | null
          prompt_id?: string
          rubric_scores_json?: Json | null
          status?: string
          teacher_feedback?: string | null
          teacher_score?: number | null
          time_spent_sec?: number
          user_id?: string
          word_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "writing_submissions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "writing_submissions_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "writing_prompts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "writing_submissions_user_id_fkey"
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
      add_student_to_class: {
        Args: { p_class_id: string; p_identifier: string }
        Returns: Json
      }
      admin_grant_student_plan: {
        Args: { p_duration: string; p_plan: string; p_user_id: string }
        Returns: Json
      }
      admin_manage_account: {
        Args: {
          p_action: string
          p_is_suspended?: boolean
          p_max_students?: number
          p_plan_name?: string
          p_role?: string
          p_target_user_id: string
        }
        Returns: Json
      }
      admin_manage_class_membership: {
        Args: { p_action: string; p_class_id: string; p_student_id: string }
        Returns: Json
      }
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
          progress_json: NonNullable<Json>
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
      apply_billing_event: {
        Args: {
          p_access_until: string
          p_cancel_at_period_end: boolean
          p_event_id: string
          p_event_type: string
          p_interval: string | null
          p_occurred_at: string
          p_plan: string
          p_provider: string
          p_provider_status: string
          p_subscription_id: string
          p_user_id: string
        }
        Returns: string
      }
      check_and_log_ai_usage: {
        Args: { p_exam_type: string; p_feature: string }
        Returns: Json
      }
      complete_daily_study_task: {
        Args: { p_exam_type: string; p_task_id: string }
        Returns: Json
      }
      save_multi_exam_progress: {
        Args: { p_answers: Json; p_attempt_id: string; p_writing?: Json }
        Returns: undefined
      }
      start_multi_exam_section: {
        Args: { p_attempt_id: string; p_section: string }
        Returns: number
      }
      complete_multi_exam_attempt: {
        Args: { p_attempt_id: string }
        Returns: {
          cefr_level: string | null
          completed_at: string | null
          exam_type: string
          id: string
          listening_score: number | null
          mock_id: string
          overall_score: number | null
          progress_json: NonNullable<Json>
          reading_score: number | null
          section_started_json: NonNullable<Json>
          speaking_score: number | null
          started_at: string
          status: string
          user_id: string
          writing_score: number | null
        }
        SetofOptions: {
          from: "*"
          to: "multi_exam_attempts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      complete_onboarding:
        | {
            Args: {
              p_bio?: string
              p_country?: string
              p_full_name: string
              p_role: string
              p_target_score?: number
              p_username: string
            }
            Returns: {
              active_exam: string
              avatar_url: string | null
              bio: string
              country: string | null
              created_at: string
              email: string | null
              full_name: string
              id: string
              ielts_exam_date: string | null
              is_suspended: boolean
              last_active_date: string | null
              multilevel_exam_date: string | null
              onboarding_completed_at: string | null
              public_id: string
              role: string | null
              sat_exam_date: string | null
              streak_days: number
              target_ielts_band: number
              target_multilevel_score: number
              target_score: number | null
              updated_at: string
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
        | {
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
            Returns: {
              active_exam: string
              avatar_url: string | null
              bio: string
              country: string | null
              created_at: string
              email: string | null
              full_name: string
              id: string
              ielts_exam_date: string | null
              is_suspended: boolean
              last_active_date: string | null
              multilevel_exam_date: string | null
              onboarding_completed_at: string | null
              public_id: string
              role: string | null
              sat_exam_date: string | null
              streak_days: number
              target_ielts_band: number
              target_multilevel_score: number
              target_score: number | null
              updated_at: string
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
      ensure_my_profile: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_exam: string
          avatar_url: string | null
          bio: string
          country: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          ielts_exam_date: string | null
          is_suspended: boolean
          last_active_date: string | null
          multilevel_exam_date: string | null
          onboarding_completed_at: string | null
          public_id: string
          role: string | null
          sat_exam_date: string | null
          streak_days: number
          target_ielts_band: number
          target_multilevel_score: number
          target_score: number | null
          updated_at: string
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
      get_class_exam_question_keys: {
        Args: { p_class_id: string; p_question_ids: string[] }
        Returns: {
          accepted_answers: string[] | null
          audio_url: string | null
          content_hash: string | null
          correct_answer: string
          created_at: string
          created_by: string | null
          difficulty: string
          evidence_quote: string | null
          exam_type: string
          explanation: string
          id: string
          mistake_trap_type: string | null
          mock_only: boolean
          options_json: Json | null
          order_index: number | null
          part_number: number
          passage_group_id: string | null
          passage_or_transcript: string
          passage_title: string | null
          question_text: string
          question_type: string
          skill: string
          transcript_segments: Json | null
          visual_map_json: Json | null
        }[]
        SetofOptions: {
          from: "*"
          to: "exam_questions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_class_question_keys: {
        Args: { p_class_id: string; p_question_ids: string[] }
        Returns: {
          accepted_answers: string[] | null
          canonical_skill_rank: number | null
          content_hash: string | null
          correct_option: string | null
          created_by: string | null
          difficulty: string
          domain: string
          explanation: string
          id: string
          is_math: boolean
          mistake_trap_type: string | null
          mock_only: boolean
          options_json: NonNullable<Json>
          passage: string | null
          question_format: string
          question_text: string
          section: string
          skill: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "questions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_classroom_leaderboard: { Args: { p_class_id: string }; Returns: Json }
      get_completed_mock_review: {
        Args: { p_attempt_id: string }
        Returns: Json
      }
      get_completed_multi_exam_review: {
        Args: { p_attempt_id: string }
        Returns: Json
      }
      get_contest_rankings: {
        Args: { p_contest_id?: string; p_exam_type?: string; p_limit?: number }
        Returns: Json
      }
      get_global_leaderboards: {
        Args: {
          p_exam_type: string
          p_metric: string
          p_period: string
          p_scope?: string
        }
        Returns: Json
      }
      get_public_profile_summary: {
        Args: { p_username: string }
        Returns: Json
      }
      get_question_of_the_day: { Args: { p_exam_type: string }; Returns: Json }
      get_lesson: { Args: { p_slug: string }; Returns: Json }
      submit_lesson_quiz: { Args: { p_answers: number[]; p_lesson_id: string }; Returns: Json }
      get_mock_catalog_counts: { Args: Record<string, never>; Returns: Json }
      get_student_access_status: { Args: { p_user_id?: string }; Returns: Json }
      get_student_deep_analytics: {
        Args: { p_exam_type: string }
        Returns: Json
      }
      get_tutor_question: {
        Args: { p_kind: string; p_question_id: string }
        Returns: Json
      }
      get_student_weakness_profile: {
        Args: { p_exam_type: string; p_user_id?: string }
        Returns: Json
      }
      get_study_calendar: {
        Args: { p_exam_type?: string; p_month: number; p_year: number }
        Returns: Json
      }
      join_class_by_code: { Args: { p_invite_code: string }; Returns: Json }
      join_live_by_pin: {
        Args: { p_nickname: string; p_pin: string }
        Returns: string
      }
      kick_live_participant: {
        Args: { p_participant_id: string; p_session_id: string }
        Returns: undefined
      }
      leave_class: { Args: { p_class_id: string }; Returns: Json }
      live_results: { Args: { p_session_id: string }; Returns: Json }
      log_security_event: {
        Args: { p_action: string; p_metadata?: Json; p_target_id?: string }
        Returns: undefined
      }
      log_study_heartbeat: {
        Args: { p_exam_type: string; p_seconds: number }
        Returns: Json
      }
      lookup_student_for_class: {
        Args: { p_class_id?: string; p_identifier: string }
        Returns: Json
      }
      record_vocab_quiz_completion: {
        Args: { p_correct_count: number }
        Returns: Json
      }
      record_vocab_review: {
        Args: { p_status: string; p_vocab_id: string }
        Returns: Json
      }
      regenerate_class_invite_code: {
        Args: { p_class_id: string }
        Returns: string
      }
      remove_student_from_class: {
        Args: { p_class_id: string; p_student_id: string }
        Returns: Json
      }
      resume_sat_break: {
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
          progress_json: NonNullable<Json>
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
      save_mock_progress: {
        Args: { p_attempt_id: string; p_progress: Json }
        Returns: undefined
      }
      set_active_exam: { Args: { p_exam: string }; Returns: undefined }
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
      ensure_contest_schedule: { Args: never; Returns: undefined }
      get_contest_result: { Args: { p_contest_id: string }; Returns: Json }
      start_contest_entry: { Args: { p_contest_id: string }; Returns: string }
      submit_contest_entry: {
        Args: {
          p_answers: Json
          p_contest_id: string
          p_time_spent_sec: number
        }
        Returns: Json
      }
      submit_exam_assignment: {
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
      question_bank_facets: {
        Args: { p_hide_mock?: boolean; p_pool?: string }
        Returns: Json
      }
      question_bank_pick: {
        Args: {
          p_count?: number
          p_difficulties?: string[]
          p_domains?: string[]
          p_format?: string
          p_hide_mock?: boolean
          p_pool?: string
          p_search?: string
          p_section?: string
          p_skills?: string[]
          p_status?: string
        }
        Returns: Json
      }
      question_bank_search: {
        Args: {
          p_difficulties?: string[]
          p_domains?: string[]
          p_format?: string
          p_hide_mock?: boolean
          p_page?: number
          p_page_size?: number
          p_pool?: string
          p_search?: string
          p_section?: string
          p_skills?: string[]
          p_status?: string
        }
        Returns: Json
      }
      save_book_progress: {
        Args: {
          p_chapter_id: string
          p_completed: boolean
          p_drill_score?: number
          p_drill_total?: number
        }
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
      submit_qotd_answer: {
        Args: {
          p_answer: string
          p_exam_type: string
          p_question_id: string
          p_slot: string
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
