-- Location: supabase/migrations/20250821073645_pg_finder_portal_complete.sql
-- Schema Analysis: FRESH_PROJECT - No existing tables
-- Integration Type: NEW_MODULE - Complete PG finder portal system
-- Dependencies: None (fresh schema)

-- 1. Custom Types and Enums (with public schema qualification)
CREATE TYPE public.user_role AS ENUM ('student', 'pg_owner', 'admin');
CREATE TYPE public.property_type AS ENUM ('male', 'female', 'co_ed');
CREATE TYPE public.booking_status AS ENUM ('pending', 'confirmed', 'visited', 'cancelled');
CREATE TYPE public.enquiry_status AS ENUM ('new', 'responded', 'closed');

-- 2. Core Tables (no foreign keys initially)
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    role public.user_role DEFAULT 'student'::public.user_role,
    university TEXT,
    department TEXT,
    preferred_location TEXT,
    budget_min INTEGER,
    budget_max INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.pg_properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    property_type public.property_type NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pincode TEXT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    rent_per_month INTEGER NOT NULL,
    security_deposit INTEGER NOT NULL,
    total_beds INTEGER NOT NULL,
    available_beds INTEGER NOT NULL,
    nearby_university TEXT,
    distance_from_university TEXT,
    is_verified BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.property_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES public.pg_properties(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    is_primary BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    icon_name TEXT,
    category TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.property_amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES public.pg_properties(id) ON DELETE CASCADE,
    amenity_id UUID REFERENCES public.amenities(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(property_id, amenity_id)
);

CREATE TABLE public.favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    property_id UUID REFERENCES public.pg_properties(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, property_id)
);

CREATE TABLE public.enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES public.pg_properties(id) ON DELETE CASCADE,
    student_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    owner_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    message TEXT,
    phone TEXT,
    preferred_visit_date DATE,
    preferred_visit_time TIME,
    status public.enquiry_status DEFAULT 'new'::public.enquiry_status,
    owner_response TEXT,
    responded_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES public.pg_properties(id) ON DELETE CASCADE,
    student_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    owner_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE SET NULL,
    visit_date DATE,
    visit_time TIME,
    status public.booking_status DEFAULT 'pending'::public.booking_status,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES public.pg_properties(id) ON DELETE CASCADE,
    student_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(property_id, student_id)
);

CREATE TABLE public.search_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    search_query TEXT NOT NULL,
    filters JSONB,
    results_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Essential Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_pg_properties_owner_id ON public.pg_properties(owner_id);
CREATE INDEX idx_pg_properties_city ON public.pg_properties(city);
CREATE INDEX idx_pg_properties_property_type ON public.pg_properties(property_type);
CREATE INDEX idx_pg_properties_rent ON public.pg_properties(rent_per_month);
CREATE INDEX idx_pg_properties_location ON public.pg_properties(latitude, longitude);
CREATE INDEX idx_property_images_property_id ON public.property_images(property_id);
CREATE INDEX idx_property_amenities_property_id ON public.property_amenities(property_id);
CREATE INDEX idx_property_amenities_amenity_id ON public.property_amenities(amenity_id);
CREATE INDEX idx_favorites_user_id ON public.favorites(user_id);
CREATE INDEX idx_favorites_property_id ON public.favorites(property_id);
CREATE INDEX idx_enquiries_property_id ON public.enquiries(property_id);
CREATE INDEX idx_enquiries_student_id ON public.enquiries(student_id);
CREATE INDEX idx_enquiries_owner_id ON public.enquiries(owner_id);
CREATE INDEX idx_enquiries_status ON public.enquiries(status);
CREATE INDEX idx_bookings_property_id ON public.bookings(property_id);
CREATE INDEX idx_bookings_student_id ON public.bookings(student_id);
CREATE INDEX idx_bookings_status ON public.bookings(status);
CREATE INDEX idx_reviews_property_id ON public.reviews(property_id);
CREATE INDEX idx_search_history_user_id ON public.search_history(user_id);

-- 4. Storage Buckets for PG Images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
    ('pg-images', 'pg-images', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/jpg']),
    ('profile-images', 'profile-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/jpg']);

-- 5. Functions (must be before RLS policies that reference them)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, full_name, role)
    VALUES (
        NEW.id, 
        NEW.email, 
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'role', 'student')::public.user_role
    );
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_property_rating()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
    -- This function would update property average rating
    -- Implementation depends on specific rating calculation logic
    RETURN COALESCE(NEW, OLD);
