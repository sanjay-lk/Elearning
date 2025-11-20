function VideoCard({ video }) {
  const handleClick = () => {
    window.open(video.url, '_blank');
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border border-gray-200"
    >
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/320x180?text=Video+Thumbnail';
          }}
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
          YouTube
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-gray-800 mb-2 line-clamp-2 text-sm">
          {video.title}
        </h4>
        <p className="text-xs text-gray-600 mb-2">{video.channelName}</p>
        <button className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-4 rounded transition-colors">
          Watch Video
        </button>
      </div>
    </div>
  );
}

export default VideoCard;

