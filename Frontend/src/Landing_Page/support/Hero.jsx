export default function Hero() {
  return (
    <div className="w-full lg:px-40 px-5 bg-gray-100 h-53">
      <div className="flex w-full justify-between pt-8">
        <div>
          <h1 className="text-2xl md:text-4xl text-gray-700 font-bold ">Support Portal</h1>
        </div>
        <div>
          <button className="zerodha-btn text-sm w-30 md:text-base md:w-35 m-0">My tickets</button>
        </div>
      </div>

      <div className="py-10 relative">
        <i className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 opacity-70 fa-solid fa-magnifying-glass"></i>

        <input
          className="w-full py-4 pl-12 bg-white shadow-sm focus:outline-0 focus:shadow-md border-gray-400 rounded"
          placeholder="Eg: How do I open my account, How do i active F&O..."
          type="text"
        />
      </div>
    </div>
  );
}
