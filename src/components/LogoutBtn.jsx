import authServiceInstance from "../AppwriteServices/authService";
import { useDispatch } from "react-redux";
import { logout } from "../store/AuthSlice";

function LogoutBtn() {
    const dispatch = useDispatch();

    const logoutHandler = async () => {
        try {
            await authServiceInstance.logOut();
            dispatch(logout());
        } catch (error) {
            alert(`Logout failed: ${error.message}`);
        }
    };

    return (
      <button
        className="flex items-center gap-2 px-3 py-2 text-[17px] font-bold text-gray-300  hover:bg-gray-700 italic rounded-lg transition-all duration-200 border border-gray-500"
        onClick={logoutHandler}
      >
        
        Log Out

        <svg
          className="w-5 h-5 rotate-3 ml-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.2}
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>

      </button>
    );
}

export default LogoutBtn;