END;
$$;

CREATE OR REPLACE FUNCTION public.update_available_beds()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
    -- This function would update available bed count based on bookings
    -- Implementation depends on booking confirmation logic
    RETURN COALESCE(NEW, OLD);
END;
$$;

-- 6. Enable RLS on all tables
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pg_properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_history ENABLE ROW LEVEL SECURITY;

-- 7. RLS Policies using Pattern 1 and 2 (simple, direct column comparisons)

-- Pattern 1: Core User Tables - Simple only, no functions
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Pattern 2: Simple User Ownership for properties
CREATE POLICY "owners_manage_own_properties"
ON public.pg_properties
FOR ALL
TO authenticated
USING (owner_id = auth.uid())
WITH CHECK (owner_id = auth.uid());

-- Pattern 4: Public Read, Private Write for properties (students can view all)
CREATE POLICY "public_can_read_properties"
ON public.pg_properties
FOR SELECT
TO public
USING (is_active = true);

-- Pattern 2: Simple ownership for property images
CREATE POLICY "property_owners_manage_images"
ON public.property_images
FOR ALL
TO authenticated
USING (
    property_id IN (
        SELECT id FROM public.pg_properties WHERE owner_id = auth.uid()
    )
)
WITH CHECK (
    property_id IN (
        SELECT id FROM public.pg_properties WHERE owner_id = auth.uid()
    )
);

-- Pattern 4: Public read for property images
CREATE POLICY "public_can_read_property_images"
ON public.property_images
FOR SELECT
TO public
USING (true);

-- Pattern 4: Public read for amenities
CREATE POLICY "public_can_read_amenities"
ON public.amenities
FOR SELECT
TO public
USING (true);

-- Admin can manage amenities
CREATE POLICY "admins_manage_amenities"
ON public.amenities
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.user_profiles up
        WHERE up.id = auth.uid() AND up.role = 'admin'
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.user_profiles up
        WHERE up.id = auth.uid() AND up.role = 'admin'
    )
);

-- Pattern 4: Public read for property amenities
CREATE POLICY "public_can_read_property_amenities"
ON public.property_amenities
FOR SELECT
TO public
USING (true);

-- Property owners can manage their property amenities
CREATE POLICY "property_owners_manage_amenities"
ON public.property_amenities
FOR ALL
TO authenticated
USING (
    property_id IN (
        SELECT id FROM public.pg_properties WHERE owner_id = auth.uid()
    )
)
WITH CHECK (
    property_id IN (
        SELECT id FROM public.pg_properties WHERE owner_id = auth.uid()
    )
);

-- Pattern 2: Simple ownership for favorites
CREATE POLICY "users_manage_own_favorites"
ON public.favorites
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Pattern 2: Simple ownership for enquiries (students)
CREATE POLICY "students_manage_own_enquiries"
ON public.enquiries
FOR ALL
TO authenticated
USING (student_id = auth.uid())
WITH CHECK (student_id = auth.uid());

-- Property owners can view and respond to enquiries
CREATE POLICY "owners_manage_property_enquiries"
ON public.enquiries
FOR ALL
TO authenticated
USING (owner_id = auth.uid())
WITH CHECK (owner_id = auth.uid());

-- Pattern 2: Simple ownership for bookings (students)
CREATE POLICY "students_manage_own_bookings"
ON public.bookings
FOR ALL
TO authenticated
USING (student_id = auth.uid())
WITH CHECK (student_id = auth.uid());

-- Property owners can manage bookings
CREATE POLICY "owners_manage_property_bookings"
ON public.bookings
FOR ALL
TO authenticated
USING (owner_id = auth.uid())
WITH CHECK (owner_id = auth.uid());

-- Pattern 2: Simple ownership for reviews
CREATE POLICY "students_manage_own_reviews"
ON public.reviews
FOR ALL
TO authenticated
USING (student_id = auth.uid())
WITH CHECK (student_id = auth.uid());

-- Pattern 4: Public read for reviews
CREATE POLICY "public_can_read_reviews"
ON public.reviews
FOR SELECT
TO public
USING (true);

-- Pattern 2: Simple ownership for search history
CREATE POLICY "users_manage_own_search_history"
ON public.search_history
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- 8. Storage RLS Policies

-- PG Images - Public bucket, owners can manage their property images
CREATE POLICY "public_can_view_pg_images"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'pg-images');

