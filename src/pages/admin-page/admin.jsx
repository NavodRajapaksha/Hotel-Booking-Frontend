import { Link, Route } from "react-router-dom";
import { CiBookmarkCheck } from "react-icons/ci";
import { MdOutlineCategory, MdOutlineFeedback, MdOutlineRoom } from "react-icons/md";
import { FiCheck, FiUser } from "react-icons/fi";

export default function AdminPage() {
    return (
        <div className="w-full max-h-[100vh] overflow-hidden flex">
            <div className="w-[20%] bg-blue-400 h-[100vh] flex flex-column">
                <div classname="text-white text-[30px] hover:font-bold flex justify-center items-center gap-2">
                    <CiBookmarkCheck />
                    <Link to="/admin/booking">Bookings</Link>
                </div>
                <div classname="text-white text-[30px] hover:font-bold flex justify-center items-center gap-2">
                    <MdOutlineCategory />
                    <Link to="/admin/Categories">Categories</Link>
                </div>
                <div classname="text-white text-[30px] hover:font-bold flex justify-center items-center gap-2">
                    <MdOutlineRoom />
                    <Link to="/admin/rooms">Rooms</Link>
                </div>
                <div classname="text-white text-[30px] hover:font-bold flex justify-center items-center gap-2">
                    <FiUser />
                    <Link to="/admin/users">Users</Link>
                </div>
                <div classname="text-white text-[30px] hover:font-bold flex justify-center items-center gap-2">
                    <MdOutlineFeedback />
                    <Link to="/admin/feedback">Feedback</Link>
                </div>
                <div classname="text-white text-[30px] hover:font-bold flex justify-center items-center gap-2">
                    <FiCheck />
                    <Link to="/admin/Gallery">Gallery-Items</Link>
                </div>
            </div>
            <div className="w-[80%] overflow-y-scroll max-h-[100vh] bg-blue-900 h-[100vh] flex">
                <Route path="/*">
                    <Route path="/booking" element={<div>Bookings</div>} />
                    <Route path="/Categories" element={<div>Categories</div>} />
                    <Route path="/rooms" element={<div>Rooms</div>} />
                    <Route path="/users" element={<div>Users</div>} />
                    <Route path="/feedback" element={<div>Feedback</div>} />
                    <Route path="/Gallery" element={<div>Gallery-Items</div>} />
                </Route>
            </div>
        </div>
    )
}