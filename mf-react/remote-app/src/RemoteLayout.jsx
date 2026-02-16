import { Link, Outlet } from "react-router-dom";

function RemoteLayout() {
  return (
    <>
      <nav>
        <Link to="/todos">Home</Link> |{" "}
        <Link to="/todos/about">About</Link>
      </nav>

      <Outlet />
    </>
  );
}

export default RemoteLayout;
