import UserTag from "./userdata"

function Header() {

    return (
        <header className="w-full bg-blue-500 flex h-[100px] relative items-center">
            <h1 className="text-white text-[30px] p-[10px]">Hotel Management System</h1>

            <UserTag imageLink="" name="testing"/>
        </header>
    )
}

export default Header