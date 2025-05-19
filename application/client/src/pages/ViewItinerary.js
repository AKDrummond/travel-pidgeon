/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: ViewItinerary.js
 *
 * Description:: The ViewItinerary Page allows users to view itineries.
 * 
 **************************************************************/
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ViewItinerary.css";

const ViewItinerary = () => {
  const { itineraryid } = useParams();
  const [itinerary, setItinerary] = useState(null);

  useEffect(() => {
    axios
      .get(`/api/itinerary/${itineraryid}`)
      .then((res) => {
        setItinerary(res.data.retVal);
      })
      .catch((err) => {
        console.error("Error loading itinerary", err);
      });
    console.log(itineraryid);
  }, [itineraryid]);

  const getFirstImage = (mediaStr) => {
    const urls = mediaStr?.split(" ") || [];
    return urls.find((url) => url.match(/\.(jpg|jpeg|png|gif)$/i));
  };

  return (
    <div className="view-itinerary-container">
      {itinerary && (
        <>
          <div className="itinerary-header">
            <h2>{itinerary.itinerary_title}</h2>
            <p>
              {new Date(itinerary.created_at).toLocaleDateString()},{" "}
              <strong>{itinerary.username}</strong>
            </p>
            {itinerary.itinerary_media && (
              <img
                className="itinerary-cover"
                src={getFirstImage(itinerary.itinerary_media)}
                alt="Cover"
              />
            )}
            <p className="itinerary-description">
              {itinerary.itinerary_content}
            </p>
          </div>

          <div className="location-list-panel">
            <h3>Location List</h3>
            {JSON.parse(itinerary.destination_list || "[]").map((step, i) => (
              <div key={i} className="location-step">
                <div className="time-label">{step.time}</div>
                <div className="step-line" />
                <div className="step-content">
                  {step.isCustom ? (
                    <>
                      <h4>Custom name</h4>
                      <p>{step.description}</p>
                    </>
                  ) : (
                    <>
                      <img src={getFirstImage(step.media_url)} alt="Location" />
                      <div className="step-details">
                        <h4>{step.name}</h4>
                        <p>{step.description}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ViewItinerary;
