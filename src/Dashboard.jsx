import React, { useEffect, useState } from "react";
import API from "./api";

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    API.get("/dashboard")
      .then(res => setData(res.data))
      .catch(() => alert("Unauthorized"));
  }, []);

  return (
    <div className="grid">

      <Card title="Accounts" data={data.accounts} render={(a)=>(
        <>
          {a.bank_name}<br/>₹{a.balance}
        </>
      )}/>

      <Card title="Expenses" data={data.expenses} render={(e)=>(
        <>
          {e.category} ₹{e.amount}
        </>
      )}/>

      <Card title="Investments" data={data.investments} render={(i)=>(
        <>
          {i.symbol_name} ₹{i.current_value}
        </>
      )}/>

    </div>
  );
}

function Card({ title, data, render }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {data?.map((item, i) => (
        <div key={i} className="item">{render(item)}</div>
      ))}
    </div>
  );
}