import { useState } from "react";
import Home from "./pages/Home";
import FoodAdd from "./pages/FoodAdd";
import FoodDetail from "./pages/FoodDetail";

function App() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const foods = [
    { name: "상추", date: "2026-07-20", place: "냉장" },
    { name: "사과", date: "2026-07-22", place: "냉장" },
    { name: "당근", date: "2026-07-18", place: "냉장" },
    { name: "우유", date: "2026-07-15", place: "냉장" },
    { name: "복숭아", date: "2026-07-16", place: "냉장" },
    { name: "키위", date: "2026-07-19", place: "냉장" },
    { name: "포도", date: "2026-07-25", place: "냉장" },
    { name: "버섯", date: "2026-07-17", place: "냉장" },
    { name: "양배추", date: "2026-07-30", place: "냉장" },
    { name: "만두", date: "2026-09-01", place: "냉동" },
    { name: "치킨", date: "2026-09-05", place: "냉동" },
    { name: "아이스크림", date: "2026-09-20", place: "냉동" },
  ]
  const [selectedFood, setSelectedFood] = useState(null)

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
        onAddClick={() => setIsAddOpen(true)}
        onSearch={handleSearch}
      />

      {isAddOpen && (
        <FoodAdd onClose={() => setIsAddOpen(false)} />
      )}

      {isDetailOpen && (
        <FoodDetail
          onClose={() => setIsDetailOpen(false)}
          food={selectedFood}
        />
      )}
    </>
  );
}

export default App;
