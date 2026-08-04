import { useState, useEffect } from "react";
import "./FoodDetail.css";

const FoodDetail = ({ onClose, food, onDelete }) => {
    const [name, setName] = useState("");
    const [date, setDate] = useState("");
    const [place, setPlace] = useState("");

    useEffect(() => {
        if (food) {
            setName(food.name);
            setDate(food.date);
            setPlace(food.place);
        }
    }, [food]);

    const handleDelete = () => {
        alert(`${name}를 삭제했습니다. 😢`);
        onDelete(food.id, "earth");
    };

    const handleEat = () => {
        alert(`${name} 맛있게 드셨나요? 완료 처리를 합니다. 😋`);
        onDelete(food.id, "eat");
    };

    return (
        <div className="detail-page">
            <div className="detail-card">
                <h2>식재료 정보</h2>
                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✕
                </button>

                <label>식재료</label>
                <input 
                    type="text"
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                />

                <label>유통기한</label>
                <input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                />

                <label>보관위치</label>

                <div className="radio-group">
                    <label>
                        <input
                        type="radio"
                        value="냉장"
                        checked={place === "냉장"}
                        onChange={(e) => setPlace(e.target.value)}
                        />
                        냉장
                    </label>

                    <label>
                        <input
                        type="radio"
                        value="냉동"
                        checked={place === "냉동"}
                        onChange={(e) => setPlace(e.target.value)}
                        />
                        냉동
                    </label>
                </div>

                <button className="trash" onClick={handleDelete}>
                    지구야 미안해
                </button>

                <button className="eat" onClick={handleEat}>
                    맛있게 먹었어요!
                </button>
            </div>
        </div>
    );
};

export default FoodDetail;
