import { supabase } from '../lib/supabase';

export class PGService {
  // Get all PG properties with filters
  static async getProperties(filters = {}) {
    try {
      let query = supabase?.from('pg_properties')?.select(`
          *,
          owner:user_profiles!pg_properties_owner_id_fkey(id, full_name, phone),
          property_images(id, image_url, alt_text, is_primary, display_order),
          property_amenities(
            amenity:amenities(id, name, icon_name, category)
          ),
          reviews(id, rating, comment, student:user_profiles!reviews_student_id_fkey(full_name)),
          _count:reviews(count)
        `)?.eq('is_active', true)

      // Apply filters
      if (filters?.city) {
        query = query?.ilike('city', `%${filters?.city}%`)
      }
      
      if (filters?.property_type) {
        query = query?.eq('property_type', filters?.property_type)
      }
      
      if (filters?.min_rent) {
        query = query?.gte('rent_per_month', filters?.min_rent)
      }
      
      if (filters?.max_rent) {
        query = query?.lte('rent_per_month', filters?.max_rent)
      }
      
      if (filters?.nearby_university) {
        query = query?.ilike('nearby_university', `%${filters?.nearby_university}%`)
      }

      if (filters?.amenities?.length > 0) {
        query = query?.in('id', 
          supabase?.from('property_amenities')?.select('property_id')?.in('amenity_id', filters?.amenities)
        )
      }

      // Apply sorting
      const sortBy = filters?.sort_by || 'created_at'
      const sortOrder = filters?.sort_order || 'desc'
      query = query?.order(sortBy, { ascending: sortOrder === 'asc' })

      const { data, error } = await query

      if (error) throw error

      // Process the data to calculate average ratings and format amenities
      const processedData = data?.map(property => ({
        ...property,
        images: property?.property_images?.sort((a, b) => a?.display_order - b?.display_order) || [],
        amenities: property?.property_amenities?.map(pa => pa?.amenity)?.filter(Boolean) || [],
        average_rating: this.calculateAverageRating(property?.reviews || []),
        total_reviews: property?.reviews?.length || 0,
        owner_name: property?.owner?.full_name,
        owner_phone: property?.owner?.phone
      })) || []

      return processedData
    } catch (error) {
      console.error('Error fetching properties:', error)
      throw error
    }
  }

  // Get single property by ID
  static async getPropertyById(id) {
    try {
      const { data, error } = await supabase?.from('pg_properties')?.select(`
          *,
          owner:user_profiles!pg_properties_owner_id_fkey(id, full_name, phone, email),
          property_images(id, image_url, alt_text, is_primary, display_order),
          property_amenities(
            amenity:amenities(id, name, icon_name, category)
          ),
          reviews(
            id, rating, comment, created_at, is_verified,
            student:user_profiles!reviews_student_id_fkey(full_name)
          )
        `)?.eq('id', id)?.eq('is_active', true)?.single()

      if (error) throw error

      // Process the property data
      const processedProperty = {
        ...data,
        images: data?.property_images?.sort((a, b) => a?.display_order - b?.display_order) || [],
        amenities: data?.property_amenities?.map(pa => pa?.amenity)?.filter(Boolean) || [],
        average_rating: this.calculateAverageRating(data?.reviews || []),
        total_reviews: data?.reviews?.length || 0,
        verified_reviews: data?.reviews?.filter(review => review?.is_verified) || [],
        owner_name: data?.owner?.full_name,
        owner_phone: data?.owner?.phone,
        owner_email: data?.owner?.email
      }

      return processedProperty
    } catch (error) {
      console.error('Error fetching property:', error)
      throw error
    }
  }

  // Create new property (PG owners only)
  static async createProperty(propertyData) {
    try {
      const { data, error } = await supabase?.from('pg_properties')?.insert([propertyData])?.select()?.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error creating property:', error)
      throw error
    }
  }

  // Update property (owners only)
  static async updateProperty(id, updates) {
    try {
      const { data, error } = await supabase?.from('pg_properties')?.update(updates)?.eq('id', id)?.select()?.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating property:', error)
      throw error
    }
  }

  // Delete property (owners only)
  static async deleteProperty(id) {
    try {
      const { error } = await supabase?.from('pg_properties')?.delete()?.eq('id', id)

      if (error) throw error
      return true
    } catch (error) {
      console.error('Error deleting property:', error)
      throw error
    }
  }

  // Get properties owned by current user
  static async getMyProperties(userId) {
    try {
      const { data, error } = await supabase?.from('pg_properties')?.select(`
          *,
          property_images(id, image_url, is_primary),
          _count:enquiries(count),
          _bookings_count:bookings(count)
        `)?.eq('owner_id', userId)?.order('created_at', { ascending: false })

      if (error) throw error

      return data?.map(property => ({
        ...property,
        primary_image: property?.property_images?.find(img => img?.is_primary)?.image_url,
        enquiries_count: property?._count || 0,
        bookings_count: property?._bookings_count || 0
      })) || []
    } catch (error) {
      console.error('Error fetching my properties:', error)
      throw error
    }
  }

  // Helper method to calculate average rating
  static calculateAverageRating(reviews) {
    if (!reviews?.length) return 0
    const sum = reviews?.reduce((acc, review) => acc + (review?.rating || 0), 0)
    return Math.round((sum / reviews?.length) * 10) / 10; // Round to 1 decimal place
  }

  // Search properties with text query
  static async searchProperties(query, filters = {}) {
    try {
      const searchFilters = {
        ...filters,
        search_query: query
      }

      // Use the existing getProperties method with search
      let supabaseQuery = supabase?.from('pg_properties')?.select(`
          *,
          owner:user_profiles!pg_properties_owner_id_fkey(id, full_name),
          property_images(id, image_url, is_primary),
          property_amenities(
            amenity:amenities(name, icon_name)
          )
        `)?.eq('is_active', true)

      // Text search across multiple fields
      if (query) {
        supabaseQuery = supabaseQuery?.or(
          `name.ilike.%${query}%,address.ilike.%${query}%,city.ilike.%${query}%,nearby_university.ilike.%${query}%`
        )
      }

      const { data, error } = await supabaseQuery

      if (error) throw error

      return data?.map(property => ({
        ...property,
        primary_image: property?.property_images?.find(img => img?.is_primary)?.image_url,
        amenities: property?.property_amenities?.map(pa => pa?.amenity?.name) || []
      })) || []
    } catch (error) {
      console.error('Error searching properties:', error)
      throw error
    }
  }

  // Get all amenities
  static async getAmenities() {
    try {
      const { data, error } = await supabase?.from('amenities')?.select('*')?.order('name')

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching amenities:', error)
      throw error
    }
  }
}

export default PGService