import React from 'react';
import './Header.css';
import CountHeader from "./CountHeader";

const Header = ({hasResult, url}) => {
    if (hasResult === false) {
        return(
            <div className="container header">
                <div className="row">
                    <div className="col-md-12">
                        <h1><b>მოძებნე სასურველი უნივერსიტეტი</b></h1>
                        <p><b>ფაკულტეტის მოხერხებული ფილტრები</b></p>
                    </div>
                </div>
            </div>
        );
    } else {
        return(
            <CountHeader
                url={url}
            />
        );
    }
};

export default Header;