import React, { useEffect } from "react";
import "../Feeds.css";
import { useDispatch, useSelector } from "react-redux";
import { feedsData } from "../redux/feeds/feeds.actions";

const Feeds = () => {
  const { data, error, loading } = useSelector((store) => store.feedsManager);
  const dispatch = useDispatch();

  useEffect(() => {
    feedsData(dispatch);
  }, []);

  if (loading) return <h4>Loading Feeds...</h4>;
  if (error) return <h4>Error loading feeds 😢</h4>;

  return (
    <div className="feeds-container">
      <h2 className="feeds-heading">Latest Feeds</h2>
      <div className="feeds-grid">
        {data.map((feed) => (
          <div key={feed.id} className="feed-card">
            <img src={feed.image} alt={feed.title} className="feed-img" />
            <div className="feed-content">
              <h3 className="feed-title">{feed.title}</h3>
              <p className="feed-desc">{feed.description}</p>
              <div className="feed-footer">
                <span>{feed.source}</span>
                <span className="feed-time">{feed.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feeds;
