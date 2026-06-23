import { useSelector, useDispatch } from "react-redux";
import { signOut } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import "./home.css";
import Swal from "sweetalert2";
const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

const handleLogout = () => {
  Swal.fire({
    title: "Are you sure?",
    text: "You will be logged out.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, Logout",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      dispatch(signOut());

      Swal.fire({
        title: "Logged Out!",
        text: "You have been logged out successfully.",
        icon: "success",
      }).then(() => {
        navigate("/signin");
      });
    }
  });
};

  return (
    <div className="home-container">
        <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Home Page</h1>

      {user ? (
        <>
          <h2>Welcome, {user.name}!</h2>
          <p>Email: {user.email}</p>

          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <h2>No user is logged in.</h2>
          <button onClick={() => navigate("/signin")}>
            Go to Sign In
          </button>
        </>
      )}
    </div>
    </div>
  );
};

export default Home;