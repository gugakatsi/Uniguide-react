import React, {Component} from 'react';
import './SubjectItem.css';
import SubjectInfo from "./SubjectInfo";
import {Collapse} from "react-bootstrap";

class SubjectItem  extends Component {
    state = {
        visible: false,
    };

    onClick = (visible) => {
        this.setState({
            visible: !visible,
        });
    };

    render() {
        const {index, title, subjectInfo} = this.props;
        return(
            <div className="priority-list-item">
                <span className="badge pull-left priority-badge" id="badge-counter">{index+1}</span>
                <span className="text-center list-title" id="priority-title">{title}</span>
                <button
                    onClick={() => { this.onClick(this.state.visible) }}
                    className="pull-right priority-details show_priority_button"
                    value="1">
                    <span className="glyphicon glyphicon-plus" style={{fontSize: 8}} />
                </button>

                <Collapse in={this.state.visible} timeout={2000} appear={true}>
                    <div>
                        <SubjectInfo
                            subjectInfo={subjectInfo}
                        />
                    </div>
                </Collapse>
            </div>
        );
    }
}

export default SubjectItem;