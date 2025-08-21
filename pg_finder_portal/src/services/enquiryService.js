import { supabase } from '../lib/supabase';

export class EnquiryService {
  // Create new enquiry
  static async createEnquiry(enquiryData) {
    try {
      // Get property owner ID first
      const { data: property, error: propertyError } = await supabase?.from('pg_properties')?.select('owner_id')?.eq('id', enquiryData?.property_id)?.single()

      if (propertyError) throw propertyError

      const enquiry = {
        ...enquiryData,
        owner_id: property?.owner_id,
        status: 'new'
      }

      const { data, error } = await supabase?.from('enquiries')?.insert([enquiry])?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!enquiries_student_id_fkey(id, full_name, email, phone),
          owner:user_profiles!enquiries_owner_id_fkey(id, full_name, email, phone)
        `)?.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error creating enquiry:', error)
      throw error
    }
  }

  // Get enquiries for a student
  static async getStudentEnquiries(studentId) {
    try {
      const { data, error } = await supabase?.from('enquiries')?.select(`
          *,
          property:pg_properties(
            id, name, city, rent_per_month,
            property_images(image_url, is_primary)
          ),
          owner:user_profiles!enquiries_owner_id_fkey(full_name, phone, email)
        `)?.eq('student_id', studentId)?.order('created_at', { ascending: false })

      if (error) throw error

      return data?.map(enquiry => ({
        ...enquiry,
        property: {
          ...enquiry?.property,
          primary_image: enquiry?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      })) || []
    } catch (error) {
      console.error('Error fetching student enquiries:', error)
      throw error
    }
  }

  // Get enquiries for a property owner
  static async getOwnerEnquiries(ownerId) {
    try {
      const { data, error } = await supabase?.from('enquiries')?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!enquiries_student_id_fkey(full_name, phone, email, university)
        `)?.eq('owner_id', ownerId)?.order('created_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching owner enquiries:', error)
      throw error
    }
  }

  // Update enquiry status and response
  static async updateEnquiry(enquiryId, updates) {
    try {
      const updateData = {
        ...updates,
        updated_at: new Date()?.toISOString()
      }

      // If status is being updated to 'responded', add timestamp
      if (updates?.status === 'responded' && !updates?.responded_at) {
        updateData.responded_at = new Date()?.toISOString()
      }

      const { data, error } = await supabase?.from('enquiries')?.update(updateData)?.eq('id', enquiryId)?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!enquiries_student_id_fkey(full_name, phone, email),
          owner:user_profiles!enquiries_owner_id_fkey(full_name, phone, email)
        `)?.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating enquiry:', error)
      throw error
    }
  }

  // Respond to enquiry (owners only)
  static async respondToEnquiry(enquiryId, response) {
    try {
      const updates = {
        owner_response: response,
        status: 'responded',
        responded_at: new Date()?.toISOString(),
        updated_at: new Date()?.toISOString()
      }

      return await this.updateEnquiry(enquiryId, updates)
    } catch (error) {
      console.error('Error responding to enquiry:', error)
      throw error
    }
  }

  // Delete enquiry
  static async deleteEnquiry(enquiryId) {
    try {
      const { error } = await supabase?.from('enquiries')?.delete()?.eq('id', enquiryId)

      if (error) throw error
      return true
    } catch (error) {
      console.error('Error deleting enquiry:', error)
      throw error
    }
  }

  // Get enquiry by ID
  static async getEnquiryById(enquiryId) {
    try {
      const { data, error } = await supabase?.from('enquiries')?.select(`
          *,
          property:pg_properties(
            id, name, address, city, rent_per_month,
            property_images(image_url, is_primary)
          ),
          student:user_profiles!enquiries_student_id_fkey(id, full_name, email, phone, university),
          owner:user_profiles!enquiries_owner_id_fkey(id, full_name, email, phone)
        `)?.eq('id', enquiryId)?.single()

      if (error) throw error

      return {
        ...data,
        property: {
          ...data?.property,
          primary_image: data?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      }
    } catch (error) {
      console.error('Error fetching enquiry:', error)
      throw error
    }
  }

  // Get enquiries count for property owner dashboard
  static async getEnquiriesSummary(ownerId) {
    try {
      const { data, error } = await supabase?.from('enquiries')?.select('status')?.eq('owner_id', ownerId)

      if (error) throw error

      const summary = {
        total: data?.length || 0,
        new: data?.filter(e => e?.status === 'new')?.length || 0,
        responded: data?.filter(e => e?.status === 'responded')?.length || 0,
        closed: data?.filter(e => e?.status === 'closed')?.length || 0
      }

      return summary
    } catch (error) {
      console.error('Error fetching enquiries summary:', error)
      return { total: 0, new: 0, responded: 0, closed: 0 }
    }
  }

  // Mark enquiry as closed
  static async closeEnquiry(enquiryId) {
    try {
      return await this.updateEnquiry(enquiryId, { 
        status: 'closed',
        updated_at: new Date()?.toISOString()
      });
    } catch (error) {
      console.error('Error closing enquiry:', error)
      throw error
    }
  }
}

export default EnquiryService