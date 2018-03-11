import React from 'react';
import './SearchHeader.css';

const SearchHeader = ({hasResult}) => {
    if (hasResult) {
        return(
            <div className="container header" id="header-result">
                <div className="row">
                    <div className="col-md-8 col-sm-12 col-xs-12">
                        <h1>ქულების შედარება</h1>
                        <p>შეადარე ქულები და გაიგე შენი მოხვედრის შანსები</p>
                    </div>
                    <div className="col-md-4 col-sm-12 col-xs-12">
                        <a className="search-other">
                            <span className="glyphicon glyphicon-search"/>
                            <span className="pull-right">სხვა შედეგების ძებნა</span>
                        </a>
                    </div>
                </div>
            </div>
        );
    } else {
        return(
            <div className="container" id="header-main">
                <div className="row">
                    <div className="col-md-12 compare-padding">
                        <p className="compare-title">ქულების შედარება</p>
                        <p className="compare-description">შეადარე ქულები და მიიღე შენი მოხვედრის შანსები</p>
                    </div>
                </div>
            </div>
        );
    }
};

export default SearchHeader;