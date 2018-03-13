import React from 'react';
import './FabButton.css';

const FabButton = ({onClick, Icon, color, size}) => {
    return(
        <div className="col-md-1 col-xs-6 col-sm-1" style={{marginRight: -20}}>
            <button
                onClick={onClick}
                className="result-details"
                style={{
                    backgroundColor: color,
                }}>
                <i className="material-icons google-icon" style={{fontSize: size}}>
                    {Icon}
                </i>
            </button>
        </div>
    );
};

export default FabButton;