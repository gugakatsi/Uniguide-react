import React, {Component} from 'react';
import TopPanel from "./TopPanel/TopPanel";

class MainPanel extends Component {
    render() {
        const {clearForm, hasResult} = this.props;
        return(
            <div className="container filter-space">
                <TopPanel clearForm={clearForm} type={false} />
                {this.props.children}
            </div>
        );
    }
}

export default MainPanel;