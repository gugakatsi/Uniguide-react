import React from 'react';
import './TableHeader.css';
import ScoreRow from "../ScoreRow/ScoreRow";

const TableHeader = ({scores}) => {
    return(
        <div className="container result-bar table-scores">
            <div className="row compare-faculty table-header compare-border-null">
                <div className="col-md-2 result-bar-fields">
                    <p>ქართული</p>
                </div>
                <div className="col-md-2 result-bar-fields">
                    <p>უნარები</p>
                </div>
                <div className="col-md-2 result-bar-fields">
                    <p>უცხო ენა</p>
                </div>
                <div className="col-md-2 result-bar-fields">
                    <p>არჩევითი საგანი</p>
                </div>
                <div className="col-md-2 result-bar-fields">
                    <p>საკონკურსო</p>
                </div>
                <div className="col-md-2 result-bar-fields">
                    <p>გრანტი % </p>
                </div>
            </div>
            <div
                className="row results compare-faculty compare-border-null"
                id="result-bar-items"
            >
                {
                    scores.map((score, index) => {
                        return(
                            <ScoreRow
                                Score={score}
                                key={index}
                            />
                        )
                    })
                }
            </div>
        </div>
    );
};

export default TableHeader;