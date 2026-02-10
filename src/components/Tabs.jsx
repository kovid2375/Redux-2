import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {
  const tabs = ['photos', 'videos', 'gifs']
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTab)

  return (
    <div className='flex justify-center mb-8'>
      <div className='flex gap-2 p-1 bg-[var(--bg-card)] rounded-full border border-[var(--glass-border)]'>
        {tabs.map((elem, idx) => (
          <button
            key={idx}
            className={`
                            px-6 py-2 rounded-full text-sm font-medium uppercase tracking-wider transition-all duration-300
                            ${activeTab === elem
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-white/5'}
                        `}
            onClick={() => dispatch(setActiveTab(elem))}
          >
            {elem}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Tabs