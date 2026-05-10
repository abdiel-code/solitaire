type MenuProps = {
  isMenuOpened: boolean;
  handleStartGame: () => void;
};

const Menu = ({ isMenuOpened, handleStartGame }: MenuProps) => {
  return (
    <div
      className={`w-full h-full bg-gray-700 items-center justify-center ${isMenuOpened ? "flex" : "hidden"} gap-4`}
    >
      <button
        className="cursor-pointer border-2 rounded py-2 px-4"
        onClick={() => handleStartGame()}
      >
        Start
      </button>
      <button className="cursor-pointer border-2 rounded py-2 px-4">
        Instructions
      </button>
    </div>
  );
};

export default Menu;
