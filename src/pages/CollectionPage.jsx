import { useDispatch, useSelector } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {

  const collection = useSelector(state => state.collection.items)

  const dispatch = useDispatch()

  const clearAll = () => {
    dispatch(clearCollection())
  }

  return (
    <div className="flex-1 w-full overflow-auto pt-8 pb-20 px-4 md:px-10">

      {collection.length > 0 ? (
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text">
            Your Collection
          </h2>
          <button
            onClick={clearAll}
            className="group relative px-6 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 font-medium">Clear Collection</span>
            <div className="absolute inset-0 bg-red-500 transform scale-x-0 group-hover:scale-x-0 transition-transform origin-left duration-300"></div>
            
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4 opacity-50">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          <h2 className="text-2xl font-medium">Collection is Empty</h2>
          <p className="mt-2 text-sm text-gray-500">Go search and save some items!</p>
        </div>
      )}

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {collection.map((item, idx) => (
          <div key={idx} className="w-full">
            <CollectionCard item={item} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default CollectionPage