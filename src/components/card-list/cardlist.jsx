import Card from "../card/card";
import "./cardlist.css";

const Cardlist = ({ arr }) => {
  return (
    <div className="card-list">
      {arr.map(({ name, email, id }, index) => (
        <Card name={name} key={`${name}-${index}`} email={email} id={id} />
      ))}
    </div>
  );
};

export default Cardlist;
