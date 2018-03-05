import React from 'react';
import styles from './FacultyDetails.css';
import DetailItem from "./DetailItem";

const FacultyDetails = ({faculty}) => {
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
                            subtitle={faculty.Kvalifikacia}
                        />
                        <DetailItem
                            title={"სწავლების ენა"}
                            subtitle={faculty.Swavlebis_ena}
                        />
                        <DetailItem
                            title={"ადგილი"}
                            subtitle={faculty.Adgilebi}
                            margin={20}
                        />
                    </div>
                    <div className="col-md-6">
                        <DetailItem
                            title={"აკრედიტაცია/დაფინანსება"}
                            subtitle={faculty.Dafinanseba ? "ფინანსდება" : "არ ფინანსდება"}
                        />
                        <DetailItem
                            title={"კრედიტების რაოდენობა"}
                            subtitle={faculty.Kreditebi}
                        />
                        <DetailItem
                            title={"გადასახადი"}
                            subtitle={faculty.Gadasaxadi + " ლარი"}
                            margin={20}
                        />
                    </div>
                </div>
            </div>
        );
};

export default FacultyDetails;