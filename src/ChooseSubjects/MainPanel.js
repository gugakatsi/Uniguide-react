import React, {Component} from 'react';
import TopPanel from "./TopPanel/TopPanel";

class MainPanel extends Component {
    render() {
        const {clearForm, hasResult} = this.props;
        return(
            <div className="container filter-space">
                <TopPanel clearForm={clearForm} hasResult={hasResult} />
                {this.props.children}
            </div>
        );
    }
}

export default MainPanel;