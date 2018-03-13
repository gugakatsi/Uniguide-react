import React from 'react';
import './SearchHeader.css';

const SearchHeader = ({hasResult, onClick}) => {
    if (hasResult) {
        return(
            <div className="container header" id="header-result">
                <div className="row">
                    <div className="col-md-8 col-sm-12 col-xs-12">
                        <h1 style={{fontWeight: 'bold'}}>
                            ქულების შედარება
                        </h1>
                        <p style={{fontWeight: 'bold'}}>
                            შეადარე ქულები და გაიგე შენი მოხვედრის შანსები
                        </p>
                    </div>
                    <div className="col-md-4 col-sm-12 col-xs-12">
                        <a className="search-other" onClick={onClick}>
                            <span className="glyphicon glyphicon-search"
                                style={{
                                    paddingTop: 2,
                                    paddingLeft: 5,
                                }}
                            />
                            <span
                                className="pull-right"
                                style={{
                                    paddingTop: 2,
                                    paddingRight: 10,
                                }}
                            >
                                სხვა შედეგების ძებნა
                            </span>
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