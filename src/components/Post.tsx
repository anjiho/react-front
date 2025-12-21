import React from "react";
import DaumPostcode from 'react-daum-postcode';
import './css/post.css';

interface PostProps {
    company: any;
    setcompany: any;
    onClose: Function;
};

const Post = ({ company, setcompany, onClose }: PostProps) => {

    const complete = (data: any) =>{
        let fullAddress = data.address;
        let extraAddress = '';

        if (data.addressType === 'R') {
            if (data.bname !== '') {
                extraAddress += data.bname;
            }
            if (data.buildingName !== '') {
                extraAddress += (extraAddress !== '' ? `, ${data.buildingName}` : data.buildingName);
            }
            fullAddress += (extraAddress !== '' ? ` (${extraAddress})` : '');
        }
        // console.log(data.roadAddress);
        // console.log(data)
        // console.log(fullAddress)
        // console.log(data.zonecode)

        // 부모로 값 전달
        setcompany({
            ...company,
            address: fullAddress,
            zipcode: data.zonecode,
        });

        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <DaumPostcode
                    autoClose={false}
                    onComplete={complete} 
                />
                <button className="close-btn" onClick={() => onClose}>닫기</button>
            </div>
        </div>
    );
};

export default Post;
