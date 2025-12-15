export type Database = {
  public: {
    Tables: {
      appointments: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string;
          service: string;
          preferred_date: string;
          preferred_time: string;
          additional_notes: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone: string;
          service: string;
          preferred_date: string;
          preferred_time: string;
          additional_notes?: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string;
          service?: string;
          preferred_date?: string;
          preferred_time?: string;
          additional_notes?: string;
          status?: string;
          created_at?: string;
        };
      };
    };
  };
};

export type Appointment = Database['public']['Tables']['appointments']['Row'];
export type AppointmentInsert = Database['public']['Tables']['appointments']['Insert'];
