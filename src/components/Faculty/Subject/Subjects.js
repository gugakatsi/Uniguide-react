import React from 'react';
import SubjectItem from "./SubjectItem";
import './SubjectItem.css';

// TODO
const subjectMapper = {
    "Unarebi": "უნარები",
    "UcxoEna": "უცხო ენა",
    "Qartuli": "ქართული ენა",
    "Literatura": "ლიტერატურა",
    "Matematika": "მათემატიკა",
    "Istoria": "ისტორია",
    "Qimia": "ქიმია",
    "Fizika": "ფიზიკა",
    "Samoqalaqo": "სამოქალაქო",
    "Biologia": "ბიოლოგია",
    "Geografia": "გეოგრაფია",
    "Xelovneba": "ხელოვნება",
    "SemoqmedebitiTuri": "სახვითი ხელოვნება"
};

const Subjects = ({subjects}) => {
    return(
        <div className="col-md-4 details-right" style={{marginLeft: 0}}>
            <p className="search-detail-faculty priority-list-header">
                საგნების პრიორიტეტები
            </p>
            <div className="priority-list">
                {
                    Object.keys(subjects)
                        .filter(key => subjects[key].Koeficienti > 0)
                        .map((key, index) => {
                            return(
                                <SubjectItem
                                    index={index}
                                    key={index}
                                    title={subjectMapper[key]}
                                    subjectInfo={subjects[key]}
                                />
                            )
                    })
                }
            </div>
        </div>
    );
};

export default Subjects;