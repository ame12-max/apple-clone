// YouTubeVideos.jsx
/* import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "AIzaSyCNt_Dmbx9EIM1Adnyph7pBm-na90DS1MU"; // Replace with your actual key
const SEARCH_QUERY = "React tutorials"; // You can change this

const YouTubeVideos = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get(
          "https://www.googleapis.com/youtube/v3/search",
          {
            params: {
              key: API_KEY,
              q: SEARCH_QUERY,
              part: "snippet",
              maxResults: 6,
              type: "video",
            },
          }
        );
        setVideos(response.data.items);
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div>
      <h2>Latest Videos for: {SEARCH_QUERY}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {videos.map((video) => (
          <div key={video.id.videoId}>
            <iframe
              width="300"
              height="200"
              src={`https://www.youtube.com/embed/${video.id.videoId}`}
              title={video.snippet.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <p>{video.snippet.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YouTubeVideos; */



// YouTubeVideos.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "AIzaSyCNt_Dmbx9EIM1Adnyph7pBm-na90DS1MU";
const CHANNEL_ID = "UCE_M8A5yxnLfW0KghEeajjw"; // or use search query

const YoutubeVideos = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get(
          `https://www.googleapis.com/youtube/v3/search`, {
            params: {
              key: API_KEY,
              channelId: CHANNEL_ID,
              part: "snippet",
              maxResults: 6,
              order: "date",
              type: "video"
            }
          }
        );
        setVideos(res.data.items);
      } catch (error) {
        console.error("Error fetching YouTube videos", error);
      }
    };

    fetchVideos();
  }, []);

return (
    <div className="row">
        {videos
            .filter((video) => video.id && video.id.videoId)
            .map((video) => (
                <div className="col-12 col-md-4 mb-4" key={video.id.videoId}>
                    <div className="card h-100">
                        <iframe
                            width="100%"
                            height="200"
                            src={`https://www.youtube.com/embed/${video.id.videoId}`}
                            title={video.snippet.title}
                            style={{ border: "none" }}
                            allowFullScreen
                        />
                        <div className="card-body">
                            <p className="card-title fw-bold mt-2">{video.snippet.title}</p>
                        </div>
                    </div>
                </div>
            ))}
    </div>
);
};

export default YoutubeVideos;
