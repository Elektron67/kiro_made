export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.2" };
  public: {
    Tables: {
      entries: {
        Row: {
          caption: string;
          created_at: string;
          id: string;
          image_url: string;
          section: Database["public"]["Enums"]["entry_section"];
          updated_at: string;
          user_id: string;
        };
        Insert: {
          caption: string;
          created_at?: string;
          id?: string;
          image_url: string;
          section: Database["public"]["Enums"]["entry_section"];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          caption?: string;
          created_at?: string;
          id?: string;
          image_url?: string;
          section?: Database["public"]["Enums"]["entry_section"];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [{
          foreignKeyName: "entries_user_id_fkey";
          columns: ["user_id"];
          isOneToOne: false;
          referencedRelation: "profiles";
          referencedColumns: ["user_id"];
        }];
      };
      profiles: {
        Row: { created_at: string; email: string; role: Database["public"]["Enums"]["app_role"]; user_id: string };
        Insert: { created_at?: string; email: string; role?: Database["public"]["Enums"]["app_role"]; user_id: string };
        Update: { created_at?: string; email?: string; role?: Database["public"]["Enums"]["app_role"]; user_id?: string };
        Relationships: [];
      };
      site_settings: {
        Row: { owner_name: string; tagline: string; updated_at: string; user_id: string };
        Insert: { owner_name?: string; tagline?: string; updated_at?: string; user_id: string };
        Update: { owner_name?: string; tagline?: string; updated_at?: string; user_id?: string };
        Relationships: [{
          foreignKeyName: "site_settings_user_id_fkey";
          columns: ["user_id"];
          isOneToOne: true;
          referencedRelation: "profiles";
          referencedColumns: ["user_id"];
        }];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { app_role: "admin" | "user"; entry_section: "project" | "event" | "certification" };
    CompositeTypes: { [_ in never]: never };
  };
};

export type Entry = Database["public"]["Tables"]["entries"]["Row"];
export type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];
export type EntrySection = Database["public"]["Enums"]["entry_section"];
