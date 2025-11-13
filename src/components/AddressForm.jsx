import React, { useState } from "react";
import { fetchPincodeDetails } from "../api/pincode";
import { saveData, getData } from "../utils/storage";

const AddressForm = () => {
  const [pin, setPin] = useState("");
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!pin || pin.length < 6) {
      alert("Enter valid 6-digit PIN");
      return;
    }
    setLoading(true);
    const data = await fetchPincodeDetails(pin);
    setLoading(false);
    if (!data) {
      alert("No data found");
      return;
    }
    if (data.Status !== "Success" || !data.PostOffice) {
      alert("No post offices found for this PIN");
      setOptions([]);
      return;
    }
    setOptions(data.PostOffice);
  };

  const handleSelect = (selected) => {
    // Save address with some extra field
    const existing = getData("addresses") || [];
    const addr = { id: Date.now(), pincode: pin, ...selected, extra: "" };
    saveData("addresses", [addr, ...existing]);
    alert("Address saved!");
    setOptions([]);
    setPin("");
  };

  return (
    <div className="card">
      <h3>Address (PIN code lookup)</h3>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          className="input"
          placeholder="Enter PIN Code"
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, ""))}
        />
        <button onClick={handleSearch}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {options && options.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <small>Select an address from the list</small>
          {options.map((o) => (
            <div
              key={o.Name}
              className="note"
              style={{ cursor: "pointer" }}
              onClick={() => handleSelect(o)}
            >
              <strong>{o.Name}</strong>
              <br />
              {o.Block || ""} {o.District ? `, ${o.District}` : ""}{" "}
              {o.State ? `, ${o.State}` : ""}
              <div>
                <small>Delivery Status: {o.DeliveryStatus}</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddressForm;
