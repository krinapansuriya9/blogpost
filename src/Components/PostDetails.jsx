import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Navbar";
import Confirmation from "./Confirmation";
import "./PostDetails.css";

function PostDetails() {
  const { postid } = useParams();
  const navigate = useNavigate();
  const loginData=JSON.parse(localStorage.getItem('loginData'))

  const [showConfirm, setShowConfirm] = useState(false);

  const postData = JSON.parse(localStorage.getItem("postData")) || [];

  const filterData = postData.find(
    (item) => item.id === postid
  );

  
  const handleConfirmDelete = () => {
    const updatedData = postData.filter(
      (item) => item.id !== postid
    );

    localStorage.setItem("postData", JSON.stringify(updatedData));
    setShowConfirm(false);
    navigate("/");
  };

  return (
    <>
      

      <div className="container-post">
        <div className="post-image">
          <img src={filterData?.formData.file} alt="post" />
        </div>

        <div className="post-title">
          <h2>{filterData?.formData.text}</h2>
          <p>{filterData?.formData.body}</p>
          {loginData.role==='Admin'?(<>
          <div className="detail-buttons">
            <button className="btn">
              Edit
            </button>

            <button
              className="btn1"
              onClick={() => setShowConfirm(true)}
            >
              Delete
            </button>
          </div></>):<></>}
        </div>
      </div>

      {showConfirm && (
        <Confirmation
          title="Delete Post?"
          description="Are you sure you want to delete this post? This action cannot be undone."
          onClose={() => setShowConfirm(false)}
          onConfirm={handleConfirmDelete}
          confirmBtnText=""
        />
      )}
    </>
  );
}

export default PostDetails;
