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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string
          cuisineId: number | null
          id: number
          name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cuisineId?: number | null
          id?: number
          name?: string | null
        }
        Update: {
          created_at?: string
          cuisineId?: number | null
          id?: number
          name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "categories_cuisineId_fkey"
            columns: ["cuisineId"]
            isOneToOne: false
            referencedRelation: "cuisines"
            referencedColumns: ["id"]
          },
        ]
      }
      chatbotUsage: {
        Row: {
          created_at: string
          id: number
          requestCount: number
          scopeKey: string
          windowStart: string
          windowType: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          requestCount?: number
          scopeKey: string
          windowStart: string
          windowType: string
        }
        Update: {
          created_at?: string
          id?: number
          requestCount?: number
          scopeKey?: string
          windowStart?: string
          windowType?: string
        }
        Relationships: []
      }
      contactMessages: {
        Row: {
          created_at: string
          email: string
          id: number
          message: string
          name: string
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: number
          message: string
          name: string
          status?: string
          subject: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: number
          message?: string
          name?: string
          status?: string
          subject?: string
        }
        Relationships: []
      }
      cuisines: {
        Row: {
          id: number
          name: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          name?: string | null
        }
        Update: {
          id?: number
          name?: string | null
        }
        Relationships: []
      }
      customerAddresses: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          id: number
          isDefault: boolean
          label: string | null
          latitude: number | null
          longitude: number | null
          userId: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          id?: number
          isDefault?: boolean
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          userId?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          id?: number
          isDefault?: boolean
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          userId?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          address: string | null
          authUserId: string | null
          city: string | null
          comment: string | null
          created_at: string
          email: string | null
          fullName: string
          id: number
          phone: string | null
          rating: number | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          authUserId?: string | null
          city?: string | null
          comment?: string | null
          created_at?: string
          email?: string | null
          fullName: string
          id?: number
          phone?: string | null
          rating?: number | null
        }
        Update: {
          address?: string | null
          authUserId?: string | null
          city?: string | null
          comment?: string | null
          created_at?: string
          email?: string | null
          fullName?: string
          id?: number
          phone?: string | null
          rating?: number | null
        }
        Relationships: []
      }
      menu: {
        Row: {
          categoryId: number | null
          created_at: string
          description: string | null
          dietaryType: string | null
          id: number
          image: string | null
          ingredients: string | null
          isAvailable: boolean | null
          isFeatured: boolean | null
          name: string | null
          price: number | null
        }
        ComputedFields: never
        Insert: {
          categoryId?: number | null
          created_at?: string
          description?: string | null
          dietaryType?: string | null
          id?: number
          image?: string | null
          ingredients?: string | null
          isAvailable?: boolean | null
          isFeatured?: boolean | null
          name?: string | null
          price?: number | null
        }
        Update: {
          categoryId?: number | null
          created_at?: string
          description?: string | null
          dietaryType?: string | null
          id?: number
          image?: string | null
          ingredients?: string | null
          isAvailable?: boolean | null
          isFeatured?: boolean | null
          name?: string | null
          price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "menu_categoryId_fkey"
            columns: ["categoryId"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      menuReviews: {
        Row: {
          comment: string | null
          created_at: string
          id: number
          isVisible: boolean
          menuItemId: number
          orderId: number
          rating: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: number
          isVisible?: boolean
          menuItemId: number
          orderId: number
          rating: number
          updated_at?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: number
          isVisible?: boolean
          menuItemId?: number
          orderId?: number
          rating?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "menuReviews_menuItemId_fkey"
            columns: ["menuItemId"]
            isOneToOne: false
            referencedRelation: "menu"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menuReviews_orderId_fkey"
            columns: ["orderId"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orderItems: {
        Row: {
          created_at: string
          id: number
          menuItemId: number | null
          orderId: number | null
          quantity: number | null
          totalPrice: number | null
          unitPrice: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          menuItemId?: number | null
          orderId?: number | null
          quantity?: number | null
          totalPrice?: number | null
          unitPrice?: number | null
        }
        Update: {
          created_at?: string
          id?: number
          menuItemId?: number | null
          orderId?: number | null
          quantity?: number | null
          totalPrice?: number | null
          unitPrice?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "orderItems_menuItemId_fkey"
            columns: ["menuItemId"]
            isOneToOne: false
            referencedRelation: "menu"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orderItems_orderId_fkey"
            columns: ["orderId"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          customerId: number | null
          customerNotes: string | null
          deliveryAddress: string | null
          deliveryFee: number | null
          deliveryLatitude: number | null
          deliveryLongitude: number | null
          discount: number | null
          id: number
          orderChannel: string | null
          orderNotes: string | null
          orderNumber: string | null
          paymentMethod: string | null
          paymentStatus: string | null
          status: string | null
          subTotal: number | null
          tax: number | null
          totalAmount: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customerId?: number | null
          customerNotes?: string | null
          deliveryAddress?: string | null
          deliveryFee?: number | null
          deliveryLatitude?: number | null
          deliveryLongitude?: number | null
          discount?: number | null
          id?: number
          orderChannel?: string | null
          orderNotes?: string | null
          orderNumber?: string | null
          paymentMethod?: string | null
          paymentStatus?: string | null
          status?: string | null
          subTotal?: number | null
          tax?: number | null
          totalAmount?: number | null
        }
        Update: {
          created_at?: string
          customerId?: number | null
          customerNotes?: string | null
          deliveryAddress?: string | null
          deliveryFee?: number | null
          deliveryLatitude?: number | null
          deliveryLongitude?: number | null
          discount?: number | null
          id?: number
          orderChannel?: string | null
          orderNotes?: string | null
          orderNumber?: string | null
          paymentMethod?: string | null
          paymentStatus?: string | null
          status?: string | null
          subTotal?: number | null
          tax?: number | null
          totalAmount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_customerId_fkey"
            columns: ["customerId"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      reservations: {
        Row: {
          created_at: string
          customerId: number | null
          endTime: string | null
          guestCount: number | null
          id: number
          location: string | null
          occassion: string | null
          reservationDate: string | null
          reservationNumber: string | null
          reservationType: string | null
          startTime: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customerId?: number | null
          endTime?: string | null
          guestCount?: number | null
          id?: number
          location?: string | null
          occassion?: string | null
          reservationDate?: string | null
          reservationNumber?: string | null
          reservationType?: string | null
          startTime?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string
          customerId?: number | null
          endTime?: string | null
          guestCount?: number | null
          id?: number
          location?: string | null
          occassion?: string | null
          reservationDate?: string | null
          reservationNumber?: string | null
          reservationType?: string | null
          startTime?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reservations_customerId_fkey"
            columns: ["customerId"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      reservationTables: {
        Row: {
          id: number
          reservationId: number | null
          tableId: number | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          reservationId?: number | null
          tableId?: number | null
        }
        Update: {
          id?: number
          reservationId?: number | null
          tableId?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "reservationTables_reservationId_fkey"
            columns: ["reservationId"]
            isOneToOne: false
            referencedRelation: "reservations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservationTables_tableId_fkey"
            columns: ["tableId"]
            isOneToOne: false
            referencedRelation: "tables"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          closingTime: string | null
          deliveryFee: number | null
          id: number
          minimumOrderAmount: number | null
          openingTime: string | null
          reservationDuration: number | null
          taxRate: number | null
        }
        ComputedFields: never
        Insert: {
          closingTime?: string | null
          deliveryFee?: number | null
          id?: number
          minimumOrderAmount?: number | null
          openingTime?: string | null
          reservationDuration?: number | null
          taxRate?: number | null
        }
        Update: {
          closingTime?: string | null
          deliveryFee?: number | null
          id?: number
          minimumOrderAmount?: number | null
          openingTime?: string | null
          reservationDuration?: number | null
          taxRate?: number | null
        }
        Relationships: []
      }
      tables: {
        Row: {
          capacity: number | null
          created_at: string
          id: number
          isAvailable: boolean | null
          location: string | null
          tableNumber: number | null
        }
        ComputedFields: never
        Insert: {
          capacity?: number | null
          created_at?: string
          id?: number
          isAvailable?: boolean | null
          location?: string | null
          tableNumber?: number | null
        }
        Update: {
          capacity?: number | null
          created_at?: string
          id?: number
          isAvailable?: boolean | null
          location?: string | null
          tableNumber?: number | null
        }
        Relationships: []
      }
      userRoles: {
        Row: {
          created_at: string
          id: number
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: number
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      consume_chatbot_quota: { Args: { p_windows: Json }; Returns: Json }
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
