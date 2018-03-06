import React from "react";
import './SubmitButton.css';

const SubmitButton = () => {
    return(
        <div className="row filters clearfix white border-filter-bottom">
            <div className="col-md-offset-6 col-md-5 col-xs-12 col-sm-12 filter-down">
                <input type="submit" className="filter-submit" value="ძებნა" />
            </div>
        </div>
    );
};

export default SubmitButton;