import { NavLink } from "react-router-dom";
import './index.css'

function Index() {
    return (
        <div className="container">
            <NavLink to="/" className="link">Home</NavLink>
            <NavLink to="/table" className="link">Table</NavLink>
        </div>
    );
}

export default Index;