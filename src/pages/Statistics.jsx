import "./Statistics.css";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

const Statistics = ({
  onClose,
  earthCount,
  eatCount,
}) => {

  const total = earthCount + eatCount;
  const earthPercent =
    total === 0 ? 0 : Math.round((earthCount / total) * 100);

  const eatPercent =
    total === 0 ? 0 : Math.round((eatCount / total) * 100);

  const data = {
    labels: ["지구야 미안해", "맛있게 먹었어요"],
    datasets: [
      {
        data:
          total === 0
            ? [1, 1]
            : [earthCount, eatCount],

        backgroundColor: [
          "#ff6b6b",
          "#4CAF50",
        ],

        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="statistics-page">
      <div className="statistics-card">

        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <h2>냉장고 리포트</h2>
        <div className="title-divider"></div>

        <div className="chart-box">
          <Doughnut data={data} />
        </div>

        <div className="record-list">

          <p>
            지구야 미안해 🌍 :
            <strong>
                {" "}
                {earthCount}회 ({earthPercent}%)
            </strong>
          </p>

          <p>
            맛있게 먹었어요 😋 :
            <strong>
                {" "}
                {eatCount}회 ({eatPercent}%)
            </strong>
          </p>

          <hr />

          <p>
            총 소비한 식재료 :
            <strong> {total}개</strong>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Statistics;