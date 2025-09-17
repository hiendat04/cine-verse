import { faMagnifyingGlass, faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function App() {
  return (
    <div>
      <header className="flex h-14 items-center justify-between bg-slate-950 px-8 text-white">
        <div className="flex items-center gap-4">
          <img src="./netflix.png" className="w-16 sm:w-28" />
          <a href="#">Movie</a>
          <a href="#">TV Series</a>
        </div>
        <div>
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="cursor-pointer"
          />
        </div>
      </header>
      <div>
        <img src="" />
        <div>
          <p>Inside Out 2</p>
          <div>
            <p>PG 13</p>
            <p>2024-06-11</p>
          </div>
          <div>
            <p>Overview</p>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. At,
              commodi nihil. Eveniet placeat est laborum repellendus explicabo,
              porro doloremque deserunt obcaecati sequi dolore dolores libero
              dicta expedita quidem tenetur iusto.
            </p>
          </div>
          <div>
            <button>
              <FontAwesomeIcon icon={faPlay} />
              Trailer
            </button>
            <button>Details</button>
          </div>
        </div>
      </div>
      <div>
        <ul>
          <li className="h-0.5 w-4 cursor-pointer bg-slate-600"></li>
          <li className="h-0.5 w-4 cursor-pointer bg-slate-600"></li>
          <li className="h-0.5 w-4 cursor-pointer bg-slate-600"></li>
          <li className="h-0.5 w-4 cursor-pointer bg-slate-600"></li>
        </ul>
      </div>
    </div>
  );
}

export default App;
