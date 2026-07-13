import "./FoodAdd.css";
import { useState } from "react";

const FoodAdd = ({ onClose }) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");

  const handleAdd = () => {
    console.log({
      name,
      date,
      place,
    });

    alert("식재료가 추가되었습니다.");
  };

  return (
    <div className="add-page">
      <div className="add-card">

        <h2>식재료 추가하기</h2>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <label>식재료</label>
        <input
          type="text"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <label>유통기한</label>
        <input
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
        />

        <label>보관위치</label>
        <input
          type="text"
          value={place}
          onChange={(e)=>setPlace(e.target.value)}
        />

        <button className="add-button" onClick={handleAdd}>
          추가
        </button>

      </div>
    </div>
  );
};

export default FoodAdd;