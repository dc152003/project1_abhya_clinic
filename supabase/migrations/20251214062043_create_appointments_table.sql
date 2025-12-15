/*
  # Create Appointments Table for Abhya Clinic

  ## Overview
  This migration creates the appointments table to store patient appointment requests
  from the Abhya Clinic website.

  ## New Tables
  - `appointments`
    - `id` (uuid, primary key) - Unique identifier for each appointment
    - `name` (text) - Patient's full name
    - `email` (text) - Patient's email address
    - `phone` (text) - Patient's contact phone number
    - `service` (text) - Type of service requested
    - `preferred_date` (date) - Patient's preferred appointment date
    - `preferred_time` (text) - Patient's preferred appointment time
    - `additional_notes` (text, optional) - Any additional information from patient
    - `status` (text) - Appointment status (pending, confirmed, completed, cancelled)
    - `created_at` (timestamptz) - When the appointment was requested

  ## Security
  - Enable RLS on `appointments` table
  - Allow anonymous users to INSERT appointment requests (public form)
  - Restrict SELECT/UPDATE/DELETE to authenticated users only (for clinic staff)

  ## Notes
  - This is a public-facing form, so INSERT is allowed for anonymous users
  - Only clinic staff (authenticated users) can view and manage appointments
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  additional_notes text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit appointment requests"
  ON appointments
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all appointments"
  ON appointments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update appointments"
  ON appointments
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete appointments"
  ON appointments
  FOR DELETE
  TO authenticated
  USING (true);