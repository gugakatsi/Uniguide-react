import React from 'react';
import './Header.css';

const Header = ({hasResult}) => {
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
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <p className="search-result"
                           style={{
                               fontWeight: 'bold',
                               fontSize: 16,
                               marginTop: 30,
                               paddingLeft: 30,
                               marginBottom: 5,
                           }}> სულ ნაპოვნია <span className="underline" ><b>146 ფაკულტეტი</b></span></p>
                    </div>
                </div>
            </div>
        );
    }
};

export default Header;