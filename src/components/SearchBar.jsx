import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {

    const [text, setText] = useState('')
    const dispatch = useDispatch()

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(setQuery(text))
        
    }
    return (
        <div className="w-full max-w-3xl mx-auto mt-8 mb-12 px-4">
            <form
                onSubmit={submitHandler}
                className='relative flex items-center w-full group'
            >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full opacity-30 group-hover:opacity-100 transition duration-500 blur"></div>
                <div className="relative flex w-full bg-[var(--bg-card)] rounded-full items-center p-2">
                    <div className="pl-4 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                    </div>
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                        type="text"
                        placeholder="Search for photos, videos, or gifs..."
                        className='w-full bg-transparent text-white px-4 py-3 outline-none text-lg placeholder-gray-500'
                    />
                    <button className='bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-6 py-2.5 font-medium transition-colors duration-200'>
                        Search
                    </button>
                </div>
            </form>
        </div>
    )
}

export default SearchBar