import { supabase } from '../lib/supabase';

export class ReviewService {
  // Create new review
  static async createReview(reviewData) {
    try {
      const { data, error } = await supabase?.from('reviews')?.insert([{
          ...reviewData,
          is_verified: false // Reviews need verification by admin
        }])?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!reviews_student_id_fkey(full_name)
        `)?.single()

      if (error) {
        if (error?.code === '23505') { // Unique constraint violation
          throw new Error('You have already reviewed this property')
        }
        throw error
      }

      return data
    } catch (error) {
      console.error('Error creating review:', error)
      throw error
    }
  }

  // Get reviews for a property
  static async getPropertyReviews(propertyId) {
    try {
      const { data, error } = await supabase?.from('reviews')?.select(`
          *,
          student:user_profiles!reviews_student_id_fkey(full_name)
        `)?.eq('property_id', propertyId)?.order('created_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching property reviews:', error)
      throw error
    }
  }

  // Get reviews by student
  static async getStudentReviews(studentId) {
    try {
      const { data, error } = await supabase?.from('reviews')?.select(`
          *,
          property:pg_properties(
            id, name, city,
            property_images(image_url, is_primary)
          )
        `)?.eq('student_id', studentId)?.order('created_at', { ascending: false })

      if (error) throw error

      return data?.map(review => ({
        ...review,
        property: {
          ...review?.property,
          primary_image: review?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      })) || []
    } catch (error) {
      console.error('Error fetching student reviews:', error)
      throw error
    }
  }

  // Update review
  static async updateReview(reviewId, updates) {
    try {
      const { data, error } = await supabase?.from('reviews')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', reviewId)?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!reviews_student_id_fkey(full_name)
        `)?.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating review:', error)
      throw error
    }
  }

  // Delete review
  static async deleteReview(reviewId) {
    try {
      const { error } = await supabase?.from('reviews')?.delete()?.eq('id', reviewId)

      if (error) throw error
      return true
    } catch (error) {
      console.error('Error deleting review:', error)
      throw error
    }
  }

  // Get review by ID
  static async getReviewById(reviewId) {
    try {
      const { data, error } = await supabase?.from('reviews')?.select(`
          *,
          property:pg_properties(
            id, name, address, city,
            property_images(image_url, is_primary)
          ),
          student:user_profiles!reviews_student_id_fkey(id, full_name, email)
        `)?.eq('id', reviewId)?.single()

      if (error) throw error

      return {
        ...data,
        property: {
          ...data?.property,
          primary_image: data?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      }
    } catch (error) {
      console.error('Error fetching review:', error)
      throw error
    }
  }

  // Get property rating summary
  static async getPropertyRatingSummary(propertyId) {
    try {
      const { data, error } = await supabase?.from('reviews')?.select('rating')?.eq('property_id', propertyId)?.eq('is_verified', true)

      if (error) throw error

      if (!data?.length) {
        return {
          average_rating: 0,
          total_reviews: 0,
          rating_distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
        }
      }

      const ratings = data?.map(r => r?.rating)?.filter(Boolean)
      const averageRating = ratings?.reduce((sum, rating) => sum + rating, 0) / ratings?.length

      // Calculate rating distribution
      const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      ratings?.forEach(rating => {
        if (rating >= 1 && rating <= 5) {
          distribution[rating]++
        }
      })

      return {
        average_rating: Math.round(averageRating * 10) / 10,
        total_reviews: ratings?.length,
        rating_distribution: distribution
      };
    } catch (error) {
      console.error('Error fetching rating summary:', error)
      return {
        average_rating: 0,
        total_reviews: 0,
        rating_distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      }
    }
  }

  // Verify review (admin only)
  static async verifyReview(reviewId, isVerified = true) {
    try {
      const { data, error } = await supabase?.from('reviews')?.update({
          is_verified: isVerified,
          updated_at: new Date()?.toISOString()
        })?.eq('id', reviewId)?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!reviews_student_id_fkey(full_name)
        `)?.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error verifying review:', error)
      throw error
    }
  }

  // Get reviews for moderation (admin only)
  static async getUnverifiedReviews() {
    try {
      const { data, error } = await supabase?.from('reviews')?.select(`
          *,
          property:pg_properties(id, name, city),
          student:user_profiles!reviews_student_id_fkey(full_name, email)
        `)?.eq('is_verified', false)?.order('created_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching unverified reviews:', error)
      throw error
    }
  }

  // Check if user can review property (must have visited)
  static async canUserReview(studentId, propertyId) {
    try {
      // Check if user has a visited booking for this property
      const { data: booking, error: bookingError } = await supabase?.from('bookings')?.select('id')?.eq('student_id', studentId)?.eq('property_id', propertyId)?.eq('status', 'visited')?.single()

      if (bookingError && bookingError?.code !== 'PGRST116') {
        throw bookingError
      }

      // Check if user has already reviewed this property
      const { data: existingReview, error: reviewError } = await supabase?.from('reviews')?.select('id')?.eq('student_id', studentId)?.eq('property_id', propertyId)?.single()

      if (reviewError && reviewError?.code !== 'PGRST116') {
        throw reviewError
      }

      return {
        canReview: !!booking && !existingReview,
        hasVisited: !!booking,
        hasReviewed: !!existingReview
      }
    } catch (error) {
      console.error('Error checking review eligibility:', error)
      return {
        canReview: false,
        hasVisited: false,
        hasReviewed: false
      }
    }
  }
}

export default ReviewService