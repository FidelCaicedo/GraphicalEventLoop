import Image from "next/image";

export default function Home() {
  return (
    <div className="PrincipalDiv">
      <div className="LeftSideBar">
          <div className="Codecontainer"></div>
          <div className="TerminalContainer"></div>
      </div>
      <div className="RightSideContainer">
        <div className="Call Stack Container"></div>
        <div className="Queue Containers">
          <div className="Event loop loader"></div>
          <div className="queue task and microtask"></div>
        </div>
      </div>
    </div>
  );
}
