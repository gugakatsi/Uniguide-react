import React, {Component} from 'react';
import TopPanel from "./TopPanel/TopPanel";

class MainPanel extends Component {
    render() {
        const {filterClick, removeClick, hasResult} = this.props;
        return(
            <div className="container filter-space">
                <TopPanel
                    removeClick={removeClick}
                    filterClick={filterClick}
                    hasResult={hasResult}
                />
                {this.props.children}
            </div>
        );
    }
}

export default MainPanel;