import { Link } from "react-router-dom";

export default function PostDetail() {
  return (
    <div className="post__detail">
      <div className="post__box">
        <div className="post__title">
          A thing of beauty is a joy for ever from Endymion A thing of beauty is a joy for ever Its loveliness increases; it will never Pass into nothingness; but still will keep A bower quiet for us, and a sleep Full of sweet dreams, and health, and quiet breathing.
        </div>
        <div className="post__profile-box">
          <div className="post__profile" />
          <div className="post__author-name">패스트캠퍼스</div>
          <div className="post__date">2023.07.08 토요일</div>
        </div>
        <div className="post__utils-box">
          <div className="post__delete">삭제</div>
          <div className="post__edit">
            <Link to={`/post/edit/1`}>수정</Link>
          </div>
        </div>
        <div className="post__text">
          A thing of beauty is a joy for ever from Endymion  
          A thing of beauty is a joy for ever:  
          Its loveliness increases; it will never  
          Pass into nothingness; but still will keep  
          A bower quiet for us, and a sleep  
          Full of sweet dreams, and health, and quiet breathing.
        </div>
      </div>
    </div>
  );
}

