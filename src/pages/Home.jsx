import { useState } from "react";
import "./Home.css";

import FoodAdd from "./FoodAdd";
import FoodDetail from "./FoodDetail";

// 상단 알림 아이템 (상추, 사과 등 D+ 또는 D-DAY 아이템)
const AlertItem = ({ name, dDay, onClick }) => (
  <div className="fridge-item alert" onClick={onClick} style={{ cursor: "pointer" }}>
    <span className="icon status-alert">⚠️</span>
    <span className="item-name">{name}</span>
    <span className="d-day alert-text">{dDay}</span>
  </div>
);

// 일반 식재료 아이템 (냉장, 냉동용 D- 아이템)
const NormalItem = ({ name, dDay, onClick}) => (
  <div className="fridge-item normal" onClick={onClick} style={{ cursor: "pointer" }}>
    <span className="icon status-safe">✅</span>
    <span className="item-name">{name}</span>
    <span className="d-day safe-text">{dDay}</span>
  </div>
);

// 💡 입력된 유통기한 날짜 문자열로 오늘 기준 D-Day를 계산하는 함수
const calculateDDay = (targetDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // 시간 단위를 맞추기 위해 초기화
  
  const target = new Date(targetDate);
  target.setHours(0, 0, 0, 0);

  const diffTime = target - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "D-DAY";
  if (diffDays < 0) return `D+${Math.abs(diffDays)}`;
  return `D-${diffDays}`;
};

const Home = ({
  onAddClick,
  onSearch,
  onFoodClick,
  foods = [],

  isAddOpen,
  isDetailOpen,

  selectedFood,

  onCloseAdd,
  onCloseDetail,

  onAddFood,
}) => {
  const [searchText, setSearchText] = useState("");

  const filteredFoods = foods.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const alertItems = filteredFoods.filter((item) => {
    const dDayStr = calculateDDay(item.date);
    return dDayStr === "D-DAY" || dDayStr.startsWith("D+");
  });

  const fridgeItems = filteredFoods.filter((item) => {
    const dDayStr = calculateDDay(item.date);
    return dDayStr.startsWith("D-") && item.place === "냉장";
  });

  const freezerItems = filteredFoods.filter((item) => {
    const dDayStr = calculateDDay(item.date);
    return dDayStr.startsWith("D-") && item.place === "냉동";
  });

  return (
    <div className="fridge-app-container">
      <header className="fridge-header">
        <div className="search-bar-container">
          <input
            type="text"
            className="search-bar"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="식재료 검색..."
          />
          <span className="search-icon" onClick={() => onSearch(searchText)}>🔍</span>
        </div>
        <button className="recipe-btn">🧑‍🍳</button>
      </header>

      <main className="fridge-interior">
        {/* 2. 유통기한 임박/지남 경고 영역 */}
        <section className="alert-section">
          {alertItems.map((item, index) => (
            <AlertItem 
              key={item.id || index} 
              name={item.name} 
              dDay={calculateDDay(item.date)} 
              onClick={() => onFoodClick(item)} // 💡 클릭 시 해당 item 전달
            />
          ))}
        </section>

        <hr className="fridge-shelf" />

        {/* 3. 냉장실 영역 */}
        <section className="fridge-section">
          <div className="section-badge">냉장</div>
          <div className="items-grid">
            {fridgeItems.map((item, index) => (
              <NormalItem 
                key={item.id || index} 
                name={item.name} 
                dDay={calculateDDay(item.date)} 
                onClick={() => onFoodClick(item)} // 💡 클릭 시 해당 item 전달
              />
            ))}
          </div>
        </section>

        <hr className="fridge-shelf" />

        {/* 4. 냉동실 영역 */}
        <section className="freezer-section">
          <div className="section-badge">냉동</div>
          <div className="items-grid">
            {freezerItems.map((item, index) => (
              <NormalItem 
                key={item.id || index} 
                name={item.name} 
                dDay={calculateDDay(item.date)} 
                onClick={() => onFoodClick(item)} // 💡 클릭 시 해당 item 전달
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="fridge-footer">
        <button className="footer-btn delete-btn">🗑️</button>
        <button className="footer-btn add-btn" onClick={onAddClick}>＋</button>
      </footer>
      {isAddOpen && (
        <FoodAdd
          onClose={onCloseAdd}
          onAddFood={onAddFood}
        />
      )}

      {isDetailOpen && (
        <FoodDetail
          onClose={onCloseDetail}
          food={selectedFood}
        />
      )}
    </div>
  );
};

export default Home;