import React from 'react';
import styles from './FacultyDetails.css';
import DetailItem from "./DetailItem";

const FacultyDetails = () => {
        return(
            <div className="col-md-8 details-left" style={{
                marginLeft: 10,
                marginRight: -10,
            }}>
                <p className={styles.search_detail_faculty}>დეტალური ინფორმაცია</p>
                <div className="row">
                    <div className="col-md-6">
                        <DetailItem
                            title={"კვალიფიკაცია"}
                            subtitle={"მეცნიერის ბაკალავრი მათემატიკაში"}
                        />
                        <DetailItem
                            title={"სწავლების ენა"}
                            subtitle={"ქართული"}
                        />
                        <DetailItem
                            title={"ადგილი"}
                            subtitle={"100"}
                            margin={20}
                        />
                    </div>
                    <div className="col-md-6">
                        <DetailItem
                            title={"აკრედიტაცია/დაფინანსება"}
                            subtitle={"ფინანსდება"}
                        />
                        <DetailItem
                            title={"კრედიტების რაოდენობა"}
                            subtitle={"240"}
                        />
                        <DetailItem
                            title={"გადასახადი"}
                            subtitle={"2250 ლარი"}
                            margin={20}
                        />
                    </div>
                </div>
            </div>
        );
};

export default FacultyDetails;