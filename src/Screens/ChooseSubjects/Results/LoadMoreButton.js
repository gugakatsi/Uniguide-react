import React from 'react';
import './LoadMoreButton.css';

const LoadMoreButton = ({onClick, shouldLoadMore}) => {

    const scrollToTop = () => {
        window.scrollTo(0, 0);
    };

    return(
        <button
            onClick={shouldLoadMore ? onClick : scrollToTop}
            className="load-more-button"
            style={{
                width: '100%',
                fontWeight: 'bold',
                padding: 10
            }}>
            {shouldLoadMore ? "ჩატვირთე მეტი" : "ზემოთ დაბრუნება"}
        </button>
    );
};

export default LoadMoreButton;