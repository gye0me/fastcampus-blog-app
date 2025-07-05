import { useState } from "react";
import { Link } from "react-router-dom";

interface PostListProps {
  hasNavigation?: boolean;
}

type TabType = "all" | "my";

export default function PostList({ hasNavigation = true }: PostListProps) {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  return (
    <>
      {hasNavigation && (
        <div className="post__navigation">
          <div 
          role="presentation" 
          onClick={() => setActiveTab("all")}
          className={activeTab === "all" ? "post__navigation--active" : ""}
          >
            전체
          </div>

          <div 
          role="presentation" 
          onClick={() => setActiveTab("my")}
          className={activeTab === "my" ? "post__navigation--active": ""}
          >
            나의 글
          </div>
        </div>

      )}
      <div className="post__list">
        {[...Array(10)].map((e, index) => (
          <div key={index} className="post__box">
            <Link to={`/posts/${index}`}>
              <div className="post__profile-box">
                <div className="post__profile" />
                <div className="post__author-name">패스트캠퍼스</div>
                <div className="post__date">2023.07.08 토요일</div>
              </div>
              <div className="post__title">게시글 {index}</div>
              <div className="post__text">
                A thing of beauty is a joy for ever from Endymion
                A thing of beauty is a joy for ever:
                Its loveliness increases; it will never
                Pass into nothingness; but still will keep
                A bower quiet for us, and a sleep
                Full of sweet dreams, and health, and quiet breathing.
              </div>
              <div className="post__utils-box">
                <div className="post__delete">삭제</div>
                <div className="post__edit">수정</div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

