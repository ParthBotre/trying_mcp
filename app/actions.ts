
'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createPost(formData: FormData) {
    const supabase = await createClient()
    const content = formData.get('content') as string

    if (!content || content.trim().length === 0) {
        return { error: 'Content cannot be empty' }
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return { error: 'You must be logged in to post' }
    }

    const { error } = await supabase.from('posts').insert({
        content,
        user_id: user.id
    })

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/') // Refresh the feed
    return { success: true }
}

export async function castVote(postId: string, voteType: number) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'You must be logged in to vote' }
    }

    // Check if vote already exists
    const { data: existingVote } = await supabase
        .from('votes')
        .select('vote_type')
        .eq('user_id', user.id)
        .eq('post_id', postId)
        .single()

    if (existingVote) {
        if (existingVote.vote_type === voteType) {
            // Toggle off (remove vote)
            const { error } = await supabase
                .from('votes')
                .delete()
                .eq('user_id', user.id)
                .eq('post_id', postId)

            if (error) return { error: error.message }
        } else {
            // Change vote
            const { error } = await supabase
                .from('votes')
                .update({ vote_type: voteType })
                .eq('user_id', user.id)
                .eq('post_id', postId)

            if (error) return { error: error.message }
        }
    } else {
        // New vote
        const { error } = await supabase
            .from('votes')
            .insert({ post_id: postId, user_id: user.id, vote_type: voteType })

        if (error) return { error: error.message }
    }

    revalidatePath('/')
    return { success: true }
}
