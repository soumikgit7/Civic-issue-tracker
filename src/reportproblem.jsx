import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { OpenStreetMapProvider, GeoSearchControl } from "leaflet-geosearch";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";

export default function ReportProblem({ onSubmitReport, editingReport, userArea }) {
    const [image, setImage] = useState(editingReport?.image || null);
    const [problemType, setProblemType] = useState(editingReport?.title || "");
    const [description, setDescription] = useState(editingReport?.description || "");
    const [location, setLocation] = useState(editingReport?.locationCoords || [28.61, 77.21]);

    useEffect(() => {
        if (!editingReport && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => setLocation([pos.coords.latitude, pos.coords.longitude]),
                () => {},
                { enableHighAccuracy: true }
            );
        }
    }, [editingReport]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!problemType || !description) {
            alert("Please fill all fields");
            return;
        }

        const newReport = {
            title: problemType,
            description,
            location: `Lat: ${location[0]}, Lng: ${location[1]}`,
            locationCoords: location,
            status: editingReport?.status || "Pending",
            date: new Date().toISOString().split("T")[0],
            image,
            area: editingReport?.area || userArea,
            upvotes: editingReport?.upvotes || 0
        };

        onSubmitReport(newReport);
        setProblemType("");
        setDescription("");
        setImage(null);
    };

    function LocationMarker() {
        useMapEvents({
            click(e) {
                setLocation([e.latlng.lat, e.latlng.lng]);
            },
        });
        return (
            <Marker
                position={location}
                draggable
                eventHandlers={{
                    dragend: (e) => {
                        const pos = e.target.getLatLng();
                        setLocation([pos.lat, pos.lng]);
                    },
                }}
            />
        );
    }

    function MapWithSearch() {
        const map = useMapEvents({});
        useEffect(() => {
            const provider = new OpenStreetMapProvider();
            const searchControl = new GeoSearchControl({
                provider,
                showMarker: false,
                retainZoomLevel: true,
                animateZoom: true,
                autoClose: true,
                searchLabel: "Enter address...",
            });
            map.addControl(searchControl);
            map.on("geosearch/showlocation", (result) => {
                const { x, y } = result.location;
                setLocation([y, x]);
                map.setView([y, x], 16);
            });
        }, [map]);
        return null;
    }

    return (
        <div className="report-problem-container">
            <h2>{editingReport ? "Edit Report" : "Report a Problem"}</h2>
            <form onSubmit={handleSubmit}>
                <input type="file" accept="image/*" onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))} />
                {image && <img src={image} width="150" alt="Preview" />}
                <select value={problemType} onChange={(e) => setProblemType(e.target.value)}>
                    <option value="">Select problem</option>
                    <option value="pothole">Pothole</option>
                    <option value="streetlight">Streetlight Issue</option>
                    <option value="garbage">Garbage Overflow</option>
                    <option value="other">Other</option>
                </select>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the issue..." />
                <MapContainer center={location} zoom={13} style={{ height: "300px" }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <LocationMarker />
                    <MapWithSearch />
                </MapContainer>
                <button type="submit">{editingReport ? "Update Report" : "Submit"}</button>
            </form>
        </div>
    );
}