CREATE POLICY "property_owners_upload_pg_images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'pg-images');

CREATE POLICY "property_owners_manage_pg_images"
ON storage.objects
FOR UPDATE, DELETE
TO authenticated
USING (bucket_id = 'pg-images' AND owner = auth.uid())
WITH CHECK (bucket_id = 'pg-images' AND owner = auth.uid());

-- Profile Images - Public bucket, users manage their own
CREATE POLICY "public_can_view_profile_images"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'profile-images');

CREATE POLICY "users_upload_profile_images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'profile-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "users_manage_profile_images"
ON storage.objects
FOR UPDATE, DELETE
TO authenticated
USING (bucket_id = 'profile-images' AND owner = auth.uid())
WITH CHECK (bucket_id = 'profile-images' AND owner = auth.uid());

-- 9. Triggers
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER on_review_change
    AFTER INSERT OR UPDATE OR DELETE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION public.update_property_rating();

CREATE TRIGGER on_booking_change
    AFTER INSERT OR UPDATE OR DELETE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION public.update_available_beds();

-- 10. Mock Data Generation
DO $$
DECLARE
    student1_id UUID := gen_random_uuid();
    student2_id UUID := gen_random_uuid();
    owner1_id UUID := gen_random_uuid();
    owner2_id UUID := gen_random_uuid();
    property1_id UUID := gen_random_uuid();
    property2_id UUID := gen_random_uuid();
    property3_id UUID := gen_random_uuid();
    amenity1_id UUID := gen_random_uuid();
    amenity2_id UUID := gen_random_uuid();
    amenity3_id UUID := gen_random_uuid();
    amenity4_id UUID := gen_random_uuid();
    amenity5_id UUID := gen_random_uuid();
    enquiry1_id UUID := gen_random_uuid();
    enquiry2_id UUID := gen_random_uuid();
