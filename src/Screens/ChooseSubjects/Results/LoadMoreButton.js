import React from 'react';
import './LoadMoreButton.css';

const LoadMoreButton = ({onClick}) => {
    return(
        <button
            onClick={onClick}
            className="load-more-button"
            style={{
                width: '100%',
                fontWeight: 'bold',
                padding: 10
            }}>
            ჩატვირთე მეტი
        </button>
    );
};

export default LoadMoreButton;