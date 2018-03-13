import React from 'react';
import './TopPanel.css';

// TODO
const TopPanel = ({clearForm, hasResult, filterClick, removeClick}) => {
    if (hasResult === false) {
        return(
            <div className="row filters border-filter-top">
                <div className="col-md-offset-1 col-md-7 col-sm-6 col-xs-12">
                    <p className="filter-title">ძირითადი <b>ფილტრები</b></p>
                </div>
                <div className="col-md-3 col-sm-6 col-xs-12">
                    <a href="#" className="filter-trash" id="clear-button" onClick={clearForm}>
                        <span className="glyphicon glyphicon-trash" style={{marginRight:20}}/>
                        მონაცემების გასუფთავება
                    </a>
                </div>
            </div>
        );
    } else {
        return(
            <div className="row filters search-top padding-filter" id="filter-menu-top">
                <div className="col-md-offset-1 col-md-4 col-sm-12 col-xs-12">
                    <button
                        className="result-show-filter show-filter-button-margin"
                    >
                        <span
                            className="glyphicon glyphicon-align-center filter-icon"
                            style={{
                                color: 'rgb(68, 68, 68)',
                                marginRight: 15,
                            }}
                        />
                        <span className="show-filter-text" style={{color: 'rgb(68, 68, 68)',}}>
                            ფილტრის ჩვენება
                        </span>
                    </button>
                </div>
                <div className="col-md-6 col-sm-12 col-xs-12">
                    <a
                        className="clear-result result-show-filter clean-data"
                        onClick={() =>{
                            removeClick()
                        }}
                    >
                        <span className="glyphicon glyphicon-trash"/>
                        მონაცემების გასუფთავება
                    </a>
                </div>
            </div>
        );
    }
};

export default TopPanel;