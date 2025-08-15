import "./searchbox.css";
const SearchBox = ({ onChangeHandler }) => {
  return (
    <div className="search-box">
      <input
        type="text"
        className="search-box"
        placeholder="search here"
        onChange={onChangeHandler}
      />
    </div>
  );
};

export default SearchBox;
