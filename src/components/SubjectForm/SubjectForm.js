import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './SubjectForm.css';

class SubjectForm extends Component {
    render() {
        return(
            <form method="post" id="subject-form">
                <div className="container filter-space">
                    <div className="row filters border-filter-top">
                        <div className="col-md-offset-1 col-md-7 col-sm-6 col-xs-12">
                            <p className="filter-title">ძირითადი <b>ფილტრები</b></p>
                        </div>
                        <div className="col-md-3 col-sm-6 col-xs-12">
                            <a href="#" className="filter-trash" id="clear-button">
                                <span className="glyphicon glyphicon-trash" style={{marginRight:20}}/>
                                მონაცემების გასუფთავება
                            </a>
                        </div>
                    </div>
                </div>
                <div className="row filters clearfix main-filter">
                    <div className="col-md-offset-1 col-md-2">
                        <input type="text" placeholder="ქართული" className="filter-input-filled" readOnly/>
                    </div>
                    <div className="col-md-2">
                        <input type="text" placeholder="ზოგადო უნარები" className="filter-input-filled" readOnly/>
                    </div>
                </div>
            </form>
        );
    }
}

export default SubjectForm;