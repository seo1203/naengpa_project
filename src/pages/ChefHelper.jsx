import './ChefHelper.css';

export default function ChefHelper({ onClose, onSelectMenu }) {
  const handleMenuClick = (menuName) => {
    if (onSelectMenu) {
      onSelectMenu(menuName);
    } else {
      alert(`${menuName} 기능으로 이동합니다.`);
    }
    onClose(); // 메뉴 클릭 후 모달 닫기
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* 닫기 버튼 */}
        <button className="modal-close-btn" onClick={onClose}>
          ✕
        </button>

        <h2 className="modal-title">도와주세요! 쉐프님</h2>
        <div className="title-divider"></div>

        {/* 메뉴 리스트 */}
        <div className="modal-menu-list">
          <button className="menu-btn" onClick={() => handleMenuClick("레시피 추천")}>
            레시피 추천
          </button>
          <button className="menu-btn" onClick={() => handleMenuClick("올바른 보관법")}>
            올바른 보관법
          </button>
          <button className="menu-btn" onClick={() => handleMenuClick("상함 여부 판단법")}>
            상함 여부 판단법
          </button>
        </div>

        {/* 아바타 이미지 */}
        <div className="chef-avatar-wrapper">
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