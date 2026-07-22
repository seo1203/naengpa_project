import { useState } from "react";
import Home from "./pages/Home";
import FoodAdd from "./pages/FoodAdd";
import FoodDetail from "./pages/FoodDetail";
import ChefHelper from "./pages/ChefHelper";

function App() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isChefOpen, setIsChefOpen] = useState(false); //
  const [selectedFood, setSelectedFood] = useState(null);

  const [foods, setFoods] = useState([
    { id: 1, name: "상추", date: "2026-07-01", place: "냉장" },
    { id: 2, name: "사과", date: "2026-07-02", place: "냉장" },
    { id: 3, name: "당근", date: "2026-07-18", place: "냉장" },
    { id: 4, name: "우유", date: "2026-07-15", place: "냉장" },
    { id: 5, name: "복숭아", date: "2026-07-16", place: "냉장" },
    { id: 6, name: "키위", date: "2026-07-19", place: "냉장" },
    { id: 7, name: "포도", date: "2026-07-25", place: "냉장" },
    { id: 8, name: "버섯", date: "2026-07-17", place: "냉장" },
    { id: 9, name: "양배추", date: "2026-07-30", place: "냉장" }, 
    { id: 10, name: "만두", date: "2026-09-01", place: "냉동" },
    { id: 11, name: "치킨", date: "2026-09-05", place: "냉동" },
    { id: 12, name: "아이스크림", date: "2026-09-20", place: "냉동" },
  ]);

  

  const handleAddFood = (newFood) => {
    setFoods((prevFoods) => [
      ...prevFoods,
      { ...newFood, id: Date.now() } // 고유 리액트 Key를 위한 id 부여
    ]);
  };

  const handleFoodClick = (food) => {
    setSelectedFood(food);
    setIsDetailOpen(true);
  };

  const handleSearch = (keyword) => {
    const food = foods.find(
      (item) => item.name === keyword.trim()
    );

    if (!food) {
      alert("등록되지 않은 식재료입니다. 먼저 식재료를 추가해주세요.");
      return;
    }

    setSelectedFood(food);
    setIsDetailOpen(true);
  };

  
  return (
    <>
      <Home
        foods={foods}
        onAddClick={() => setIsAddOpen(true)}
        onSearch={handleSearch}
        onFoodClick={handleFoodClick}
        onChefClick={() => setIsChefOpen(true)}
      />

      {isAddOpen && (
        <FoodAdd 
          onClose={() => setIsAddOpen(false)} 
          onAddFood={handleAddFood} 
        />
      )}

      {isDetailOpen && (
        <FoodDetail
          onClose={() => setIsDetailOpen(false)}
          food={selectedFood}
        />
      )}

      {isChefOpen && (
        <ChefHelper 
          onClose={() => setIsChefOpen(false)} 
        />
      )}
    </>
  );
}

export default App;
