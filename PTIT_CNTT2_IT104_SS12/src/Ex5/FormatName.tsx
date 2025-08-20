import React from "react";

interface User {
  firstName: string;
  lastName: string;
}

const FormatName: React.FC = () => {
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  const formatName = (user: User): string => {
    return `${user.firstName} ${user.lastName}`;
  };

  return (
    <div>
      <h2>Thông tin người dùng</h2>
      <p>
        Họ và tên: <span className="font-semibold">{formatName(user)}</span>
      </p>
    </div>
  );
};

export default FormatName;
