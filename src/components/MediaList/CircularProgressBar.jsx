const CircularProgressBar = () => {
  return (
    <div>
      <svg width="50px" height="50px">
        <circle
          r="20px"
          fill="red"
          cx="25px"
          cy="25px"
          stroke="white"
          strokeWidth="5px"
        />
        <circle
          r="20px"
          fill="red"
          cx="25px"
          cy="25px"
          stroke="green"
          strokeWidth="5px"
          strokeDasharray={125.65}
          strokeDashoffset={5}
        />
      </svg>
    </div>
  );
};
export default CircularProgressBar;
