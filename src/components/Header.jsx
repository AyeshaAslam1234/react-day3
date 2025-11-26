import { useUser } from "../context/UserContext";

const Header = () => {
  const { theme } = useUser();

  return (
    <header>
      <h2>React Day-3 Project</h2>
      <p>Current Theme: <strong> {theme} </strong> </p>
    </header>
  );
};

export default Header;
