import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ViewLocation.css";

const ViewLocation = () => {
  const { locationid } = useParams();
  const [locationData, setLocationData] = useState(null);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const res = await axios.get(`/api/location/${locationid}`);
        console.log(res.data.retVal);
        console.log(res.data.retVal.media_url);
        setLocationData(res.data.retVal);
      } catch (err) {
        console.error("Location not found");
        setLocationData(null);
      }
    };
    fetchLocation();
  }, [locationid]);

  if (!locationData) {
    return (
      <>
        <div className="location-container">
          <p>Loading or location not found.</p>
        </div>
      </>
    );
  }

  const {
    name,
    media_url,
    created_at,
    views,
    posted_by,
    location,
    description,
    tags,
  } = locationData;

  return (
    <>
      <div className="location-container">
        <h1>{name}</h1>
        <div className="location-meta">
          <p>
            <strong>Posted:</strong> {new Date(created_at).toLocaleDateString()}
          </p>
          <p>
            <strong>Views:</strong> {views || 0}
          </p>
          <p>
            <strong>By:</strong> {posted_by || "Anonymous"}
          </p>
          <p>
            <strong>Location:</strong> {location}
          </p>
        </div>

        <div className="media-gallery">
          {media_url && typeof media_url === "string" ? (
            media_url
              .split(" ")
              .filter((url) => url.trim() !== "")
              .map((url, idx) => {
                if (url.match(/\.(jpeg|jpg|gif|png|webp)$/i)) {
                  return <img key={idx} src={url} alt={`media-${idx}`} />;
                } else if (url.match(/\.(mp4|webm|ogg)$/i)) {
                  return (
                    <video key={idx} controls width="100%">
                      <source src={url} type="video/mp4" />
                    </video>
                  );
                }
                return null;
              })
          ) : (
            <p>No media available</p>
          )}
        </div>

        <div className="location-tags">
          {tags &&
            tags.split(",").map((tag, i) => (
              <span key={i} className="tag">
                {tag.trim()}
              </span>
            ))}
        </div>

        <div className="location-description">
          <h3>Description</h3>
          <p>{description}</p>
        </div>
      </div>
    </>
  );
};

export default ViewLocation;
