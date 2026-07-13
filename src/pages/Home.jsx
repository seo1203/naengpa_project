import { useState } from "react";
import "./Home.css";

// 상단 알림 아이템 (상추, 사과 등 D+ 아이템)
const AlertItem = ({ name, dDay }) => (
  <div className="fridge-item alert">
    <span className="icon status-alert">⚠️</span>
    <span className="item-name">{name}</span>
    <span className="d-day alert-text">{dDay}</span>
  </div>
);

// 일반 식재료 아이템 (냉장, 냉동용 D- 아이템)
const NormalItem = ({ name, dDay }) => (
  <div className="fridge-item normal">
    <span className="icon status-safe">✅</span>
    <span className="item-name">{name}</span>
    <span className="d-day safe-text">{dDay}</span>
  </div>
);

const Home = ({ onAddClick, onSearch }) => {
  const [searchText, setSearchText] = useState("");
  // 예시 데이터 (추후 API나 상태 관리로 확장 가능)
  const alertItems = [
    { id: 1, name: '상추', dDay: 'D+3' },
    { id: 2, name: '사과', dDay: 'D+2' },
    { id: 3, name: '당근', dDay: 'D+1' },
    { id: 4, name: '우유', dDay: 'D-DAY' },
  ];

  const fridgeItems = [
    { id: 1, name: '복숭아', dDay: 'D-3' },
    { id: 2, name: '키위', dDay: 'D-3' },
    { id: 3, name: '포도', dDay: 'D-5' },
    { id: 4, name: '버섯', dDay: 'D-5' },
    { id: 5, name: '양배추', dDay: 'D-7' },
  ];

  const freezerItems = [
    { id: 1, name: '만두', dDay: 'D-52' },
    { id: 2, name: '치킨', dDay: 'D-53' },
    { id: 3, name: '아이스크림', dDay: 'D-58' },
  ];

  return (
    <div className="fridge-app-container">
      {/* 1. 상단 바 (검색창 & 요리사 모자 아이콘) */}
      <header className="fridge-header">
        <div className="search-bar-container">
          <input
              type="text"
              className="search-bar"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
          />
          <span className="search-icon" onClick={() => onSearch(searchText)}>🔍</span>
        </div>
        <button className="recipe-btn">🧑‍🍳</button>
      </header>

      {/* 냉장고 내부를 형상화한 메인 스페이스 */}
      <main className="fridge-interior">
        
        {/* 2. 유통기한 임박/지남 경고 영역 */}
        <section className="alert-section">
          {alertItems.map(item => (
            <AlertItem key={item.id} name={item.name} dDay={item.dDay} />
          ))}
        </section>

        <hr className="fridge-shelf" />

        {/* 3. 냉장실 영역 */}
        <section className="fridge-section">
          <div className="section-badge">냉장</div>
          <div className="items-grid">
            {fridgeItems.map(item => (
              <NormalItem key={item.id} name={item.name} dDay={item.dDay} />
            ))}
          </div>
        </section>

        <hr className="fridge-shelf" />
        <hr className="fridge-shelf" />

        {/* 4. 냉동실 영역 */}
        <section className="freezer-section">
          <div className="section-badge">냉동</div>
          <div className="items-grid">
            {freezerItems.map(item => (
              <NormalItem key={item.id} name={item.name} dDay={item.dDay} />
            ))}
          </div>
        </section>
      </main>

      {/* 5. 하단 플로팅 버튼 (휴지통 & 추가) */}
      <footer className="fridge-footer">
        <button className="footer-btn delete-btn">🗑️</button>
        <button
          className="footer-btn add-btn"
          onClick={onAddClick}
        >
          ＋
        </button>
      </footer>
    </div>
  );
};

export default Home;