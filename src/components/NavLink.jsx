import { Link } from "react-router-dom";

/* Section link: a plain #anchor on the home page, a router link from other pages */
export default function NavLink({ page, to, children, ...rest }) {
  if (to.startsWith("#")) {
    return page === "home" ? <a href={to} {...rest}>{children}</a> : <Link to={"/" + to} {...rest}>{children}</Link>;
  }
  return <Link to={to} {...rest}>{children}</Link>;
}
