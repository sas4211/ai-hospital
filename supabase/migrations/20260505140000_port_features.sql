-- Expand doctors table
ALTER TABLE doctors 
ADD COLUMN IF NOT EXISTS experience_years INT DEFAULT 0,
ADD COLUMN IF NOT EXISTS consultation_fee DECIMAL(10, 2) DEFAULT 0.00,
ADD COLUMN IF NOT EXISTS availability_json JSONB DEFAULT '[]',
ADD COLUMN IF NOT EXISTS image_url TEXT,
ADD COLUMN IF NOT EXISTS rating DECIMAL(2, 1) DEFAULT 0.0;

-- Create prescriptions table
CREATE TABLE IF NOT EXISTS prescriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  patient_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  symptoms TEXT,
  diagnosis TEXT,
  medications JSONB DEFAULT '[]', -- List of {name, dosage, duration}
  advice TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create invoices table
CREATE TABLE IF NOT EXISTS invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  patient_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'unpaid' CHECK (status IN ('unpaid', 'paid', 'cancelled')),
  payment_method TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  patient_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE prescriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Policies for prescriptions
CREATE POLICY "Patients can view their own prescriptions" 
ON prescriptions FOR SELECT USING (auth.uid()::text = patient_id);

CREATE POLICY "Doctors can manage prescriptions" 
ON prescriptions FOR ALL USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = auth.uid()::text AND profiles.role IN ('doctor', 'admin')
  )
);

-- Policies for invoices
CREATE POLICY "Patients can view their own invoices" 
ON invoices FOR SELECT USING (auth.uid()::text = patient_id);

CREATE POLICY "Admins and Doctors can view invoices" 
ON invoices FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = auth.uid()::text AND profiles.role IN ('doctor', 'admin')
  )
);

-- Policies for reviews
CREATE POLICY "Anyone can view reviews" 
ON reviews FOR SELECT USING (true);

CREATE POLICY "Patients can create reviews" 
ON reviews FOR INSERT WITH CHECK (auth.uid()::text = patient_id);
