import { supabase } from '../components/account/accountFlow'

export async function fetchLeaderboard(limit = 10) {
  if (!supabase) {
    throw new Error('Supabase is not configured for this site yet.')
  }

  const { data, error } = await supabase.rpc('get_leaderboard', {
    result_limit: limit,
  })

  if (error) {
    throw new Error(error.message || 'Leaderboard could not be loaded.')
  }

  return data ?? []
}

export async function fetchKillCategoryLeaderboard(categoryKey, limit = 10) {
  if (!supabase) {
    throw new Error('Supabase is not configured for this site yet.')
  }

  const { data, error } = await supabase.rpc('get_kill_category_leaderboard', {
    p_category_key: categoryKey,
    result_limit: limit,
  })

  if (error) {
    throw new Error(error.message || 'Category leaderboard could not be loaded.')
  }

  return data ?? []
}
