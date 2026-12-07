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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      assessment_text_overrides: {
        Row: {
          assessment_version: string
          created_at: string
          id: string
          item_key: string
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assessment_version: string
          created_at?: string
          id?: string
          item_key: string
          text: string
          updated_at?: string
        }
        Update: {
          assessment_version?: string
          created_at?: string
          id?: string
          item_key?: string
          text?: string
          updated_at?: string
        }
        Relationships: []
      }
      decision_point_offers: {
        Row: {
          assessment_version: string
          created_at: string
          offer_price: number
          primary_focus: string
          token: string
        }
        ComputedFields: never
        Insert: {
          assessment_version: string
          created_at?: string
          offer_price?: number
          primary_focus: string
          token?: string
        }
        Update: {
          assessment_version?: string
          created_at?: string
          offer_price?: number
          primary_focus?: string
          token?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          created_at: string
          email: string
          entry_type: string
          first_name: string
          hq_escalation_task_id: string | null
          hq_forwarded: boolean
          hq_forwarded_at: string | null
          hq_inflight_until: string | null
          hq_response: Json | null
          hq_retry_count: number
          hq_task_id: string | null
          id: string
          message: string
          rating: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          entry_type?: string
          first_name: string
          hq_escalation_task_id?: string | null
          hq_forwarded?: boolean
          hq_forwarded_at?: string | null
          hq_inflight_until?: string | null
          hq_response?: Json | null
          hq_retry_count?: number
          hq_task_id?: string | null
          id?: string
          message: string
          rating?: number | null
        }
        Update: {
          created_at?: string
          email?: string
          entry_type?: string
          first_name?: string
          hq_escalation_task_id?: string | null
          hq_forwarded?: boolean
          hq_forwarded_at?: string | null
          hq_inflight_until?: string | null
          hq_response?: Json | null
          hq_retry_count?: number
          hq_task_id?: string | null
          id?: string
          message?: string
          rating?: number | null
        }
        Relationships: []
      }
      handoff_sessions: {
        Row: {
          assessment_version: string | null
          consumed_at: string | null
          created_at: string
          email: string
          expires_at: string
          first_name: string
          id: string
          primary_stage: string
          primary_stage_name: string | null
          primary_stage_url: string | null
          secondary_stage: string | null
          secondary_stage_name: string | null
          secondary_stage_url: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_version?: string | null
          consumed_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          first_name: string
          id?: string
          primary_stage: string
          primary_stage_name?: string | null
          primary_stage_url?: string | null
          secondary_stage?: string | null
          secondary_stage_name?: string | null
          secondary_stage_url?: string | null
          source?: string | null
        }
        Update: {
          assessment_version?: string | null
          consumed_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          first_name?: string
          id?: string
          primary_stage?: string
          primary_stage_name?: string | null
          primary_stage_url?: string | null
          secondary_stage?: string | null
          secondary_stage_name?: string | null
          secondary_stage_url?: string | null
          source?: string | null
        }
        Relationships: []
      }
      link_clicks: {
        Row: {
          assessment_version: string | null
          created_at: string
          email: string | null
          first_name: string | null
          handoff_session_id: string | null
          hub_consent: boolean | null
          id: string
          link_name: string
          link_url: string | null
          primary_stage: string | null
          secondary_stage: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_version?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          handoff_session_id?: string | null
          hub_consent?: boolean | null
          id?: string
          link_name: string
          link_url?: string | null
          primary_stage?: string | null
          secondary_stage?: string | null
          source?: string | null
        }
        Update: {
          assessment_version?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          handoff_session_id?: string | null
          hub_consent?: boolean | null
          id?: string
          link_name?: string
          link_url?: string | null
          primary_stage?: string | null
          secondary_stage?: string | null
          source?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      quiz_questions: {
        Row: {
          created_at: string
          id: string
          options: NonNullable<Json>
          question_index: number
          question_text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          options?: NonNullable<Json>
          question_index: number
          question_text: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          options?: NonNullable<Json>
          question_index?: number
          question_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      quiz_submissions: {
        Row: {
          answers: Json | null
          assessment_version: string | null
          created_at: string
          crm_forwarding_status: string | null
          email: string
          first_name: string
          id: string
          marketing_consent: boolean | null
          marketing_consent_at: string | null
          marketing_consent_source: string | null
          marketing_consent_version: string | null
          primary_stage: string
          primary_stage_url: string | null
          result: Json | null
          retry_count: number
          secondary_stage: string | null
          secondary_stage_url: string | null
          source: string | null
          webhook_inflight_until: string | null
          webhook_sent: boolean
          webhook_sent_at: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          assessment_version?: string | null
          created_at?: string
          crm_forwarding_status?: string | null
          email: string
          first_name: string
          id?: string
          marketing_consent?: boolean | null
          marketing_consent_at?: string | null
          marketing_consent_source?: string | null
          marketing_consent_version?: string | null
          primary_stage: string
          primary_stage_url?: string | null
          result?: Json | null
          retry_count?: number
          secondary_stage?: string | null
          secondary_stage_url?: string | null
          source?: string | null
          webhook_inflight_until?: string | null
          webhook_sent?: boolean
          webhook_sent_at?: string | null
        }
        Update: {
          answers?: Json | null
          assessment_version?: string | null
          created_at?: string
          crm_forwarding_status?: string | null
          email?: string
          first_name?: string
          id?: string
          marketing_consent?: boolean | null
          marketing_consent_at?: string | null
          marketing_consent_source?: string | null
          marketing_consent_version?: string | null
          primary_stage?: string
          primary_stage_url?: string | null
          result?: Json | null
          retry_count?: number
          secondary_stage?: string | null
          secondary_stage_url?: string | null
          source?: string | null
          webhook_inflight_until?: string | null
          webhook_sent?: boolean
          webhook_sent_at?: string | null
        }
        Relationships: []
      }
      stage_links: {
        Row: {
          created_at: string
          id: string
          link_url: string
          stage_code: string
          stage_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link_url: string
          stage_code: string
          stage_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          link_url?: string
          stage_code?: string
          stage_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_quiz_submission_for_retry: {
        Args: {
          _exclude?: string[]
          _lock_seconds?: number
          _max_attempts?: number
          _older_than_minutes?: number
        }
        Returns: {
          answers: Json | null
          assessment_version: string | null
          created_at: string
          crm_forwarding_status: string | null
          email: string
          first_name: string
          id: string
          marketing_consent: boolean | null
          marketing_consent_at: string | null
          marketing_consent_source: string | null
          marketing_consent_version: string | null
          primary_stage: string
          primary_stage_url: string | null
          result: Json | null
          retry_count: number
          secondary_stage: string | null
          secondary_stage_url: string | null
          source: string | null
          webhook_inflight_until: string | null
          webhook_sent: boolean
          webhook_sent_at: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "quiz_submissions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      consume_handoff_session: {
        Args: { _session_id: string }
        Returns: boolean
      }
      create_handoff_session: {
        Args: {
          _assessment_version?: string
          _email: string
          _first_name: string
          _primary_stage: string
          _primary_stage_name?: string
          _primary_stage_url?: string
          _secondary_stage?: string
          _secondary_stage_name?: string
          _secondary_stage_url?: string
        }
        Returns: string
      }
      finish_quiz_submission_retry: {
        Args: { _delivered: boolean; _id: string }
        Returns: undefined
      }
      get_decision_point_offer: { Args: { _token: string }; Returns: Json }
      get_handoff_session: {
        Args: { _session_id: string }
        Returns: {
          consumed_at: string
          created_at: string
          email: string
          expires_at: string
          first_name: string
          id: string
          primary_stage: string
          primary_stage_name: string
          primary_stage_url: string
          secondary_stage: string
          secondary_stage_name: string
          secondary_stage_url: string
          source: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
