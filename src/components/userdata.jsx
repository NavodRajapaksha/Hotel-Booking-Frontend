function UserTag(props) {
    

    return (
        <div className="absolute right-0 flex cursor-pointer">
            <img 
            className="rounded-full w-[50px] h-[75px] m-[75px]"
            src="user-avatar.jpg" alt="User Avatar" />
            <span className="text-white ml-[5px] text-xl">{props.name}</span>
        </div>
    )
}

export default UserTag