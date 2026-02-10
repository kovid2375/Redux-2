
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {

    const dispatch = useDispatch()

    const addToCollection = (item) => {
        dispatch(addCollection(item))
        dispatch(addedToast())
    }

    return (
        <div className='group relative w-full aspect-[3/4] bg-[var(--bg-card)] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300'>
            <a target='_blank' rel="noreferrer" className='block w-full h-full' href={item.url}>
                {item.type === 'photo' && <img className='h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500' src={item.src} alt="" />}
                {item.type === 'video' && <video className='h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500' autoPlay loop muted src={item.src}></video>}
                {item.type === 'gif' && <img className='h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500' src={item.src} alt="" />}
            </a>

            <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4'>
                <h2 className='text-white text-lg font-semibold capitalize truncate mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300'>{item.title}</h2>
                <button
                    onClick={() => addToCollection(item)}
                    className='w-full bg-white text-black hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 shadow-lg active:scale-95'
                >
                    Save to Collection
                </button>
            </div>
        </div>
    )
}

export default ResultCard