export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      admins: {
        Row: {
          user_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          created_at?: string
        }
        Update: {
          user_id?: string
          created_at?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          category: string
          created_at: string | null
          customer_id: string
          date_time: string | null
          description: string | null
          duration: string | null
          id: string
          location: string | null
          media_urls: string[] | null
          price: string | null
          status: string | null
          title: string
          updated_at: string | null
          urgency: string | null
        }
        Insert: {
          category: string
          created_at?: string | null
          customer_id: string
          date_time?: string | null
          description?: string | null
          duration?: string | null
          id?: string
          location?: string | null
          media_urls?: string[] | null
          price?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
          urgency?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          customer_id?: string
          date_time?: string | null
          description?: string | null
          duration?: string | null
          id?: string
          location?: string | null
          media_urls?: string[] | null
          price?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
          urgency?: string | null
        }
        Relationships: []
      }
      matches: {
        Row: {
          created_at: string | null
          customer_id: string
          id: string
          job_description: string | null
          job_title: string
          location: string | null
          price: string | null
          status: string | null
          updated_at: string | null
          worker_id: string
        }
        Insert: {
          created_at?: string | null
          customer_id: string
          id?: string
          job_description?: string | null
          job_title: string
          location?: string | null
          price?: string | null
          status?: string | null
          updated_at?: string | null
          worker_id: string
        }
        Update: {
          created_at?: string | null
          customer_id?: string
          id?: string
          job_description?: string | null
          job_title?: string
          location?: string | null
          price?: string | null
          status?: string | null
          updated_at?: string | null
          worker_id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          id: string
          match_id: string
          worker_id: string
          customer_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          match_id: string
          worker_id: string
          customer_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          match_id?: string
          worker_id?: string
          customer_id?: string
          rating?: number
          comment?: string | null
          created_at?: string
        }
        Relationships: []
      }
      worker_profiles: {
        Row: {
          id: string
          headline: string | null
          bio: string | null
          skills: string[]
          service_areas: string[]
          hourly_rate: number | null
          rate_unit: string
          years_experience: number | null
          gallery_urls: string[]
          is_published: boolean
          verification_status: string
          verified_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          headline?: string | null
          bio?: string | null
          skills?: string[]
          service_areas?: string[]
          hourly_rate?: number | null
          rate_unit?: string
          years_experience?: number | null
          gallery_urls?: string[]
          is_published?: boolean
          verification_status?: string
          verified_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          headline?: string | null
          bio?: string | null
          skills?: string[]
          service_areas?: string[]
          hourly_rate?: number | null
          rate_unit?: string
          years_experience?: number | null
          gallery_urls?: string[]
          is_published?: boolean
          verification_status?: string
          verified_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          full_name: string | null
          id: string
          location: string | null
          phone: string | null
          updated_at: string | null
          user_type: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          location?: string | null
          phone?: string | null
          updated_at?: string | null
          user_type: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          location?: string | null
          phone?: string | null
          updated_at?: string | null
          user_type?: string
        }
        Relationships: []
      }
    }
    Views: {
      my_matches: {
        Row: {
          id: string
          customer_id: string
          worker_id: string
          job_title: string
          job_description: string | null
          location: string | null
          price: string | null
          status: string
          created_at: string | null
          updated_at: string | null
          my_role: string
          other_name: string
          other_avatar_url: string | null
          other_phone: string | null
          has_review: boolean
        }
        Relationships: []
      }
      public_reviews: {
        Row: {
          id: string
          worker_id: string
          rating: number
          comment: string | null
          created_at: string
          reviewer_name: string
        }
        Relationships: []
      }
      public_workers: {
        Row: {
          id: string
          full_name: string
          avatar_url: string | null
          location: string | null
          headline: string | null
          bio: string | null
          skills: string[]
          service_areas: string[]
          hourly_rate: number | null
          rate_unit: string
          years_experience: number | null
          gallery_urls: string[]
          is_verified: boolean
          joined_at: string
          avg_rating: number
          review_count: number
          completed_jobs: number
          last_completed_at: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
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

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
