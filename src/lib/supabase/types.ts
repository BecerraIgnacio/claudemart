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
      }
      installs: {
        Row: {
          id: string
          item_id: string
          created_at: string
        }
        Insert: {
          id?: string
          item_id: string
          created_at?: string
        }
        Update: {
          id?: string
          item_id?: string
          created_at?: string
        }
      }
    }
  }
}
