/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: Search.js
 *
 * Description:: The search page is used to check the database for users, 
 * locations, and posts. it also allows users to refine searches.
 * 
 **************************************************************/
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Search.css";

const SearchPage = () => {
  const [results, setResults] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({
    keyword: "",
    type: "location",
    category: "",
    sort: "",
  });
  const [page, setPage] = useState(0);
  const pageSize = 28;

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const keyword = params.get("keyword");
    const type = params.get("type") || "location";
    if (keyword) setFilters((prev) => ({ ...prev, keyword }));
    if (type) setFilters((prev) => ({ ...prev, type }));
  }, [location]);

  useEffect(() => {
    if (!filters.keyword) return;
    const endpoint =
      filters.type === "user"
        ? "/api/user/search"
        : filters.type === "post"
        ? "/api/post/search"
        : "/api/location/search";

    axios
      .get(endpoint, { params: { keyword: filters.keyword } })
      .then((res) => {
        const data = res.data.retVal || res.data.posts || [];
        setResults(data);
      })
      .catch(() => setResults([]));
  }, [filters.keyword, filters.type]);

  useEffect(() => {
    let result = [...results];

    if (filters.type === "location" && filters.category) {
      result = result.filter((l) =>
        (l.tags || "").toLowerCase().includes(filters.category.toLowerCase())
      );
    }

    if (filters.sort === "A-Z") {
      result.sort((a, b) =>
        (a.name || a.username || "").localeCompare(b.name || b.username || "")
      );
    } else if (filters.sort === "Z-A") {
      result.sort((a, b) =>
        (b.name || b.username || "").localeCompare(a.name || a.username || "")
      );
    }

    setFiltered(result);
    setPage(0);
  }, [results, filters.category, filters.sort, filters.type]);

  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize);

  const renderCard = (item) => {
    const fallback = "../images/fallback.png";

    if (filters.type === "user") {
      return (
        <div
          key={item.username}
          className="location-card"
          onClick={() => navigate(`/profile/${item.user_id || item.username}`)}
        >
          <img src={item.profile_picture_url || fallback} alt={item.username} />
          <div className="card-title">{item.username}</div>
        </div>
      );
    }

    if (filters.type === "post") {
      const media =
        (item.media_url || "")
          .split(" ")
          .find((url) => /\.(jpg|jpeg|png|gif|webp)$/i.test(url)) || fallback;
      return (
        <div
          key={item.post_id}
          className="location-card"
          onClick={() => navigate(`/post/${item.post_id}`)}
        >
          <img src={media} alt="Post" />
          <div className="card-title">{item.content?.slice(0, 40)}...</div>
        </div>
      );
    }

    const mediaArray = item.media_url?.split(" ").filter(Boolean) || [];
    const firstImage =
      mediaArray.find((url) => /\.(jpg|jpeg|png|gif|webp)$/i.test(url)) ||
      fallback;
    return (
      <div
        key={item.location_id}
        className="location-card"
        onClick={() => navigate(`/location/${item.location_id}`)}
      >
        <img src={firstImage} alt={item.name} />
        <div className="card-title">{item.name}</div>
      </div>
    );
  };

  return (
    <>
      <div className="search-page">
        <div className="breadcrumb">Home &gt; Search</div>

        <div className="filters">
          <input
            placeholder="Search keyword"
            value={filters.keyword}
            onChange={(e) =>
              setFilters({ ...filters, keyword: e.target.value })
            }
          />

          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="location">Location</option>
            <option value="user">User</option>
            <option value="post">Post</option>
          </select>

          {/* Show category filter only for location */}
          {filters.type === "location" && (
            <select
              value={filters.category}
              onChange={(e) =>
                setFilters({ ...filters, category: e.target.value })
              }
            >
              <option value="">Category</option>
              <option value="Food">Food</option>
              <option value="Parks">Parks</option>
              <option value="Hiking">Hiking</option>
              <option value="Beach">Beach</option>
              <option value="View">View</option>
              <option value="Nightlife">Nightlife</option>
            </select>
          )}

          <select
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
          >
            <option value="">Sort By</option>
            <option value="A-Z">A–Z</option>
            <option value="Z-A">Z–A</option>
          </select>
        </div>

        <div className="result-count">
          {filtered.length > 0
            ? `${page * pageSize + 1}–${Math.min(
                (page + 1) * pageSize,
                filtered.length
              )} (${filtered.length} results)`
            : "0 results"}
        </div>

        <div className="results-grid">
          {paged.map((item) => renderCard(item))}
        </div>

        <div className="pagination-controls">
          <button
            className="page-btn"
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
            disabled={page === 0}
          >
            Previous
          </button>
          <button
            className="page-btn"
            onClick={() => setPage((p) => p + 1)}
            disabled={(page + 1) * pageSize >= filtered.length}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default SearchPage;
