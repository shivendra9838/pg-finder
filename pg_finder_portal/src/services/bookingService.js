import { supabase } from '../lib/supabase';

export class BookingService {
  // Create new booking
  static async createBooking(bookingData) {
    try {
      // Get property owner ID
      const { data: property, error: propertyError } = await supabase?.from('pg_properties')?.select('owner_id')?.eq('id', bookingData?.property_id)?.single()

      if (propertyError) throw propertyError

      const booking = {
        ...bookingData,
        owner_id: property?.owner_id,
        status: 'pending'
      }

      const { data, error } = await supabase?.from('bookings')?.insert([booking])?.select(`
          *,
          property:pg_properties(
            id, name, address, city,
            property_images(image_url, is_primary)
          ),
          student:user_profiles!bookings_student_id_fkey(id, full_name, email, phone),
          owner:user_profiles!bookings_owner_id_fkey(id, full_name, email, phone)
        `)?.single()

      if (error) throw error

      return {
        ...data,
        property: {
          ...data?.property,
          primary_image: data?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      }
    } catch (error) {
      console.error('Error creating booking:', error)
      throw error
    }
  }

  // Get student's bookings
  static async getStudentBookings(studentId) {
    try {
      const { data, error } = await supabase?.from('bookings')?.select(`
          *,
          property:pg_properties(
            id, name, address, city, rent_per_month,
            property_images(image_url, is_primary)
          ),
          owner:user_profiles!bookings_owner_id_fkey(full_name, phone, email)
        `)?.eq('student_id', studentId)?.order('created_at', { ascending: false })

      if (error) throw error

      return data?.map(booking => ({
        ...booking,
        property: {
          ...booking?.property,
          primary_image: booking?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      })) || []
    } catch (error) {
      console.error('Error fetching student bookings:', error)
      throw error
    }
  }

  // Get owner's bookings
  static async getOwnerBookings(ownerId) {
    try {
      const { data, error } = await supabase?.from('bookings')?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!bookings_student_id_fkey(full_name, phone, email, university)
        `)?.eq('owner_id', ownerId)?.order('created_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching owner bookings:', error)
      throw error
    }
  }

  // Update booking status
  static async updateBookingStatus(bookingId, status, notes = '') {
    try {
      const { data, error } = await supabase?.from('bookings')?.update({
          status,
          notes,
          updated_at: new Date()?.toISOString()
        })?.eq('id', bookingId)?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!bookings_student_id_fkey(full_name, phone, email),
          owner:user_profiles!bookings_owner_id_fkey(full_name, phone, email)
        `)?.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating booking status:', error)
      throw error
    }
  }

  // Confirm booking (owners only)
  static async confirmBooking(bookingId, notes = '') {
    try {
      return await this.updateBookingStatus(bookingId, 'confirmed', notes)
    } catch (error) {
      console.error('Error confirming booking:', error)
      throw error
    }
  }

  // Cancel booking
  static async cancelBooking(bookingId, notes = '') {
    try {
      return await this.updateBookingStatus(bookingId, 'cancelled', notes)
    } catch (error) {
      console.error('Error cancelling booking:', error)
      throw error
    }
  }

  // Mark booking as visited
  static async markAsVisited(bookingId, notes = '') {
    try {
      return await this.updateBookingStatus(bookingId, 'visited', notes)
    } catch (error) {
      console.error('Error marking booking as visited:', error)
      throw error
    }
  }

  // Get booking by ID
  static async getBookingById(bookingId) {
    try {
      const { data, error } = await supabase?.from('bookings')?.select(`
          *,
          property:pg_properties(
            id, name, address, city, rent_per_month,
            property_images(image_url, is_primary),
            owner:user_profiles!pg_properties_owner_id_fkey(full_name, phone, email)
          ),
          student:user_profiles!bookings_student_id_fkey(id, full_name, email, phone, university),
          enquiry:enquiries(id, message, preferred_visit_date, preferred_visit_time)
        `)?.eq('id', bookingId)?.single()

      if (error) throw error

      return {
        ...data,
        property: {
          ...data?.property,
          primary_image: data?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      }
    } catch (error) {
      console.error('Error fetching booking:', error)
      throw error
    }
  }

  // Delete booking
  static async deleteBooking(bookingId) {
    try {
      const { error } = await supabase?.from('bookings')?.delete()?.eq('id', bookingId)

      if (error) throw error
      return true
    } catch (error) {
      console.error('Error deleting booking:', error)
      throw error
    }
  }

  // Get bookings summary for dashboard
  static async getBookingsSummary(ownerId) {
    try {
      const { data, error } = await supabase?.from('bookings')?.select('status')?.eq('owner_id', ownerId)

      if (error) throw error

      const summary = {
        total: data?.length || 0,
        pending: data?.filter(b => b?.status === 'pending')?.length || 0,
        confirmed: data?.filter(b => b?.status === 'confirmed')?.length || 0,
        visited: data?.filter(b => b?.status === 'visited')?.length || 0,
        cancelled: data?.filter(b => b?.status === 'cancelled')?.length || 0
      }

      return summary
    } catch (error) {
      console.error('Error fetching bookings summary:', error)
      return { total: 0, pending: 0, confirmed: 0, visited: 0, cancelled: 0 }
    }
  }

  // Get upcoming bookings
  static async getUpcomingBookings(userId, userRole = 'student') {
    try {
      const today = new Date()?.toISOString()?.split('T')?.[0]
      const userIdColumn = userRole === 'student' ? 'student_id' : 'owner_id'

      const { data, error } = await supabase?.from('bookings')?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!bookings_student_id_fkey(full_name, phone),
          owner:user_profiles!bookings_owner_id_fkey(full_name, phone)
        `)?.eq(userIdColumn, userId)?.in('status', ['confirmed', 'pending'])?.gte('visit_date', today)?.order('visit_date', { ascending: true })?.limit(5)

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching upcoming bookings:', error)
      return []
    }
  }
}

export default BookingService