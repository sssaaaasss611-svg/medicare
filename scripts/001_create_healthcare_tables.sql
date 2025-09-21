-- Create profiles table for user management
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  date_of_birth date,
  phone text,
  emergency_contact_name text,
  emergency_contact_phone text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create health_records table
create table if not exists public.health_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null,
  provider text,
  date date not null,
  notes text,
  attachments jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create medications table
create table if not exists public.medications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  dosage text not null,
  frequency text not null,
  start_date date not null,
  end_date date,
  instructions text,
  prescriber text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create medication_logs table for tracking adherence
create table if not exists public.medication_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  medication_id uuid not null references public.medications(id) on delete cascade,
  scheduled_time timestamp with time zone not null,
  taken_time timestamp with time zone,
  status text not null check (status in ('taken', 'missed', 'skipped')),
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create health_metrics table for analytics
create table if not exists public.health_metrics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  metric_type text not null,
  value numeric not null,
  unit text,
  recorded_date date not null,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create emergency_contacts table
create table if not exists public.emergency_contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  relationship text not null,
  phone text not null,
  email text,
  is_primary boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create medical_alerts table
create table if not exists public.medical_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  alert_type text not null check (alert_type in ('allergy', 'condition', 'medication', 'other')),
  title text not null,
  description text,
  severity text not null check (severity in ('low', 'medium', 'high', 'critical')),
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.health_records enable row level security;
alter table public.medications enable row level security;
alter table public.medication_logs enable row level security;
alter table public.health_metrics enable row level security;
alter table public.emergency_contacts enable row level security;
alter table public.medical_alerts enable row level security;

-- Create RLS policies for profiles
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);
create policy "profiles_delete_own" on public.profiles for delete using (auth.uid() = id);

-- Create RLS policies for health_records
create policy "health_records_select_own" on public.health_records for select using (auth.uid() = user_id);
create policy "health_records_insert_own" on public.health_records for insert with check (auth.uid() = user_id);
create policy "health_records_update_own" on public.health_records for update using (auth.uid() = user_id);
create policy "health_records_delete_own" on public.health_records for delete using (auth.uid() = user_id);

-- Create RLS policies for medications
create policy "medications_select_own" on public.medications for select using (auth.uid() = user_id);
create policy "medications_insert_own" on public.medications for insert with check (auth.uid() = user_id);
create policy "medications_update_own" on public.medications for update using (auth.uid() = user_id);
create policy "medications_delete_own" on public.medications for delete using (auth.uid() = user_id);

-- Create RLS policies for medication_logs
create policy "medication_logs_select_own" on public.medication_logs for select using (auth.uid() = user_id);
create policy "medication_logs_insert_own" on public.medication_logs for insert with check (auth.uid() = user_id);
create policy "medication_logs_update_own" on public.medication_logs for update using (auth.uid() = user_id);
create policy "medication_logs_delete_own" on public.medication_logs for delete using (auth.uid() = user_id);

-- Create RLS policies for health_metrics
create policy "health_metrics_select_own" on public.health_metrics for select using (auth.uid() = user_id);
create policy "health_metrics_insert_own" on public.health_metrics for insert with check (auth.uid() = user_id);
create policy "health_metrics_update_own" on public.health_metrics for update using (auth.uid() = user_id);
create policy "health_metrics_delete_own" on public.health_metrics for delete using (auth.uid() = user_id);

-- Create RLS policies for emergency_contacts
create policy "emergency_contacts_select_own" on public.emergency_contacts for select using (auth.uid() = user_id);
create policy "emergency_contacts_insert_own" on public.emergency_contacts for insert with check (auth.uid() = user_id);
create policy "emergency_contacts_update_own" on public.emergency_contacts for update using (auth.uid() = user_id);
create policy "emergency_contacts_delete_own" on public.emergency_contacts for delete using (auth.uid() = user_id);

-- Create RLS policies for medical_alerts
create policy "medical_alerts_select_own" on public.medical_alerts for select using (auth.uid() = user_id);
create policy "medical_alerts_insert_own" on public.medical_alerts for insert with check (auth.uid() = user_id);
create policy "medical_alerts_update_own" on public.medical_alerts for update using (auth.uid() = user_id);
create policy "medical_alerts_delete_own" on public.medical_alerts for delete using (auth.uid() = user_id);
