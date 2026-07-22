import "./FoodAdd.css";
import { useState } from "react";

const FoodAdd = ({ onClose, onAddFood }) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("냉장");


  const handleAdd = () => { //입력 안된 정보 있을 떄 안내용임
    if (!name || !date) {
      alert("식재료 이름과 유통기한을 입력해주세요!");
      return;
    }
      if (onAddFood) {
      onAddFood({
        name,
        date,
        place, // "냉장" 또는 "냉동"
      });
    }

    alert("식재료가 추가되었습니다.");
    onClose(); // 입력창 닫기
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
          placeholder="예: 삼겹살"
        />

        <label>유통기한</label>
        <input
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
        />

        <label>보관위치</label>
        <div className="radio-group" style={{ display: "flex", gap: "15px", margin: "10px 0" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
            <input
              type="radio"
              value="냉장"
              checked={place === "냉장"}
              onChange={(e) => setPlace(e.target.value)}
            />
            냉장
          </label>
          
          <label style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
            <input
              type="radio"
              value="냉동"
              checked={place === "냉동"}
              onChange={(e) => setPlace(e.target.value)}
            />
            냉동
          </label>
        </div>

        <button className="add-button" onClick={handleAdd}>
          추가
        </button>

      </div>
    </div>
  );
};

export default FoodAdd;