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
      users: {
        Row: {
          id: string
          github_id: number
          username: string
          display_name: string
          avatar_url: string
          bio: string | null
          website_url: string | null
          github_url: string
          created_at: string
        }
        Insert: {
          id?: string
          github_id: number
          username: string
          display_name: string
          avatar_url: string
          bio?: string | null
          website_url?: string | null
          github_url: string
          created_at?: string
        }
        Update: {
          id?: string
          github_id?: number
          username?: string
          display_name?: string
          avatar_url?: string
          bio?: string | null
          website_url?: string | null
          github_url?: string
          created_at?: string
        }
        Relationships: []
      }
      items: {
        Row: {
          id: string
          slug: string
          name: string
          type: string
          description: string
          short_description: string
          repo_url: string
          install_command: string
          author_id: string
          tags: string[]
          created_at: string
          updated_at: string
          vote_count: number
          install_count: number
        }
        Insert: {
          id?: string
          slug: string
          name: string
          type: string
          description: string
          short_description: string
          repo_url: string
          install_command: string
          author_id: string
          tags?: string[]
          created_at?: string
          updated_at?: string
          vote_count?: number
          install_count?: number
        }
        Update: {
          id?: string
          slug?: string
          name?: string
          type?: string
          description?: string
          short_description?: string
          repo_url?: string
          install_command?: string
          author_id?: string
          tags?: string[]
          created_at?: string
          updated_at?: string
          vote_count?: number
          install_count?: number
        }
        Relationships: [
          {
            foreignKeyName: 'items_author_id_fkey'
            columns: ['author_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      votes: {
        Row: {
          id: string
          user_id: string
          item_id: string
          value: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          item_id: string
          value: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          item_id?: string
          value?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'votes_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'votes_item_id_fkey'
            columns: ['item_id']
            isOneToOne: false
            referencedRelation: 'items'
            referencedColumns: ['id']
          },
        ]
      }
      comments: {
        Row: {
          id: string
          item_id: string
          user_id: string
          parent_id: string | null
          body: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          item_id: string
          user_id: string
          parent_id?: string | null
          body: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          item_id?: string
          user_id?: string
          parent_id?: string | null
          body?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'comments_item_id_fkey'
            columns: ['item_id']
            isOneToOne: false
            referencedRelation: 'items'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'comments_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      bundles: {
        Row: {
          id: string
          slug: string
          name: string
          description: string
          author_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          name: string
          description: string
          author_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          name?: string
          description?: string
          author_id?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'bundles_author_id_fkey'
            columns: ['author_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      bundle_items: {
        Row: {
          bundle_id: string
          item_id: string
          added_at: string
        }
        Insert: {
          bundle_id: string
          item_id: string
          added_at?: string
        }
        Update: {
          bundle_id?: string
          item_id?: string
          added_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'bundle_items_bundle_id_fkey'
            columns: ['bundle_id']
            isOneToOne: false
            referencedRelation: 'bundles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'bundle_items_item_id_fkey'
            columns: ['item_id']
            isOneToOne: false
            referencedRelation: 'items'
            referencedColumns: ['id']
          },
        ]
      }
      installs: {
        Row: {
          id: string
          item_id: string
          ip_hash: string | null
          created_at: string
        }
        Insert: {
          id?: string
          item_id: string
          ip_hash?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          item_id?: string
          ip_hash?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'installs_item_id_fkey'
            columns: ['item_id']
            isOneToOne: false
            referencedRelation: 'items'
            referencedColumns: ['id']
          },
        ]
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          ls_customer_id: string
          ls_subscription_id: string
          status: string
          current_period_end: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          ls_customer_id: string
          ls_subscription_id: string
          status?: string
          current_period_end: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          ls_customer_id?: string
          ls_subscription_id?: string
          status?: string
          current_period_end?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'subscriptions_user_id_fkey'
            columns: ['user_id']
            isOneToOne: true
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      promo_codes: {
        Row: {
          id: string
          code: string
          access_type: string
          duration_days: number | null
          max_redemptions: number
          active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          code: string
          access_type: string
          duration_days?: number | null
          max_redemptions: number
          active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          code?: string
          access_type?: string
          duration_days?: number | null
          max_redemptions?: number
          active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      promo_code_redemptions: {
        Row: {
          id: string
          promo_code_id: string
          user_id: string
          redeemed_code: string
          access_type: string
          current_period_end: string | null
          redeemed_at: string
          created_at: string
        }
        Insert: {
          id?: string
          promo_code_id: string
          user_id: string
          redeemed_code: string
          access_type: string
          current_period_end?: string | null
          redeemed_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          promo_code_id?: string
          user_id?: string
          redeemed_code?: string
          access_type?: string
          current_period_end?: string | null
          redeemed_at?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'promo_code_redemptions_promo_code_id_fkey'
            columns: ['promo_code_id']
            isOneToOne: false
            referencedRelation: 'promo_codes'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'promo_code_redemptions_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      usage_events: {
        Row: {
          id: string
          user_id: string
          action: string
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          action: string
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          action?: string
          metadata?: Json
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'usage_events_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      redeem_promo_code: {
        Args: {
          p_user_id: string
          p_code: string
        }
        Returns: {
          redemption_id: string
          code: string
          access_type: string
          current_period_end: string | null
          redeemed_at: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}
