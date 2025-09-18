const CircularProgressBar = ({ percent = 50 }) => {
  return (
    <div>
      <svg width="50px" height="50px">
        <circle r="20px" cx="25px" cy="25px" stroke="white" strokeWidth="5px" />
        <circle
          r="20px"
          cx="25px"
          cy="25px"
          stroke="green"
          strokeWidth="5px"
          strokeDasharray={125.65}
          strokeDashoffset={125.65 * (1 - percent / 100)}
          transform="rotate(-90)"
          style={{ transformOrigin: "center" }}
          strokeLinecap="round"
          fill="none"
        />
        <text
          fill="white"
          x="25px"
          y="25px"
          fontSize="20px"
          alignmentBaseline="middle"
          textAnchor="middle"
        >
          {percent}
        </text>
      </svg>
    </div>
  );
};
export default CircularProgressBar;
