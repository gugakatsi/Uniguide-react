import React, {Component} from 'react';
import LoadMoreButton from "./LoadMoreButton";
import Faculty from "../../../components/Faculty/Faculty";
import LoadingIndicator from "../../../components/LoadingIndicator/LoadingIndicator";

class ResultPanel extends Component {
    state = {
        isMoreFaculties: true,
        faculties: [],
        loading: true,
    };

    // todo
    onDataReceived = (data) => {
        const isMoreFacultiesAviable = data.length !== 0;
        this.setState({
            loading: false,
            isMoreFaculties: isMoreFacultiesAviable,
            faculties: this.state.faculties.concat(data),
        })
    };

    fetchFaculties = (index) => {
        fetch(this.props.url+'&index='+index)
            .then(response => response.json())
            .then(data => this.onDataReceived(data))
            .catch(error => alert(error))
    };

    componentDidMount() {
        this.fetchFaculties(this.props.index);
    }

    componentWillReceiveProps(nextProps) {
        if (this.props.index !== nextProps.index) {
            this.fetchFaculties(nextProps.index);
        }
    }

    render() {
        return(
            <div className="row filters search-faculties" style={{backgroundColor: '#fff'}}>
                <div className="col-md-offset-1 col-md-10" id="faculties" style={{paddingTop: 20}}>
                    {
                        this.state.loading
                        ?
                        <LoadingIndicator
                            size={50}
                        />
                        :
                        this.state.faculties.map((item, index) => {
                            return <Faculty key={index} faculty={item} />;
                        })
                    }
                </div>
                <div className="col-md-offset-1 col-md-10">
                    <LoadMoreButton
                        shouldLoadMore={this.state.isMoreFaculties}
                        onClick={() => {this.props.onLoadMore(this.props.index)}}
                    />
                </div>
            </div>
        );
    }
}

export default ResultPanel;