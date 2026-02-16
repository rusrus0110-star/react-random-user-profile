import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./style.module.css";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://randomuser.me/api/0.8");
      setUser(response.data.results[0]);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img
          src={user.user.picture.large}
          alt={`${user.user.name.first} ${user.user.name.last}`}
          className={styles.avatar}
        />
        <h2 className={styles.name}>
          {user.user.name.first} {user.user.name.last}
        </h2>
        <div className={styles.info}>
          <p>
            <strong>Email:</strong> {user.user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.user.phone}
          </p>
          <p>
            <strong>Address:</strong> {user.user.location.street},{" "}
            {user.user.location.city}, {user.user.location.state}
          </p>
          <p>
            <strong>Date of Birth:</strong>{" "}
            {new Date(user.user.dob).toLocaleDateString("en-US")}
          </p>
        </div>
        <button onClick={fetchUser} className={styles.button}>
          Load New User
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
