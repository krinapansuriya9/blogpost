import Card from "../Components/Card";
import { useContext, useEffect, useState } from "react";
import Confirmation from "../Components/Confirmation";
import { useNavigate } from "react-router-dom";
import ExplorePosts from "../Components/ExplorePosts"; 
import Modecontext from "../Context/Modecontext";
import { FaAngleDoubleUp } from "react-icons/fa";

function Homepage() {
  const [posts, setPosts] = useState([]);
  const ctx = useContext(Modecontext);
  const [showModal, setShowModal] = useState(false);
  const [selectIndex, setSelectIndex] = useState(null);

  const nav = useNavigate();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("postData")) || [];
    setPosts(storedPosts);
  }, []);

  const openDeleteModal = (index) => {
    setSelectIndex(index);
    setShowModal(true);
  };

  const confirmDelete = () => {
    const updatePostData = posts.filter((_, i) => i !== selectIndex);
    setPosts(updatePostData);
    localStorage.setItem("postData", JSON.stringify(updatePostData));
    setShowModal(false);
  };

  const handleEdit = (id) => {
    nav("/CreatePost", { state: { id } });
  };

  return (
    <div id="top" style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Home Page ⛪</h1>

      <div className={`cardDataList ${ctx.mode === "dark" ? "nav-dark" : "nav-light"}`}>
        {posts
          .filter((post) => post.formData)
          .map((post, index) => (
            <Card
              key={post.id}
              image={post.formData.file}
              title={post.formData.text}
              body={post.formData.body}
              onDelete={() => openDeleteModal(index)}
              onEdit={() => handleEdit(post.id)}
              id={post.id}
            />
          ))}
      </div>

      <ExplorePosts />

      {showModal && (
        <Confirmation
          title="Delete Post?"
          description="Are you sure you want to delete this post?"
          onConfirm={confirmDelete}
          onClose={() => setShowModal(false)}
        />
      )}
      
      <FaAngleDoubleUp 
        className="scroll" 
        onClick={() => scrollToSection('top')} 
        style={{ cursor: 'pointer', position: 'fixed', bottom: '20px', right: '20px', fontSize: '30px' }}
      />
    </div>
  );
}

export default Homepage;