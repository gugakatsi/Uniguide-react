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
                <span
                    className="badge pull-left priority-badge"
                    style={{
                        backgroundColor: (this.state.visible) ? "#55D1FF" : "#ccc"
                    }}
                    id="badge-counter">
                    {index+1}
                </span>
                <span
                    className="text-center list-title"
                    style={{
                        color: (this.state.visible) ? "#55D1FF" : "#ccc"
                    }}
                    id="priority-title">
                    {title}
                </span>
                <button
                    onClick={() => { this.onClick(this.state.visible) }}
                    className="pull-right priority-details show_priority_button"
                    value="1">
                    <span
                        className={
                            this.state.visible ? "glyphicon glyphicon-remove" : "glyphicon glyphicon-plus"
                        }
                        style={{
                            fontSize: 8,
                            color: (this.state.visible) ? "red" : "#ccc"
                        }}
                    />
                </button>

                <Collapse in={this.state.visible} timeout={2000}>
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