import React from 'react';
import './FabButton.css';

const FabButton = ({onClick, Icon, color}) => {
    return(
        <div className="col-md-1 col-xs-6 col-sm-1" style={{marginRight: -20}}>
            <button
                onClick={onClick}
                className="result-details"
                style={{
                    backgroundColor: color,
                }}>
                <span className={"glyphicon "+Icon} />
            </button>
        </div>
    );
};

export default FabButton;