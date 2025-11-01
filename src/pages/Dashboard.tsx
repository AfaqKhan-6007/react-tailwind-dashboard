import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";
import Table from "../components/Table";
import type { CardData, User } from "../types";

const Dashboard: React.FC = () => {
  const [cards, setCards] = useState<CardData[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cardsRes, usersRes] = await Promise.all([
          axios.get<CardData[]>("http://localhost:4000/cards"),
          axios.get<User[]>("http://localhost:4000/users"),
        ]);
        setCards(cardsRes.data);
        setUsers(usersRes.data);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <Card id={c.id} title={c.title} value={c.value} />
        ))}
      </div>
      <Table data={users} />
    </div>
  );
};

export default Dashboard;
