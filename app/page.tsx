import CreatePost from '@/components/CreatePost'
import PostVote from '@/components/PostVote'
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { signOut } from './login/actions'

export const dynamic = 'force-dynamic'

interface FeedPost {
  id: string
  content: string
  created_at: string
  user_id: string
  score: number
  my_vote: number
}

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: posts, error } = await supabase.rpc('get_feed', {
    p_user_id: user?.id || null
  }) as { data: FeedPost[] | null, error: any }

  if (error) {
    console.error('Error fetching posts:', error)
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
      {/* Header */}
      <header className="sticky top-0 z-50"
        style={{
          background: 'rgba(3, 7, 18, 0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold"
            style={{
              background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VoxPopuli
          </h1>
          {user ? (
            <form action={signOut}>
              <button className="sign-out-btn rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--muted)',
                }}
              >
                Sign Out
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-white no-underline transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
              }}
            >
              Sign In
            </Link>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-2xl px-4 py-8">
        {user && <CreatePost />}

        <div className="space-y-4">
          {posts?.map((post) => (
            <article
              key={post.id}
              className="post-card flex gap-4 rounded-xl p-5 transition-all duration-200"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
              }}
            >
              <PostVote
                postId={post.id}
                initialScore={post.score}
                initialVote={post.my_vote}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-xs mb-2" style={{ color: 'var(--muted)' }}>
                  <span className="font-medium" style={{ color: 'var(--accent)' }}>
                    @{post.user_id.slice(0, 8)}
                  </span>
                  <span>·</span>
                  <time>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--foreground)' }}>
                  {post.content}
                </p>
              </div>
            </article>
          ))}

          {(!posts || posts.length === 0) && (
            <div className="flex flex-col items-center justify-center py-20 text-center" style={{ color: 'var(--muted)' }}>
              <div className="text-4xl mb-4">📝</div>
              <p className="text-lg font-medium mb-1">No posts yet</p>
              <p className="text-sm">Be the first to share something!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
