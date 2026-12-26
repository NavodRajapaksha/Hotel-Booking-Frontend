import Header from "../../components/header";

export default function HomePage() {
    return (
        <>
        <Header />
      <div className="w-full h-screen bg-blue-900 relative">

        <div className="border border-white bg-white h-[100px] w-[700px] rounded-lg flex flex-column items-center justify-center">
          <input type="date" />

          <input type="date" />

          <select name="" id="">
            <option value="">Select Room Type</option>
            <option value="">Single</option>
            <option value="">Double</option>
            <option value="">Suite</option>
          </select>
          <button>Book Now</button>

          <h1 className="text-white text=[50px] p-[10px]">
            Welcome to the Hotel Management System
          </h1>

        </div>
      </div>
        </>
    )
}