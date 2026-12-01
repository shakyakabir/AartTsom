interface BookModalProps {
  handleOnClose?: () => void;
}
const BookModal = ({ handleOnClose }: BookModalProps) => {
  return (
    <div className="text-white flex flex-col gap-4">
      <div className=" flex justify-between">
        <h3 className="text-black font-bold">Booking </h3>
        <p
          className="text-black font-bold hover:text-red-600 cursor-pointer"
          onClick={handleOnClose}
        >
          X
        </p>
      </div>
      <input
        type="email"
        className="text-black border border-black bg-white rounded-xl p-2"
        name="email"
        placeholder="Enter yout email"
      />
      <input
        type="email"
        className="text-black border border-black bg-white rounded-xl p-2"
        name="email"
        placeholder="Enter yout email"
      />
    </div>
  );
};
export default BookModal;
