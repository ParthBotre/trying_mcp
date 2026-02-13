'use client'

import { castVote } from '@/app/actions'
import { startTransition, useOptimistic } from 'react'

interface VoteProps {
    postId: string
    initialScore: number
    initialVote: number
}

export default function PostVote({ postId, initialScore, initialVote }: VoteProps) {
    const [optimisticState, addOptimisticVote] = useOptimistic(
        { score: initialScore, vote: initialVote },
        (state, newVote: number) => {
            if (state.vote === newVote) {
                return { score: state.score - newVote, vote: 0 }
            } else {
                return { score: state.score + newVote - state.vote, vote: newVote }
            }
        }
    )

    const handleVote = async (type: number) => {
        startTransition(() => {
            addOptimisticVote(type)
        })
        await castVote(postId, type)
    }

    return (
        <div className="flex flex-col items-center gap-0.5 pt-1">
            <button
                onClick={() => handleVote(1)}
                className="p-1.5 rounded-md transition-all duration-150 cursor-pointer"
                style={{
                    color: optimisticState.vote === 1 ? 'var(--upvote)' : 'var(--muted)',
                    background: optimisticState.vote === 1 ? 'rgba(249, 115, 22, 0.1)' : 'transparent',
                }}
                title="Upvote"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={optimisticState.vote === 1 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
            </button>

            <span className="text-sm font-bold min-w-[2ch] text-center"
                style={{
                    color: optimisticState.score > 0
                        ? 'var(--upvote)'
                        : optimisticState.score < 0
                            ? 'var(--downvote)'
                            : 'var(--muted)',
                }}
            >
                {optimisticState.score}
            </span>

            <button
                onClick={() => handleVote(-1)}
                className="p-1.5 rounded-md transition-all duration-150 cursor-pointer"
                style={{
                    color: optimisticState.vote === -1 ? 'var(--downvote)' : 'var(--muted)',
                    background: optimisticState.vote === -1 ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                }}
                title="Downvote"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={optimisticState.vote === -1 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
            </button>
        </div>
    )
}
