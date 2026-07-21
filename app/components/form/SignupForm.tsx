'use client'
import { useState } from "react"

type FormData = {
    email: string,
    name: string,
}

export default function SignupForm() {
    const [formData, setFormData] = useState<FormData>({
        email: '',
        name: '',
     })
    const [isLoading, setIsLoading] = useState(false)

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        event.preventDefault()
        const { name, value } = event.target
        setFormData(prev => ({
            ...prev, 
            [name]: value }
        ))
    }

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)
        try {
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            if (response.ok) console.log('submit ok')
        } catch (error) {
            console.log(error)
        } finally {
            setIsLoading(false)
        }
    }

    return (    
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-96 max-w-full">
            <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange} 
                placeholder="email" 
                className="p-2 rounded-md bg-zinc-800 text-white" 
            />
            <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="name" 
                className="p-2 rounded-md bg-zinc-800 text-white" 
            />
            <button 
                type="submit" 
                className="mt-2 p-2 rounded-md bg-zinc-500 text-white font-bold hover:bg-zinc-700 transition-all">
                {isLoading ? 'loading...' : 'signup'}
            </button>
        </form>
    )
}