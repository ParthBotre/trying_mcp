'use client'

import { createPost } from '@/app/actions'
import { useRef } from 'react'

export default function CreatePost() {
    const formRef = useRef<HTMLFormElement>(null)

    return (
        <form
            ref={formRef}
            action={async (formData) => {
                await createPost(formData)
                formRef.current?.reset()
            }}
            className="mb-8 rounded-xl p-4"
            style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
            }}
        >
            <textarea
                name="content"
                placeholder="What's on your mind?"
                className="block w-full resize-none rounded-lg p-3 text-sm outline-none transition-all duration-200 mb-3"
                style={{
                    background: 'var(--background)',
                    border: '1px solid var(--border)',
                    color: 'var(--foreground)',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                rows={3}
                required
            />
            <div className="flex justify-end">
                <button
                    type="submit"
                    className="rounded-lg px-5 py-2 text-sm font-semibold text-white cursor-pointer transition-all duration-200"
                    style={{
                        background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
                    }}
                    onMouseEnter={(e) => (e.target as HTMLElement).style.opacity = '0.85'}
                    onMouseLeave={(e) => (e.target as HTMLElement).style.opacity = '1'}
                >
                    Post
                </button>
            </div>
        </form>
    )
}
