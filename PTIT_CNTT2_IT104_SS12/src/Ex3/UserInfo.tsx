import React from "react";

const UserInfo = () => {
  const user = {
    name: "Nguyễn Văn A",
    gender: "Nam",
    dob: "06/03/2024",
    email: "nva@gmail.com",
    address: "Thanh Xuân, Hà Nội",
  };

  return (
    <div>
      <h2>
        Thông tin cá nhân
      </h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>
          Họ và tên: <span className="font-bold">{user.name}</span>
        </li>
        <li>
          Giới tính: <span className="font-bold">{user.gender}</span>
        </li>
        <li>
          Ngày sinh: <span className="font-bold">{user.dob}</span>
        </li>
        <li>
          Email: <span className="font-bold">{user.email}</span>
        </li>
        <li>
          Địa chỉ: <span className="font-bold">{user.address}</span>
        </li>
      </ul>
    </div>
  );
};

export default UserInfo;
