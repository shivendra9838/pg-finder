import { supabase } from '../lib/supabase';

export class FavoritesService {
  // Get user's favorite properties
  static async getFavorites(userId) {
    try {
      const { data, error } = await supabase?.from('favorites')?.select(`
          id,
          created_at,
          property:pg_properties(
            id,
            name,
            rent_per_month,
            city,
            property_type,
            available_beds,
            property_images(image_url, is_primary)
          )
        `)?.eq('user_id', userId)?.order('created_at', { ascending: false })

      if (error) throw error

      return data?.map(fav => ({
        ...fav,
        property: {
          ...fav?.property,
          primary_image: fav?.property?.property_images?.find(img => img?.is_primary)?.image_url
        }
      })) || []
    } catch (error) {
      console.error('Error fetching favorites:', error)
      throw error
    }
  }

  // Add property to favorites
  static async addToFavorites(userId, propertyId) {
    try {
      const { data, error } = await supabase?.from('favorites')?.insert([{
          user_id: userId,
          property_id: propertyId
        }])?.select()?.single()

      if (error) {
        if (error?.code === '23505') { // Unique constraint violation
          throw new Error('Property is already in favorites')
        }
        throw error
      }

      return data
    } catch (error) {
      console.error('Error adding to favorites:', error)
      throw error
    }
  }

  // Remove property from favorites
  static async removeFromFavorites(userId, propertyId) {
    try {
      const { error } = await supabase?.from('favorites')?.delete()?.eq('user_id', userId)?.eq('property_id', propertyId)

      if (error) throw error
      return true
    } catch (error) {
      console.error('Error removing from favorites:', error)
      throw error
    }
  }

  // Check if property is in user's favorites
  static async isFavorite(userId, propertyId) {
    try {
      const { data, error } = await supabase?.from('favorites')?.select('id')?.eq('user_id', userId)?.eq('property_id', propertyId)?.single()

      if (error && error?.code !== 'PGRST116') { // PGRST116 means no rows returned
        throw error
      }

      return !!data
    } catch (error) {
      console.error('Error checking favorite status:', error)
      return false
    }
  }

  // Get favorites count for a property
  static async getFavoritesCount(propertyId) {
    try {
      const { count, error } = await supabase?.from('favorites')?.select('id', { count: 'exact' })?.eq('property_id', propertyId)

      if (error) throw error
      return count || 0
    } catch (error) {
      console.error('Error getting favorites count:', error)
      return 0
    }
  }

  // Toggle favorite status
  static async toggleFavorite(userId, propertyId) {
    try {
      const isFav = await this.isFavorite(userId, propertyId)
      
      if (isFav) {
        await this.removeFromFavorites(userId, propertyId)
        return { isFavorite: false, message: 'Removed from favorites' }
      } else {
        await this.addToFavorites(userId, propertyId)
        return { isFavorite: true, message: 'Added to favorites' }
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
      throw error
    }
  }

  // Get user's favorite property IDs (for quick lookup)
  static async getFavoriteIds(userId) {
    try {
      const { data, error } = await supabase?.from('favorites')?.select('property_id')?.eq('user_id', userId)

      if (error) throw error
      return data?.map(fav => fav?.property_id) || []
    } catch (error) {
      console.error('Error fetching favorite IDs:', error)
      return []
    }
  }
}

export default FavoritesService