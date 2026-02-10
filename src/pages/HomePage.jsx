
import { useSelector } from 'react-redux'
import ResultGrid from '../components/ResultGrid'
import SearchBar from '../components/SearchBar'
import Tabs from '../components/Tabs'
const HomePage = () => {

    const { query } = useSelector((store) => store.search)

    return (
        <div className="min-h-[calc(100vh-80px)] w-full pb-20">
            <div className="flex flex-col items-center justify-center pt-20 pb-10 px-4 text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-indigo-200 text-transparent bg-clip-text">
                    Discover Visuals
                </h1>
                <p className="text-lg text-gray-400 max-w-2xl mb-8">
                    Explore high-quality photos, videos, and GIFs from creators around the world.
                </p>
                <SearchBar />
            </div>

            {query !== '' ? (
                <div className="container mx-auto px-4 animate-fade-in-up">
                    <Tabs />
                    <ResultGrid />
                </div>
            ) : null}
        </div>
    )
}

export default HomePage