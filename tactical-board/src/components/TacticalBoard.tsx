import "./TacticalBoard.css";

export default function TacticalBoard() {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <div className="relative w-[100%] max-w-[1000px] aspect-[105/68] bg-green-700 border-2 border-gray-800">
        {/* Center line */}
        <div className="absolute top-0 left-1/2 h-full border-l-2 border-white -translate-x-1/2" />

        {/* Center circle */}
        <div className="absolute inset-1/2 w-[16.5%] aspect-square border-2 border-white -translate-x-1/2 -translate-y-1/2 rounded-full"></div>

        <div className="absolute left-0 top-1/2 w-[16.36%] h-[62.86%] border-2 border-white -translate-y-1/2"></div>

        <div className="absolute right-0 top-1/2 w-[16.36%] h-[62.86%] border-2 border-white -translate-y-1/2"></div>

        <div className="absolute left-0 top-1/2 w-[5.45%] h-[17.14%] border-2 border-white -translate-y-1/2"></div>

        <div className="absolute right-0 top-1/2 w-[5.45%] h-[17.14%] border-2 border-white -translate-y-1/2"></div>

        {/* Left penalty arc */}
        <div
          className="absolute border-2 border-white w-[9%] aspect-square rounded-full -translate-y-1/2"
          style={{
            left: "11.7%", // Aligns with penalty box edge
            top: "50%",
            clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)", // show only right half
          }}
        />

        {/* Right penalty arc */}
        <div
          className="absolute border-2 border-white w-[9%] aspect-square rounded-full -translate-y-1/2"
          style={{
            right: "11.7%", // Aligns with penalty box edge
            top: "50%",
            clipPath: "polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%)", // show only left half
          }}
        />
        {/* Corners */}
        <div className="absolute top-0 left-0 w-[1.45%] h-[1.45%] border-2 border-white rounded-full border-r-0 border-b-0" />
        <div className="absolute top-0 right-0 w-[1.45%] h-[1.45%] border-2 border-white rounded-full border-l-0 border-b-0" />
        <div className="absolute bottom-0 left-0 w-[1.45%] h-[1.45%] border-2 border-white rounded-full border-r-0 border-t-0" />
        <div className="absolute bottom-0 right-0 w-[1.45%] h-[1.45%] border-2 border-white rounded-full border-l-0 border-t-0" />

        {/* Players */}
        {/* {players.map((p, i) => (
          <Player key={i} {...p} />
        ))} */}
      </div>
    </div>
  );
}
