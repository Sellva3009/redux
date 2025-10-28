import React from "react";
import "./warning.css";
import { useSelector } from "react-redux";

export default function Warning() {
  const username = useSelector(state => state.user.userInfo.name)

  return (
    <div className="warning">
      Deleting account cannot be undone <b>{username}</b>! You should confirm your
      password to delete your account.
    </div>
  );
}