BEGIN
    -- Create auth users with complete required fields
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (student1_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'student1@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Rahul Sharma", "role": "student"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (student2_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'student2@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Priya Patel", "role": "student"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (owner1_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'owner1@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Amit Singh", "role": "pg_owner"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (owner2_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'owner2@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Sunita Verma", "role": "pg_owner"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Insert amenities
    INSERT INTO public.amenities (id, name, icon_name, category) VALUES
        (amenity1_id, 'WiFi', 'Wifi', 'connectivity'),
        (amenity2_id, 'AC', 'Snowflake', 'comfort'),
        (amenity3_id, 'Furnished', 'Sofa', 'furniture'),
        (amenity4_id, 'Food', 'UtensilsCrossed', 'meals'),
        (amenity5_id, 'Parking', 'Car', 'transport');

    -- Insert PG properties
    INSERT INTO public.pg_properties (
        id, owner_id, name, description, property_type, address, city, state, pincode,
        latitude, longitude, rent_per_month, security_deposit, total_beds, available_beds,
        nearby_university, distance_from_university, is_verified, is_active
    ) VALUES
        (property1_id, owner1_id, 'Green Valley PG', 'Comfortable accommodation for students near major universities',
         'co_ed'::public.property_type, '123 MG Road, Koramangala', 'Bangalore', 'Karnataka', '560034',
         12.9352, 77.6245, 12500, 10000, 20, 5, 'IISc Bangalore', '1.2 km', true, true),
        (property2_id, owner1_id, 'Sunrise Residency', 'Modern PG with all amenities for working professionals',
         'male'::public.property_type, '456 HSR Layout, Sector 2', 'Bangalore', 'Karnataka', '560102',
         12.9116, 77.6473, 9800, 8000, 15, 3, 'IISc Bangalore', '2.1 km', true, true),
        (property3_id, owner2_id, 'Elite Student Housing', 'Premium accommodation with AC and food facilities',
         'female'::public.property_type, '789 Indiranagar, 100 Feet Road', 'Bangalore', 'Karnataka', '560038',
         12.9784, 77.6408, 15000, 12000, 12, 2, 'IISc Bangalore', '0.8 km', true, true);

    -- Insert property amenities
    INSERT INTO public.property_amenities (property_id, amenity_id) VALUES
        (property1_id, amenity1_id), (property1_id, amenity2_id), (property1_id, amenity3_id), (property1_id, amenity4_id),
        (property2_id, amenity1_id), (property2_id, amenity3_id), (property2_id, amenity5_id),
        (property3_id, amenity1_id), (property3_id, amenity2_id), (property3_id, amenity3_id), (property3_id, amenity4_id), (property3_id, amenity5_id);

    -- Insert property images
    INSERT INTO public.property_images (property_id, image_url, alt_text, is_primary, display_order) VALUES
        (property1_id, 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400', 'Green Valley PG - Main Building', true, 1),
        (property1_id, 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400', 'Green Valley PG - Room Interior', false, 2),
        (property2_id, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400', 'Sunrise Residency - Exterior', true, 1),
        (property3_id, 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400', 'Elite Student Housing - Premium Room', true, 1),
        (property3_id, 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400', 'Elite Student Housing - Common Area', false, 2);

    -- Insert favorites
    INSERT INTO public.favorites (user_id, property_id) VALUES
        (student1_id, property1_id),
        (student1_id, property3_id),
        (student2_id, property2_id);

    -- Insert enquiries
    INSERT INTO public.enquiries (id, property_id, student_id, owner_id, message, phone, preferred_visit_date, preferred_visit_time, status) VALUES
        (enquiry1_id, property1_id, student1_id, owner1_id, 'I am interested in this property. Can we schedule a visit?', '+91-9876543210', '2025-01-25', '14:00', 'new'::public.enquiry_status),
        (enquiry2_id, property3_id, student2_id, owner2_id, 'Looking for a room from next month. Is it available?', '+91-9876543211', '2025-01-26', '16:00', 'responded'::public.enquiry_status);

    -- Insert bookings
    INSERT INTO public.bookings (property_id, student_id, owner_id, enquiry_id, visit_date, visit_time, status, notes) VALUES
        (property1_id, student1_id, owner1_id, enquiry1_id, '2025-01-25', '14:00', 'confirmed'::public.booking_status, 'Student confirmed for property visit'),
        (property3_id, student2_id, owner2_id, enquiry2_id, '2025-01-26', '16:00', 'pending'::public.booking_status, 'Waiting for owner confirmation');

    -- Insert reviews
    INSERT INTO public.reviews (property_id, student_id, rating, comment, is_verified) VALUES
        (property1_id, student2_id, 4, 'Good location and facilities. Owner is very cooperative.', true),
        (property2_id, student1_id, 5, 'Excellent property with all modern amenities. Highly recommended!', true),
        (property3_id, student1_id, 4, 'Premium facilities but slightly expensive. Good for those with higher budget.', true);

    -- Insert search history
    INSERT INTO public.search_history (user_id, search_query, filters, results_count) VALUES
        (student1_id, 'PG near IISc', '{"budget": {"min": 8000, "max": 15000}, "type": "co_ed"}'::jsonb, 3),
        (student2_id, 'Female PG Koramangala', '{"location": "Koramangala", "type": "female"}'::jsonb, 1);

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key error: %', SQLERRM;
    WHEN unique_violation THEN
        RAISE NOTICE 'Unique constraint error: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error: %', SQLERRM;
END $$;

-- 11. Helper Functions for Data Cleanup (Optional)
CREATE OR REPLACE FUNCTION public.cleanup_test_data()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    test_user_ids UUID[];
BEGIN
    -- Get test user IDs
    SELECT ARRAY_AGG(id) INTO test_user_ids
    FROM auth.users
    WHERE email LIKE '%@example.com';

    -- Delete in dependency order
    DELETE FROM public.search_history WHERE user_id = ANY(test_user_ids);
    DELETE FROM public.reviews WHERE student_id = ANY(test_user_ids);
    DELETE FROM public.bookings WHERE student_id = ANY(test_user_ids) OR owner_id = ANY(test_user_ids);
    DELETE FROM public.enquiries WHERE student_id = ANY(test_user_ids) OR owner_id = ANY(test_user_ids);
    DELETE FROM public.favorites WHERE user_id = ANY(test_user_ids);
    DELETE FROM public.property_amenities WHERE property_id IN (SELECT id FROM public.pg_properties WHERE owner_id = ANY(test_user_ids));
    DELETE FROM public.property_images WHERE property_id IN (SELECT id FROM public.pg_properties WHERE owner_id = ANY(test_user_ids));
    DELETE FROM public.pg_properties WHERE owner_id = ANY(test_user_ids);
    DELETE FROM public.user_profiles WHERE id = ANY(test_user_ids);
    DELETE FROM auth.users WHERE id = ANY(test_user_ids);

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key constraint prevents deletion: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Cleanup failed: %', SQLERRM;
END;
$$;