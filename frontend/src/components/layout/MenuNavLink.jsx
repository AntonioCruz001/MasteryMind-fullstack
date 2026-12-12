import { NavLink } from "react-router-dom";

export default function MenuNavLink({to, children, onClose}) {
    return <li className="w-full">
        <NavLink
            to={to}
            onClick={() => onClose(false)}
            className={({ isActive }) =>
                `block w-full px-1 py-1 rounded-sm transition-colors ${isActive
                    ? 'bg-brandNavActiveBg text-brandNavActiveText font-medium'
                    : 'hover:bg-brandNavHoverBg/50'
                }`
            }
        >
            {children}
        </NavLink>
    </li>
}