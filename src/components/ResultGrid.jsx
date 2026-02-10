import React, { useEffect } from 'react'
import { fetchPhotos, fetchVideos, fetchGifs } from '../api/mediaApi'
import { setError, setLoading, setResults } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from '../components/ResultCard'

const ResultGrid = () => {
    const { query, results, loading, error, activeTab } = useSelector((store) => store.search)
    const dispatch = useDispatch();

    useEffect(() => {
        if (!query) return;
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = []
                if (activeTab === 'photos') {
                    let response = await fetchPhotos(query)
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description || 'Photo',
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        url: item.links.html
                    }))
                } else if (activeTab === 'videos') {
                    let response = await fetchVideos(query)
                    data = response.videos.map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.user.name || 'Video',
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                        url: item.url
                    }))
                } else if (activeTab === 'gifs') {
                    let response = await fetchGifs(query)
                    data = response.data.map((item) => ({
                        id: item.id,
                        type: 'gif',
                        title: item.title || 'GIF',
                        thumbnail: item.images.fixed_height_small.url,
                        src: item.images.fixed_height.url,
                        url: item.url
                    }))
                }

                dispatch(setResults(data))
            } catch (err) {
                dispatch(setError(err.message))
            }
        }
        getData()
    }, [query, activeTab, dispatch])

    if (error) {
        return <h1 className="text-center text-red-500 text-xl mt-10">Error: {error}</h1>
    }
    if (loading) {
        return (
            <div className="flex justify-center items-center mt-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
        )
    }

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 md:px-10 pb-10'>
            {results.map((item, idx) => (
                <div key={idx} className="w-full">
                    <ResultCard item={item} />
                </div>
            ))}
        </div>
    )
}

export default ResultGrid
