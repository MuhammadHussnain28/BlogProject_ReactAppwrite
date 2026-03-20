import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import Container from "./container/Container";
import Logo from "./Logo";
import LogoutBtn from "./LogoutBtn";

function Header() {
  const authStatus = useSelector((state) => state.auth.status); 
  console.log("authStatus: " , authStatus);
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
    {
      name: "LogIn",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "SignUp",
      slug: "/signup",
      active: !authStatus,
    },
  ];

  return (
    <header className="shadow-xl sticky top-0 z-50 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Container>
        <nav className="flex items-center justify-between py-2">
          {/* Logo */}
          <div>
            <Link 
              to="/" 
              className="brightness-200 flex items-center transition-opacity duration-200 hover:opacity-80"
            >
              <Logo width="80px" />
            </Link>
          </div>

          {/* Navigation Items */}
          <ul className="flex items-center gap-1">
            {navItems.map((eachItem) =>
              eachItem.active ? (
                <li key={eachItem.name}>
                  <button
                    onClick={() => navigate(eachItem.slug)}
                    className=" px-4 py-2 text-[17px] italic font-bold tracking-wide text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200"
                  >
                    {eachItem.name}
                  </button>
                </li>
              ) : null
            )}

            {authStatus && (
              <li className="ml-2">
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;





