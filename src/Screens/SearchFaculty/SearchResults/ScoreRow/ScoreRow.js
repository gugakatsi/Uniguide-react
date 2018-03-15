import React from 'react';
import './ScoreRow.css';

const ScoreRow = ({Score}) => {
    return(
        <div>
            <div className="result-bar-item" style={{textAlign: 'center'}}>
                <div className="col-md-2 result-bar-data">
                    <p id="qartuli">
                        {Score.Qartuli}
                    </p>
                </div>
                <div className="col-md-2 result-bar-data">
                    <p id="unarebi">
                        {Score.Unarebi}
                    </p>
                </div>
                <div className="col-md-2 result-bar-data">
                    <p id="ucxoena">
                        {Score.UcxoEna}
                    </p>
                </div>
                <div className="col-md-2 result-bar-data">
                    <p id="archeviti">
                        {Score.ArchevitiSagani} {Score.Archeviti}
                    </p>
                </div>
                <div className="col-md-2 result-bar-data">
                    <p id="skalireba">
                        {Score.ArchevitiSkal}
                    </p>
                </div>
                <div className="col-md-2 result-bar-data">
                    <p id="Granti">
                        {Score.Granti}
                    </p>
                </div>
                <div
                    className="clearfix bottom"
                />
            </div>
        </div>
    );
};

export default ScoreRow;