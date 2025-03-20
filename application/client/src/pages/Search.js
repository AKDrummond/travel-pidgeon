import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SearchPage = () => {
  const [locations, setLocations] = useState([]);
  const [topLocations, setTopLocations] = useState([]);
  const [offset, setOffset] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [filters, setFilters] = useState({
    tags: '', location: '', date: '', text: '', category: '', type: '', sortBy: '',
  });
  const limit = 50;

  const fetchLocations = async () => {
    try {
      const response = await axios.get('/api/search', { params: { ...filters, offset, limit } });
      if (response.status === 200) {
        setLocations(offset === 0 ? response.data.locations : [...locations, ...response.data.locations]);
        setTotalResults(response.data.total);
      }
    } catch (error) {
      alert('Error fetching locations');
    }
  };

  const fetchTopLocations = async (period) => {
    setSelectedPeriod(period);
    try {
      const response = await axios.get(`/api/home/top-locations?period=${period}`);
      if (response.status === 200) {
        setTopLocations(response.data.locations);
      }
    } catch (error) {
      alert('Error fetching top locations');
    }
  };

  useEffect(() => {
    fetchLocations();
    fetchTopLocations(selectedPeriod);
  }, [offset]);

  const applyFilters = () => {
    setOffset(0);
    fetchLocations();
  };

  const navigateToLocation = (id) => window.location.href = `/locations/${id}`;

  const updateFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center bg-gray-800 text-white p-4 rounded-lg">
        <div className="cursor-pointer font-bold text-lg" onClick={() => window.location.href='/home'}>Logo</div>
        <div className="cursor-pointer rounded-full bg-blue-500 p-2" onClick={() => window.location.href='/profile'}>PP</div>
      </div>

      <div className="flex justify-between my-5">
        <div className="w-3/4">
          <div className="mb-4 text-sm text-gray-700">
            <a href="/home" className="text-blue-600 hover:underline">Home</a> &gt; Search
          </div>
          <div className="bg-white p-4 rounded shadow-lg flex gap-2 items-center mb-4">
            <input className="p-2 border rounded flex-1" placeholder="Tags" name="tags" onChange={updateFilter}/>
            <input className="p-2 border rounded flex-1" placeholder="Latitude,Longitude" name="location" onChange={updateFilter}/>
            <input className="p-2 border rounded flex-1" placeholder="Date" name="date" onChange={updateFilter}/>
            <input className="p-2 border rounded flex-1" placeholder="Text" name="text" onChange={updateFilter}/>
            <select className="p-2 border rounded flex-1" name="category" onChange={updateFilter}>
              <option value="">Category</option>
              <option>Entertainment</option>
              <option>Food</option>
              <option>Hiking</option>
              <option>Parks</option>
            </select>
            <select className="p-2 border rounded flex-1" name="type" onChange={updateFilter}>
              <option value="">Type</option>
              <option>Night</option>
              <option>Day</option>
            </select>
            <select className="p-2 border rounded flex-1" name="sortBy" onChange={updateFilter}>
              <option value="">Sort By</option>
              <option>Latest</option>
              <option>Most Liked</option>
            </select>
            <button className="p-2 bg-blue-500 text-white rounded" onClick={applyFilters}>Filter</button>
          </div>
          <div className="my-2 text-gray-700 font-semibold">{`Showing ${locations.length} of ${totalResults} results`}</div>

          <div className="grid grid-cols-5 gap-4">
            {locations.map((loc) => (
              <div key={loc.id} className="bg-white rounded shadow-lg cursor-pointer overflow-hidden" onClick={() => navigateToLocation(loc.id)}>
                <img src={loc.media_url} alt={loc.name} className="w-full h-32 object-cover" />
                <div className="p-2">
                  <div className="font-semibold text-sm">{loc.name}</div>
                  <div className="flex justify-between text-xs">
                    <span className="text-green-600">{loc.type}</span>
                    <span>{loc.distance} mi</span>
                    <span className="text-yellow-500">★ {loc.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {locations.length < totalResults && (
            <div className="text-center my-5">
              <button className="bg-blue-500 text-white py-2 px-5 rounded" onClick={() => setOffset(offset + limit)}>Next</button>
            </div>
          )}
        </div>

        <div className="w-1/4 ml-5 bg-white p-4 rounded shadow-lg">
          <div className="flex justify-around mb-3 border-b pb-2">
            {['week','month','all'].map(period => (
              <button key={period} onClick={() => fetchTopLocations(period)} className={`p-2 rounded ${selectedPeriod === period ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
          {topLocations.map((loc, idx) => (
            <div key={loc.id} className="flex items-center gap-2 my-2 cursor-pointer" onClick={() => navigateToLocation(loc.id)}>
              <img src={loc.media_url} alt={loc.name} className="h-12 w-12 rounded" />
              <span className="text-sm font-semibold">{idx+1}. {loc.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
