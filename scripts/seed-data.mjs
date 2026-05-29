import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const doctors = [
  {
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    gender: 'female',
    bio: 'Specialist in cardiovascular diseases with over 15 years of experience in interventional cardiology.',
    experience_years: 15,
    consultation_fee: 150,
    image_url: '/images/doctors/doc1.jpg',
    rating: 4.9,
    availability_json: {
      monday: ['09:00 AM', '10:00 AM', '11:00 AM'],
      wednesday: ['02:00 PM', '03:00 PM', '04:00 PM'],
      friday: ['09:00 AM', '10:00 AM']
    }
  },
  {
    name: 'Dr. Michael Chen',
    specialty: 'Neurologist',
    gender: 'male',
    bio: 'Expert in neurological disorders, specializing in migraine management and sleep medicine.',
    experience_years: 12,
    consultation_fee: 180,
    image_url: '/images/doctors/doc4.jpg',
    rating: 4.8,
    availability_json: {
      tuesday: ['10:00 AM', '11:00 AM', '12:00 PM'],
      thursday: ['01:00 PM', '02:00 PM', '03:00 PM']
    }
  },
  {
    name: 'Dr. Emily Rodriguez',
    specialty: 'Dermatologist',
    gender: 'female',
    bio: 'Board-certified dermatologist focusing on medical and cosmetic skin treatments.',
    experience_years: 8,
    consultation_fee: 120,
    image_url: '/images/doctors/doctor 3.jpg',
    rating: 4.7,
    availability_json: {
      monday: ['01:00 PM', '02:00 PM', '03:00 PM'],
      thursday: ['09:00 AM', '10:00 AM', '11:00 AM']
    }
  },
  {
    name: 'Dr. James Wilson',
    specialty: 'Pediatrician',
    gender: 'male',
    bio: 'Compassionate pediatrician dedicated to providing comprehensive care for children from birth through adolescence.',
    experience_years: 20,
    consultation_fee: 100,
    image_url: '/images/doctors/doctor 5.jpg',
    rating: 5.0,
    availability_json: {
      monday: ['08:00 AM', '09:00 AM', '10:00 AM'],
      tuesday: ['08:00 AM', '09:00 AM', '10:00 AM'],
      wednesday: ['08:00 AM', '09:00 AM', '10:00 AM'],
      thursday: ['08:00 AM', '09:00 AM', '10:00 AM'],
      friday: ['08:00 AM', '09:00 AM', '10:00 AM']
    }
  },
  {
    name: 'Dr. Lisa Wang',
    specialty: 'Gynecologist',
    gender: 'female',
    bio: 'Experienced in women health, prenatal care, and reproductive endocrinology.',
    experience_years: 10,
    consultation_fee: 140,
    image_url: 'https://images.unsplash.com/photo-1559839734-2b71f1536780?auto=format&fit=crop&q=80&w=400',
    rating: 4.9,
    availability_json: {
      wednesday: ['09:00 AM', '10:00 AM', '11:00 AM'],
      friday: ['01:00 PM', '02:00 PM', '03:00 PM']
    }
  },
  {
    name: 'Dr. David Smith',
    specialty: 'Orthopedic Surgeon',
    gender: 'male',
    bio: 'Specializing in sports medicine and joint replacement surgery.',
    experience_years: 18,
    consultation_fee: 200,
    image_url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    rating: 4.8,
    availability_json: {
      monday: ['10:00 AM', '11:00 AM'],
      tuesday: ['02:00 PM', '03:00 PM'],
      friday: ['10:00 AM', '11:00 AM']
    }
  }
];

const profiles = [
  { id: 'user_patient_1', first_name: 'John', last_name: 'Doe', phone: '+1234567890', role: 'patient' },
  { id: 'user_patient_2', first_name: 'Jane', last_name: 'Smith', phone: '+1987654321', role: 'patient' }
];

async function seed() {
  console.log('Clearing existing data...');
  await supabase.from('appointments').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('doctors').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('profiles').delete().in('id', ['user_patient_1', 'user_patient_2']);
  
  console.log('Seeding doctors...');
  const { data: seededDoctors, error: docError } = await supabase
    .from('doctors')
    .insert(doctors)
    .select();

  if (docError) {
    console.error('Error seeding doctors:', docError);
    return;
  }
  console.log(`Successfully seeded ${seededDoctors.length} doctors`);

  console.log('Seeding profiles...');
  const { data: seededProfiles, error: profError } = await supabase
    .from('profiles')
    .insert(profiles)
    .select();

  if (profError) {
    console.error('Error seeding profiles:', profError);
  } else {
    console.log(`Successfully seeded ${seededProfiles.length} profiles`);
  }

  if (seededDoctors.length > 0 && seededProfiles.length > 0) {
    console.log('Seeding appointments...');
    const appointments = [
      {
        patient_id: 'user_patient_1',
        doctor_id: seededDoctors[0].id,
        appointment_date: new Date(Date.now() + 86400000).toISOString(),
        reason: 'Regular heart checkup',
        status: 'confirmed'
      },
      {
        patient_id: 'user_patient_2',
        doctor_id: seededDoctors[1].id,
        appointment_date: new Date(Date.now() + 172800000).toISOString(),
        reason: 'Migraine follow-up',
        status: 'pending'
      }
    ];

    const { data: seededApps, error: appError } = await supabase
      .from('appointments')
      .insert(appointments)
      .select();

    if (appError) {
      console.error('Error seeding appointments:', appError);
    } else {
      console.log(`Successfully seeded ${seededApps.length} appointments`);
    }
  }
}

seed();
