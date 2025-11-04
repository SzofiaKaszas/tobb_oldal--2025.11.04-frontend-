import { NavLink } from "react-router";

export function Nav() {
  return (
    <nav>
      <NavLink to='/main'>Föoldal</NavLink>
      <NavLink to='/products'>Termékek</NavLink>
      <NavLink to='/about'>Rólunk</NavLink>
    </nav>
  );
}
