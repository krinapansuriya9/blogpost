import { useNavigate } from "react-router-dom";
import "./Card.css";

function Card(props) {
  const nav = useNavigate();
   

  const handleNavigate = () => {
    nav(`/post/${props.id}`);
  };

  return (
    <div className="text">
      <img className="img" src={props.image} alt="post" />

      <div className="card-content">
        <h2 className="tit">{props.title}</h2>

        <p>
          {props.body?.length > 90
            ? props.body.slice(0, 90) + "..."
            : props.body}
        </p>

        <div className="buttoncontrol">
          <button className="btn" onClick={handleNavigate}>
            read more
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;