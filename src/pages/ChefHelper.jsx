import './ChefHelper.css';

export default function ChefHelper({ onClose, onSelectMenu }) {
  const handleMenuClick = (menuName, url) => {
    alert(`${menuName} 페이지로 이동합니다.`);

    if (onSelectMenu) {
      onSelectMenu(menuName);
    }

    if (url) {
      window.location.href = url;
    }

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* 닫기 버튼 */}
        <button className="modal-close-btn" onClick={onClose}>
          ✕
        </button>

        <h2 className="modal-title">도와주세요! 쉐프님</h2>

        {/* 메뉴 리스트 */}
        <div className="modal-menu-list">
          <button
            type="button"
            className="menu-btn"
            onClick={() =>
              handleMenuClick(
                "만개의 레시피",
                "https://www.10000recipe.com/index.html"
              )
            }
          >
            만개의 레시피
          </button>
          <button
            type="button"
            className="menu-btn"
            onClick={() =>
              handleMenuClick(
                "영양정보 찾아보기",
                "https://various.foodsafetykorea.go.kr/nutrient/general/food/firstList.do"
              )
            }
          >
            영양정보 찾아보기
          </button>
          <button
            type="button"
            className="menu-btn"
            onClick={() =>
              handleMenuClick(
                "식품 안전 섭취 가이드",
                "https://www.foodsafetykorea.go.kr/guide/"
              )
            }
          >
            식품 안전 섭취 가이드
          </button>
        </div>

        {/* 아바타 이미지 (클릭 이벤트 완전 차단) */}
        <div
          className="chef-avatar-wrapper"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src="/chef-avatar.png"
            alt="Chef Avatar"
            className="chef-avatar-img"
          />
        </div>
      </div>
    </div>
  );
}