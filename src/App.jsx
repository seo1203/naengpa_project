import { useState } from "react";
import Home from "./pages/Home";
import FoodAdd from "./pages/FoodAdd";
import FoodDetail from "./pages/FoodDetail";
import ChefHelper from "./pages/ChefHelper";
import Statistics from "./pages/Statistics";

function App() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isChefOpen, setIsChefOpen] = useState(false); //
  const [selectedFood, setSelectedFood] = useState(null);

  const [foods, setFoods] = useState([
    { id: 1, name: "상추", date: "2026-08-01", place: "냉장" },
    { id: 2, name: "사과", date: "2026-08-02", place: "냉장" },
    { id: 3, name: "당근", date: "2026-08-18", place: "냉장" },
    { id: 4, name: "우유", date: "2026-07-27", place: "냉장" },
    { id: 5, name: "복숭아", date: "2026-08-16", place: "냉장" },
    { id: 6, name: "키위", date: "2026-08-19", place: "냉장" },
    { id: 7, name: "포도", date: "2026-07-25", place: "냉장" },
    { id: 8, name: "버섯", date: "2026-08-17", place: "냉장" },
    { id: 9, name: "양배추", date: "2026-08-15", place: "냉장" }, 
    { id: 10, name: "만두", date: "2026-09-01", place: "냉동" },
    { id: 11, name: "치킨", date: "2026-09-05", place: "냉동" },
    { id: 12, name: "아이스크림", date: "2026-09-20", place: "냉동" },
  ]);

  const [earthCount, setEarthCount] = useState(0);
  const [eatCount, setEatCount] = useState(0);  
  const [isStatisticsOpen, setIsStatisticsOpen] = useState(false);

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

  const handleDeleteFood = (id, type) => {
    if (type === "earth") {
      setEarthCount((prev) => prev + 1);
    } else if (type === "eat") {
      setEatCount((prev) => prev + 1);
    }

    setFoods((prevFoods) =>
      prevFoods.filter((food) => food.id !== id)
    );

    setIsDetailOpen(false);
  };

  const sortedFoods = [...foods].sort((a, b) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dateA = new Date(a.date);
    dateA.setHours(0, 0, 0, 0);

    const dateB = new Date(b.date);
    dateB.setHours(0, 0, 0, 0);

    // 오늘까지 남은 일수
    const diffA = Math.ceil((dateA - today) / (1000 * 60 * 60 * 24));
    const diffB = Math.ceil((dateB - today) / (1000 * 60 * 60 * 24));

    // 남은 일수가 적은 순으로 정렬
    return diffA - diffB;
  });

  
  return (
    <>
      <Home
        foods={sortedFoods}
        onAddClick={() => setIsAddOpen(true)}
        onSearch={handleSearch}
        onFoodClick={handleFoodClick}
        onChefClick={() => setIsChefOpen(true)}
        onStatisticsClick={() => setIsStatisticsOpen(true)}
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
          onDelete={handleDeleteFood}
        />
      )}

      {isChefOpen && (
        <ChefHelper 
          onClose={() => setIsChefOpen(false)} 
        />
      )}

      {isStatisticsOpen && (
        <Statistics
          onClose={() => setIsStatisticsOpen(false)}
          earthCount={earthCount}
          eatCount={eatCount}
        />
      )}
    </>
  );
}

export default App;
