import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import './Search.css';

const SearchPage = () => {
  const [locations, setLocations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ keyword: '', type: '', category: '', sort: '' });
  const [page, setPage] = useState(0);
  const pageSize = 28;

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const keyword = params.get('keyword');
    if (keyword) setFilters((prev) => ({ ...prev, keyword }));
  }, [location]);

  useEffect(() => {
    axios
      .get('/api/location/search', { params: { keyword: filters.keyword } })
      .then((res) => {
        setLocations(res.data.retVal || []);
      });
  }, [filters.keyword]);

  useEffect(() => {
    let result = [...locations];

    if (filters.category)
      result = result.filter((l) => l.category === filters.category);
    if (filters.type)
      result = result.filter((l) => l.type === filters.type);

    if (filters.sort === 'A-Z') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (filters.sort === 'Z-A') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    setFiltered(result);
    setPage(0);
  }, [locations, filters.category, filters.type, filters.sort]);

  const pagedLocations = filtered.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <>
      <Header />
      <div className="search-page">
        <div className="breadcrumb">Home &gt; Search</div>

        <div className="filters">
          <input
            placeholder="Search keyword"
            value={filters.keyword}
            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
          />
          <select onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
            <option value="">Category</option>
            <option value="Food">Food</option>
            <option value="Parks">Parks</option>
            <option value="Hiking">Hiking</option>
          </select>
          <select onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
            <option value="">Type</option>
            <option value="View">View</option>
            <option value="Nightlife">Nightlife</option>
          </select>
          <select onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
            <option value="">Sort By</option>
            <option value="A-Z">A–Z</option>
            <option value="Z-A">Z–A</option>
          </select>
        </div>

        <div className="result-count">
          {filtered.length > 0
            ? `${page * pageSize + 1}–${Math.min((page + 1) * pageSize, filtered.length)} (${filtered.length} results)`
            : '0 results'}
        </div>

        <div className="results-grid">
          {pagedLocations.map((loc) => {
            const mediaArray = loc.media_url?.split(' ').filter(Boolean) || [];
            const firstImage = mediaArray.find((url) =>
              /\.(jpg|jpeg|png|gif|webp)$/i.test(url)
            );
            const displayUrl = firstImage || '/fallback.jpg';

            return (
              <div
                key={loc.location_id}
                className="location-card"
                onClick={() => navigate(`/location/${loc.location_id}`)}
              >
                <img src={displayUrl} alt={loc.name} />
                <div className="card-title">{loc.name}</div>
              </div>
            );
          })}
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
